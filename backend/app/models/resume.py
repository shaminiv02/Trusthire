from sqlalchemy import Column, String, Integer, DateTime, JSON, ForeignKey
from sqlalchemy.sql import func
from app.database.session import Base

class Resume(Base):
    __tablename__ = "resumes"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(String, index=True)  # Clerk User ID
    file_name = Column(String)
    file_path = Column(String)
    status = Column(String, default="pending")  # pending, parsing, analyzed, error
    raw_text = Column(String, nullable=True)
    parsed_data = Column(JSON, nullable=True)
    ai_score = Column(Integer, default=0)
    trust_score = Column(Integer, default=0)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())
