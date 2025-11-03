"""Check users in database and test password verification"""
import sys
import os

# Add the backend directory to the path
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from app.db.database import SessionLocal
from app.models.models import User
from app.core.security import verify_password, get_password_hash

def main():
    db = SessionLocal()
    try:
        users = db.query(User).all()
        print(f"\n=== Total users in database: {len(users)} ===\n")
        
        if len(users) == 0:
            print("No users found. Database is empty.")
            print("\nCreating demo user...")
            demo_password = "demo123"
            demo_hash = get_password_hash(demo_password)
            demo_user = User(
                email="demo@realworlded.com",
                username="demo",
                full_name="Demo User",
                hashed_password=demo_hash
            )
            db.add(demo_user)
            db.commit()
            print("✅ Demo user created successfully!")
            print(f"Email: demo@realworlded.com")
            print(f"Password: demo123")
            return
        
        for i, user in enumerate(users, 1):
            print(f"User {i}:")
            print(f"  Email: {user.email}")
            print(f"  Username: {user.username}")
            print(f"  Full Name: {user.full_name}")
            print(f"  Password Hash: {user.hashed_password[:50]}...")
            print(f"  Hash Length: {len(user.hashed_password)}")
            print(f"  Created: {user.created_at}")
            
            # Test password verification with common passwords
            test_passwords = ["demo123", "123456", "password", user.username, user.email.split('@')[0]]
            print(f"\n  Testing common passwords:")
            for pwd in test_passwords:
                result = verify_password(pwd, user.hashed_password)
                if result:
                    print(f"    ✅ '{pwd}' - MATCHES!")
                else:
                    print(f"    ❌ '{pwd}' - no match")
            print()
        
        # Test password hashing
        print("\n=== Testing Password Hashing ===")
        test_pwd = "testpassword123"
        hash1 = get_password_hash(test_pwd)
        hash2 = get_password_hash(test_pwd)
        print(f"Hash 1: {hash1[:50]}...")
        print(f"Hash 2: {hash2[:50]}...")
        print(f"Hashes are different (expected): {hash1 != hash2}")
        print(f"Verify hash1: {verify_password(test_pwd, hash1)}")
        print(f"Verify hash2: {verify_password(test_pwd, hash2)}")
        print(f"Verify wrong password: {verify_password('wrongpassword', hash1)}")
        
    finally:
        db.close()

if __name__ == "__main__":
    main()
