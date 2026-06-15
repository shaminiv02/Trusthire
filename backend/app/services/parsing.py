import os
import json
import traceback
from dotenv import load_dotenv
from openai import OpenAI

# Load .env file
load_dotenv()

from app.models.resume import Resume
from app.database.session import SessionLocal
from app.utils.extraction import extract_text

api_key = os.getenv("OPENAI_API_KEY")

def _get_openai_client():
    if not api_key:
        write_log("OPENAI_API_KEY not found in environment variables")
        raise ValueError("OPENAI_API_KEY not found in environment variables")
    try:
        return OpenAI(api_key=api_key)
    except Exception as e:
        write_log(f"Failed to create OpenAI client: {e}")
        raise

# Create OpenAI client lazily inside the task to avoid failing module import when key is missing.
client = None

LOG_DIR = "logs"
os.makedirs(LOG_DIR, exist_ok=True)
LOG_PATH = os.path.join(LOG_DIR, "parsing.log")

def write_log(msg: str):
    try:
        with open(LOG_PATH, "a", encoding="utf-8") as f:
            f.write(msg + "\n")
    except Exception:
        print("Failed to write parsing log")

RESUME_SCHEMA = {
    "name": "string",
    "email": "string",
    "phone": "string",
    "location": "string",
    "skills": ["string"],
    "experience": [
        {
            "company": "string",
            "role": "string",
            "start_date": "string",
            "end_date": "string",
            "description": "string"
        }
    ],
    "education": [
        {
            "institution": "string",
            "degree": "string",
            "year": "string"
        }
    ],
    "summary": "string"
}

from app.services.skills import verify_skills

def parse_resume_task(resume_id: int):
    db = SessionLocal()
    try:
        write_log(f"Starting parse task for resume_id={resume_id}")
        resume = db.query(Resume).filter(Resume.id == resume_id).first()
        if not resume:
            write_log(f"Resume id {resume_id} not found in DB")
            return

        # 1. Extract Raw Text
        write_log(f"Extracting text from {resume.file_path}")
        raw_text = extract_text(resume.file_path)
        resume.raw_text = raw_text
        resume.status = "parsing"
        db.commit()

        # 2. AI Structured Extraction
        prompt = f"""
        Extract the following information from the resume text into a clean JSON format.
        Schema: {json.dumps(RESUME_SCHEMA)}
        
        Text:
        {raw_text[:4000]} # Limit text for token efficiency
        """

        # Ensure OpenAI client is available (lazy init)
        global client
        if client is None:
            try:
                client = _get_openai_client()
            except Exception as e:
                err = f"OpenAI client initialization error: {e}"
                print(err)
                write_log(err)
                if resume:
                    resume.status = "error"
                    db.commit()
                return

        response = client.chat.completions.create(
            model="gpt-4o",
            messages=[
                {"role": "system", "content": "You are an expert recruitment AI. Extract data accurately into JSON."},
                {"role": "user", "content": prompt}
            ],
            response_format={"type": "json_object"}
        )

        # Normalize response content across SDK versions and guard JSON parsing
        try:
            content = None
            try:
                content = response.choices[0].message.content
            except Exception:
                try:
                    content = response.choices[0].message["content"]
                except Exception:
                    try:
                        content = response.choices[0].text
                    except Exception:
                        content = str(response)

            content_str = content if isinstance(content, str) else str(content)

            try:
                parsed_data = json.loads(content_str)
            except Exception:
                # Fallback: attempt to extract JSON substring
                start = content_str.find("{")
                end = content_str.rfind("}")
                if start != -1 and end != -1 and end > start:
                    json_sub = content_str[start:end+1]
                    parsed_data = json.loads(json_sub)
                else:
                    raise ValueError(f"Could not parse JSON from OpenAI response: {content_str[:300]}")
        except Exception as e:
            err = f"OpenAI parsing error: {e}"
            print(err)
            write_log(err)
            write_log("Full OpenAI response: " + str(getattr(response, '__dict__', str(response))))
            traceback.print_exc()
            if resume:
                resume.status = "error"
                db.commit()
            return
        
        # 3. Deep Skill Verification & Gap Analysis
        skill_analysis = verify_skills(parsed_data)
        if skill_analysis:
            parsed_data["skill_analysis"] = skill_analysis
            resume.ai_score = skill_analysis.get("skill_consistency_score", 85)
        
        resume.parsed_data = parsed_data
        
        # 4. Initial Trust Score Calculation (Example logic)
        # In a real app, this would be a complex weighted average of consistency and timeline checks
        trust_score = parsed_data.get("skill_analysis", {}).get("skill_consistency_score", 100)
        
        resume.trust_score = trust_score
        resume.status = "analyzed"
        db.commit()

    except Exception as e:
        err = f"Error in parsing task: {e}"
        print(err)
        write_log(err)
        write_log(traceback.format_exc())
        if resume:
            resume.status = "error"
            db.commit()
    finally:
        db.close()
