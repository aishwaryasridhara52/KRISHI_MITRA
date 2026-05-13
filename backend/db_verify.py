import pymysql
import os
from dotenv import load_dotenv

load_dotenv(dotenv_path='.env')

def test_connection():
    try:
        print("--- Database Connection Diagnostic ---")
        print("Host:", os.getenv('DB_HOST'))
        print("Port:", os.getenv('DB_PORT'))
        print("User:", os.getenv('DB_USER'))
        print("Database:", os.getenv('DB_NAME'))
        
        conn = pymysql.connect(
            host=os.getenv('DB_HOST'),
            port=int(os.getenv('DB_PORT', 3306)),
            user=os.getenv('DB_USER'),
            password=os.getenv('DB_PASSWORD'),
            database=os.getenv('DB_NAME'),
            cursorclass=pymysql.cursors.DictCursor
        )
        
        with conn.cursor() as cursor:
            cursor.execute("SHOW TABLES")
            tables = cursor.fetchall()
            print("\nConnection Successful!")
            print("Found", len(tables), "tables.")
            
            try:
                cursor.execute("SELECT count(*) as count FROM users")
                user_count = cursor.fetchone()
                print("Total Users in DB:", user_count['count'])
            except:
                print("Note: Table 'users' not found or empty.")
            
        conn.close()
        return True
    except Exception as e:
        print("\nConnection Failed!")
        print("Error:", str(e))
        return False

if __name__ == "__main__":
    test_connection()
