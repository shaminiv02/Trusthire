from typing import Dict, List
import json

class TrustEngine:
    @staticmethod
    def calculate_score(resume_data: Dict, assessment_data: List[Dict] = None) -> Dict:
        """
        Calculates a weighted Trust Score based on:
        - Skill Consistency (40%)
        - Timeline Integrity (30%)
        - Assessment Performance (30%)
        """
        
        # 1. Skill Consistency (from Phase 7)
        skill_analysis = resume_data.get("skill_analysis", {})
        skill_score = skill_analysis.get("skill_consistency_score", 70)
        
        # 2. Timeline Integrity (Example logic: check for overlaps)
        # In a production app, we would parse dates and check for overlaps programmatically
        timeline_score = 100
        risks = []
        
        # Mock logic for demonstration
        experience = resume_data.get("experience", [])
        if len(experience) < 2:
            risks.append("Limited work history provided.")
            timeline_score -= 10
            
        # 3. Assessment Performance
        assessment_score = 0
        if assessment_data:
            completed = [a for a in assessment_data if a.get("status") == "completed"]
            if completed:
                assessment_score = sum(a.get("score", 0) for a in completed) / len(completed)
            else:
                assessment_score = 50 # Neutral if sent but not finished
        else:
            assessment_score = 50 # Neutral if no assessment yet

        # Weighted calculation
        final_score = (
            (skill_score * 0.4) +
            (timeline_score * 0.3) +
            (assessment_score * 0.3)
        )
        
        # Dynamic Risk Detection
        if skill_score < 50:
            risks.append("High discrepancy between listed skills and work evidence.")
        
        if assessment_score < 40 and assessment_data:
            risks.append("Candidate struggled with personalized technical assessment.")

        return {
            "final_score": round(final_score),
            "breakdown": {
                "skill_consistency": skill_score,
                "timeline_integrity": timeline_score,
                "assessment_performance": assessment_score
            },
            "risks": risks,
            "rating": "High" if final_score > 80 else "Medium" if final_score > 50 else "Low"
        }

trust_engine = TrustEngine()
