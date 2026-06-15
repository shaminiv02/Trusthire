import os
import json
from openai import OpenAI
from typing import Dict

client = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))

ASSESSMENT_PROMPT = """
You are an expert Technical Architect. Generate a personalized technical assessment for a candidate based on their resume data.
Focus on:
1. Verifying 'Unverified' or 'Intermediate' skills.
2. Assessing seniority level appropriately.

Requirements:
- 5 Multiple Choice Questions (MCQs) with 4 options and the correct answer.
- 1 Practical Coding Challenge (Title, Description, Boilerplate code, and Test Cases).

Return the result in a clean JSON format.
"""

def generate_assessment(resume_data: Dict):
    try:
        response = client.chat.completions.create(
            model="gpt-4o",
            messages=[
                {"role": "system", "content": ASSESSMENT_PROMPT},
                {"role": "user", "content": f"Candidate Profile: {json.dumps(resume_data)}"}
            ],
            response_format={"type": "json_object"}
        )
        
        assessment_data = json.loads(response.choices[0].message.content)
        return assessment_data
    except Exception as e:
        print(f"Error generating assessment: {e}")
        return None
