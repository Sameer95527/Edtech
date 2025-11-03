"""Fix authentication issues and create demo user"""
import sys
import os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from app.db.database import SessionLocal, engine, Base
from app.models.models import User
from app.core.security import get_password_hash
from sqlalchemy import inspect

def main():
    print("=" * 50)
    print("Authentication Fix Script")
    print("=" * 50)
    
    # Check if tables exist
    inspector = inspect(engine)
    tables = inspector.get_table_names()
    print(f"\n✓ Database tables: {tables}")
    
    db = SessionLocal()
    try:
        # Check existing users
        users = db.query(User).all()
        print(f"\n✓ Total users in database: {len(users)}")
        
        if len(users) > 0:
            print("\nExisting users:")
            for user in users:
                print(f"  - Email: {user.email}, Username: {user.username}")
        
        # Check if demo user exists
        demo_user = db.query(User).filter(User.email == 'demo@realworlded.com').first()
        
        if demo_user:
            print("\n✓ Demo user already exists")
        else:
            print("\n→ Creating demo user...")
            demo = User(
                email='demo@realworlded.com',
                username='demo',
                full_name='Demo User',
                hashed_password=get_password_hash('demo123')
            )
            db.add(demo)
            db.commit()
            print("✓ Demo user created successfully!")
        
        # Create a test user with simple credentials
        test_user = db.query(User).filter(User.email == 'test@test.com').first()
        if not test_user:
            print("\n→ Creating test user...")
            test = User(
                email='test@test.com',
                username='testuser',
                full_name='Test User',
                hashed_password=get_password_hash('test123')
            )
            db.add(test)
            db.commit()
            print("✓ Test user created successfully!")
        else:
            print("\n✓ Test user already exists")
        
        print("\n" + "=" * 50)
        print("Available Login Credentials:")
        print("=" * 50)
        print("1. Email: demo@realworlded.com")
        print("   Password: demo123")
        print("\n2. Email: test@test.com")
        print("   Password: test123")
        print("=" * 50)
        
    except Exception as e:
        print(f"\n✗ Error: {e}")
        import traceback
        traceback.print_exc()
    finally:
        db.close()

if __name__ == "__main__":
    main()
