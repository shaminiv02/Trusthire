import sys
import os
sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), '..')))
# Fallback to a local SQLite DB for quick inspection when DATABASE_URL isn't set
os.environ.setdefault('DATABASE_URL', 'sqlite:///./dev.db')

from app.database.session import SessionLocal
from app.models.resume import Resume

s = SessionLocal()
rows = s.query(Resume).order_by(Resume.created_at.desc()).limit(20).all()
for r in rows:
    print(r.id, r.file_name, r.status, r.ai_score, r.trust_score, bool(r.parsed_data))
