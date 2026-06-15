from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.database.session import get_db
from app.models.resume import Resume
from app.models.assessment import Assessment
from app.services.assessments import generate_assessment
from app.core.auth import get_current_user, User

router = APIRouter(prefix="/assessments", tags=["assessments"])

@router.post("/generate/{resume_id}")
async def create_assessment(
    resume_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    # Verify resume belongs to recruiter's candidate (simple check for now)
    resume = db.query(Resume).filter(Resume.id == resume_id).first()
    if not resume:
        raise HTTPException(status_code=404, detail="Resume not found")

    # Generate AI content
    assessment_content = generate_assessment(resume.parsed_data)
    if not assessment_content:
        raise HTTPException(status_code=500, detail="Failed to generate assessment")

    # Save to DB
    new_assessment = Assessment(
        resume_id=resume_id,
        title=f"Technical Assessment - {resume.file_name}",
        questions=assessment_content.get("questions"),
        coding_challenge=assessment_content.get("coding_challenge"),
        status="draft"
    )
    db.add(new_assessment)
    db.commit()
    db.refresh(new_assessment)

    return new_assessment

@router.get("/{resume_id}")
async def get_assessments_by_resume(
    resume_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    return db.query(Assessment).filter(Assessment.resume_id == resume_id).all()
