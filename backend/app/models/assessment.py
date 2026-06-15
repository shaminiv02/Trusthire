from sqlalchemy import Column, String, Integer, DateTime, JSON, ForeignKey
from sqlalchemy.sql import func
from app.database.session import Base

class Assessment(Base):
    __tablename__ = "assessments"

    id = Column(Integer, primary_key=True, index=True)
    resume_id = Column(Integer, ForeignKey("resumes.id"))
    title = Column(String)
    questions = Column(JSON)  # List of questions, options, and correct answers
    coding_challenge = Column(JSON, nullable=True)
    status = Column(String, default="draft")  # draft, sent, completed
    score = Column(Integer, nullable=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
