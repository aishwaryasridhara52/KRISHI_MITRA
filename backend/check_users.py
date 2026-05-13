from app import app, db, User
with app.app_context():
    users = User.query.all()
    print("Registered Emails:")
    for u in users:
        print(f"- {u.email}")
