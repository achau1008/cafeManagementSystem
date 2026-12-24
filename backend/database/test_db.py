#!/usr/bin/env python3
"""
Test script to add and fetch data from SQLite database
"""
import sqlite3
import os

# Database path
db_path = r'C:\Users\91720\cafeManagementSystem\backend\database.db'

def add_user(first_name, last_name, email, phone, password, role='user', status='active'):
    """Add a new user to the database"""
    try:
        conn = sqlite3.connect(db_path)
        cursor = conn.cursor()
        
        cursor.execute('''
            INSERT INTO users (first_name, last_name, email, phone, passwords, role, status)
            VALUES (?, ?, ?, ?, ?, ?, ?)
        ''', (first_name, last_name, email, phone, password, role, status))
        
        conn.commit()
        user_id = cursor.lastrowid
        conn.close()
        
        print(f"✅ User added successfully with ID: {user_id}")
        return user_id
        
    except sqlite3.IntegrityError as e:
        print(f"❌ Error: {e} (Email or phone might already exist)")
    except sqlite3.Error as e:
        print(f"❌ Database error: {e}")
    except Exception as e:
        print(f"❌ Error: {e}")

def fetch_all_users():
    """Fetch and display all users from the database"""
    try:
        conn = sqlite3.connect(db_path)
        cursor = conn.cursor()
        
        cursor.execute('SELECT * FROM users')
        users = cursor.fetchall()
        
        conn.close()
        
        if users:
            print("\n📋 All Users in Database:")
            print("-" * 100)
            print(f"{'ID':<5} {'First Name':<15} {'Last Name':<15} {'Email':<30} {'Phone':<15} {'Role':<10} {'Status':<10}")
            print("-" * 100)
            
            for user in users:
                print(f"{user[0]:<5} {user[1]:<15} {user[2]:<15} {user[3]:<30} {user[4] or 'N/A':<15} {user[6]:<10} {user[7]:<10}")
            
            print("-" * 100)
            print(f"Total users: {len(users)}\n")
        else:
            print("\n📋 No users found in database.\n")
        
        return users
        
    except sqlite3.Error as e:
        print(f"❌ Database error: {e}")
    except Exception as e:
        print(f"❌ Error: {e}")

def main():
    """Main function to test database operations"""
    print("=" * 100)
    print("🧪 Testing SQLite Database - Cafe Management System")
    print("=" * 100)
    
    # Add test users
    print("\n➕ Adding test users...")
    add_user("John", "Doe", "john.doe@example.com", "1234567890", "password123", "admin", "active")
    add_user("Jane", "Smith", "jane.smith@example.com", "0987654321", "password456", "staff", "active")
    add_user("Bob", "Johnson", "bob.johnson@example.com", "5555555555", "password789", "user", "active")
    
    # Fetch and display all users
    print("\n🔍 Fetching all users...")
    fetch_all_users()

if __name__ == "__main__":
    main()
