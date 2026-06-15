from fastapi import APIRouter, UploadFile, File, Depends, HTTPException, BackgroundTasks
import logging
from sqlalchemy.exc import OperationalError
from sqlalchemy.orm import Session
from app.database.session import get_db
from app.models.resume import Resume
from app.schemas.resume import ResumeResponse
from app.core.auth import get_current_user, User
from app.services.parsing import parse_resume_task
import shutil
import os
import uuid

router = APIRouter(prefix="/resumes", tags=["resumes"])

UPLOAD_DIR = "uploads"
if not os.path.exists(UPLOAD_DIR):
    os.makedirs(UPLOAD_DIR)

@router.post("/upload", response_model=ResumeResponse)
async def upload_resume(
    background_tasks: BackgroundTasks,
    file: UploadFile = File(...),
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    # Validate file extension
    ext = os.path.splitext(file.filename)[1].lower()
    if ext not in [".pdf", ".docx"]:
        raise HTTPException(status_code=400, detail="Only PDF and DOCX files are allowed")

    # Generate unique filename
    file_uuid = str(uuid.uuid4())
    unique_filename = f"{file_uuid}{ext}"
    file_path = os.path.join(UPLOAD_DIR, unique_filename)

    # Save file locally
    try:
        with open(file_path, "wb") as buffer:
            shutil.copyfileobj(file.file, buffer)
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Could not save file: {str(e)}")

    # Create database record
    db_resume = Resume(
        user_id=current_user.id,
        file_name=file.filename,
        file_path=file_path,
        status="pending"
    )
    db.add(db_resume)
    try:
        db.commit()
    except OperationalError as e:
        logging.exception("Database commit failed when saving resume record")
        # Provide a clear HTTP error to the client and avoid scheduling parsing
        raise HTTPException(status_code=500, detail="Database connection error: could not save resume.")
    except Exception as e:
        logging.exception("Unexpected error committing resume to database")
        raise HTTPException(status_code=500, detail="Internal server error while saving resume.")
    db.refresh(db_resume)

    # Trigger background task for parsing
    background_tasks.add_task(parse_resume_task, db_resume.id)

    return db_resume

@router.get("/", response_model=list[ResumeResponse])
async def list_resumes(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    return db.query(Resume).filter(Resume.user_id == current_user.id).all()
