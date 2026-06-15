import os
import json
from openai import OpenAI
from typing import List, Dict

client = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))

SKILL_VERIFICATION_PROMPT = """
You are an expert Technical Interviewer. Analyze the provided candidate's parsed resume data.
Task:
1. Verify each skill listed in 'skills' against the 'experience' descriptions.
2. For each skill, provide:
   - Proficiency: (Expert, Intermediate, Beginner, or Unverified if not mentioned in experience).
   - Evidence: A brief snippet or summary of where this skill was used.
3. Identify 'Skill Gaps': Skills typically expected for their most recent role that are missing.
4. Assign a 'Skill Consistency Score' (0-100) based on how well the experience backs up the skills.

Return the result in a clean JSON format.
"""

def verify_skills(parsed_data: Dict):
    try:
        response = client.chat.completions.create(
            model="gpt-4o",
            messages=[
                {"role": "system", "content": SKILL_VERIFICATION_PROMPT},
                {"role": "user", "content": f"Resume Data: {json.dumps(parsed_data)}"}
            ],
            response_format={"type": "json_object"}
        )
        
        verification_results = json.loads(response.choices[0].message.content)
        return verification_results
    except Exception as e:
        print(f"Error verifying skills: {e}")
        return None
