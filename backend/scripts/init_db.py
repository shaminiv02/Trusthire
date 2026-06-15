import sys
import os
sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), '..')))
# Ensure a local SQLite DB for quick testing
os.environ.setdefault('DATABASE_URL', 'sqlite:///./dev.db')
from app.database.session import engine, Base
# import models so they are registered with Base
import app.models.resume

print('Creating tables...')
Base.metadata.create_all(bind=engine)
print('Done')
