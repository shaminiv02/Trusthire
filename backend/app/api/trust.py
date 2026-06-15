from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.database.session import get_db
from app.models.resume import Resume
from app.models.assessment import Assessment
from app.services.trust import trust_engine
from app.core.auth import get_current_user, User

router = APIRouter(prefix="/trust", tags=["trust"])

from fastapi.responses import StreamingResponse
from app.utils.pdf_gen import generate_candidate_pdf

@router.get("/report/{resume_id}")
async def get_trust_report(
    resume_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    # 1. Fetch Resume
    resume = db.query(Resume).filter(Resume.id == resume_id).first()
    if not resume:
        raise HTTPException(status_code=404, detail="Resume not found")

    # 2. Fetch all Assessments for this resume
    assessments = db.query(Assessment).filter(Assessment.resume_id == resume_id).all()
    
    # Convert assessment objects to dicts for the service
    assessment_dicts = [
        {"status": a.status, "score": a.score} for a in assessments
    ]

    # 3. Calculate Comprehensive Trust Report
    report = trust_engine.calculate_score(resume.parsed_data or {}, assessment_dicts)
    
    # Update resume trust score in DB if it changed significantly
    if resume.trust_score != report["final_score"]:
        resume.trust_score = report["final_score"]
        db.commit()

    return {
        "candidate_name": (resume.parsed_data or {}).get("name", "Unknown"),
        "report": report
    }

@router.get("/report/{resume_id}/download")
async def download_trust_report(
    resume_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    resume = db.query(Resume).filter(Resume.id == resume_id).first()
    if not resume:
        raise HTTPException(status_code=404, detail="Resume not found")

    assessments = db.query(Assessment).filter(Assessment.resume_id == resume_id).all()
    assessment_dicts = [{"status": a.status, "score": a.score} for a in assessments]
    report = trust_engine.calculate_score(resume.parsed_data or {}, assessment_dicts)
    
    candidate_name = (resume.parsed_data or {}).get("name", "Candidate")
    pdf_buffer = generate_candidate_pdf(candidate_name, report)
    
    return StreamingResponse(
        pdf_buffer,
        media_type="application/pdf",
        headers={"Content-Disposition": f"attachment; filename=TrustReport_{candidate_name.replace(' ', '_')}.pdf"}
    )
