"""Create demo user if it doesn't exist"""
import sys
import os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from app.db.database import SessionLocal
from app.models.models import User
from app.core.security import get_password_hash

db = SessionLocal()
try:
    demo = db.query(User).filter(User.email == 'demo@realworlded.com').first()
    if demo:
        print('✅ Demo user already exists')
        print(f'   Email: demo@realworlded.com')
        print(f'   Password: demo123')
    else:
        demo_user = User(
            email='demo@realworlded.com',
            username='demo',
            full_name='Demo User',
            hashed_password=get_password_hash('demo123')
        )
        db.add(demo_user)
        db.commit()
        print('✅ Demo user created successfully!')
        print(f'   Email: demo@realworlded.com')
        print(f'   Password: demo123')
finally:
    db.close()
