from pydantic import BaseModel
from datetime import datetime
from typing import Optional, Any

class ResumeBase(BaseModel):
    file_name: str
    status: str

class ResumeCreate(ResumeBase):
    user_id: str
    file_path: str

class ResumeResponse(ResumeBase):
    id: int
    user_id: str
    ai_score: int
    trust_score: int
    created_at: datetime
    
    class Config:
        from_attributes = True
