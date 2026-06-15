from sqlalchemy import create_engine
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker
import os
from sqlalchemy.exc import OperationalError

# Use DATABASE_URL if provided; otherwise fall back to a local SQLite file for dev/testing.
DATABASE_URL = os.getenv("DATABASE_URL")
if not DATABASE_URL:
    DATABASE_URL = "sqlite:///./dev.db"

engine = create_engine(DATABASE_URL, connect_args={"check_same_thread": False} if DATABASE_URL.startswith("sqlite") else {})
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

Base = declarative_base()

# Attempt to create tables for SQLite/dev environment. For production Postgres, migrations are recommended.
try:
    Base.metadata.create_all(bind=engine)
except OperationalError:
    # If DB not available (e.g., Postgres not running), creating tables will fail; continue and surface errors on use.
    pass

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
