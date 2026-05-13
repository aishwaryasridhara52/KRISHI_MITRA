import os, requests, smtplib
from datetime import datetime
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
from flask import Flask, request, jsonify
from flask_sqlalchemy import SQLAlchemy
from flask_bcrypt import Bcrypt
from flask_jwt_extended import JWTManager, create_access_token, jwt_required, get_jwt_identity
from flask_cors import CORS
from dotenv import load_dotenv

load_dotenv()
app = Flask(__name__)
app.url_map.strict_slashes = False
CORS(app, origins=["http://localhost:5173","http://127.0.0.1:5173","http://localhost:5174","http://127.0.0.1:5174"])

DB_USER = os.getenv('DB_USER','root')
DB_PASS = os.getenv('DB_PASSWORD','root123')
DB_HOST = os.getenv('DB_HOST','localhost')
DB_PORT = os.getenv('DB_PORT','3306')
DB_NAME = os.getenv('DB_NAME','krishi_mitra')
app.config['SQLALCHEMY_DATABASE_URI'] = "mysql+pymysql://"+DB_USER+":"+DB_PASS+"@"+DB_HOST+":"+DB_PORT+"/"+DB_NAME
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
app.config['SECRET_KEY'] = os.getenv('SECRET_KEY','krishi-secret-2024')
app.config['JWT_SECRET_KEY'] = os.getenv('JWT_SECRET_KEY','krishi-jwt-2024')

db = SQLAlchemy(app)
bcrypt = Bcrypt(app)
jwt = JWTManager(app)


class User(db.Model):
    __tablename__ = 'users'
    id            = db.Column(db.Integer, primary_key=True)
    name          = db.Column(db.String(120), nullable=False)
    email         = db.Column(db.String(120), unique=True, nullable=False)
    password_hash = db.Column(db.String(255), nullable=False)
    role          = db.Column(db.Enum('farmer', 'expert'), nullable=False, default='farmer')
    phone         = db.Column(db.String(20))
    location      = db.Column(db.String(150))
    created_at    = db.Column(db.DateTime, default=datetime.utcnow)

    def set_password(self, pw):
        self.password_hash = bcrypt.generate_password_hash(pw).decode('utf-8')

    def check_password(self, pw):
        return bcrypt.check_password_hash(self.password_hash, pw)

    def to_dict(self):
        return {
            'id':         self.id,
            'name':       self.name,
            'email':      self.email,
            'phone':      self.phone,
            'role':       self.role,
            'location':   self.location,
            'created_at': str(self.created_at)
        }


class Crop(db.Model):
    __tablename__ = 'crops'
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100), nullable=False)
    hindi_name = db.Column(db.String(100))
    category = db.Column(db.String(50))
    season = db.Column(db.String(50))
    min_price = db.Column(db.Float)
    max_price = db.Column(db.Float)
    modal_price = db.Column(db.Float)
    unit = db.Column(db.String(20))
    market = db.Column(db.String(150))
    district = db.Column(db.String(100))
    state = db.Column(db.String(100))
    description = db.Column(db.Text)
    sowing_time = db.Column(db.String(100))
    harvest_time = db.Column(db.String(100))
    duration_days = db.Column(db.Integer)
    water_req = db.Column(db.String(50))
    soil_type = db.Column(db.String(100))
    image_url = db.Column(db.String(500))
    is_active = db.Column(db.Boolean, default=True)

    def to_dict(self):
        return {
            'id': self.id,
            'name': self.name,
            'hindi_name': self.hindi_name,
            'category': self.category,
            'season': self.season,
            'min_price': self.min_price,
            'max_price': self.max_price,
            'modal_price': self.modal_price,
            'unit': self.unit,
            'market': self.market,
            'district': self.district,
            'state': self.state,
            'description': self.description,
            'sowing_time': self.sowing_time,
            'harvest_time': self.harvest_time,
            'duration_days': self.duration_days,
            'water_req': self.water_req,
            'soil_type': self.soil_type,
            'image_url': self.image_url
        }


class MarketListing(db.Model):
    __tablename__ = 'market_listings'
    id = db.Column(db.Integer, primary_key=True)
    seller_id = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=False)
    title = db.Column(db.String(200), nullable=False)
    description = db.Column(db.Text)
    category = db.Column(db.String(50))
    price = db.Column(db.Float, nullable=False)
    unit = db.Column(db.String(30))
    quantity = db.Column(db.Float)
    location = db.Column(db.String(150))
    state = db.Column(db.String(100))
    image_url = db.Column(db.String(500))
    is_organic = db.Column(db.Boolean, default=False)
    is_available = db.Column(db.Boolean, default=True)
    rating = db.Column(db.Float, default=4.5)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    seller = db.relationship('User', backref='listings', lazy=True)

    def to_dict(self):
        return {
            'id': self.id,
            'seller_id': self.seller_id,
            'seller_name': self.seller.name if self.seller else 'Unknown',
            'title': self.title,
            'description': self.description,
            'category': self.category,
            'price': self.price,
            'unit': self.unit,
            'quantity': self.quantity,
            'location': self.location,
            'state': self.state,
            'image_url': self.image_url,
            'is_organic': self.is_organic,
            'is_available': self.is_available,
            'rating': self.rating,
            'created_at': str(self.created_at)
        }


class Equipment(db.Model):
    __tablename__ = 'equipment'
    id = db.Column(db.Integer, primary_key=True)
    owner_id = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=False)
    name = db.Column(db.String(200), nullable=False)
    category = db.Column(db.String(50))
    description = db.Column(db.Text)
    brand = db.Column(db.String(100))
    model_year = db.Column(db.Integer)
    horsepower = db.Column(db.String(20))
    hours_used = db.Column(db.Integer)
    rental_price = db.Column(db.Float)
    purchase_price = db.Column(db.Float)
    price_type = db.Column(db.String(20), default='rent')
    condition_type = db.Column(db.String(20), default='good')
    location = db.Column(db.String(150))
    state = db.Column(db.String(100))
    image_url = db.Column(db.String(500))
    is_available = db.Column(db.Boolean, default=True)
    rating = db.Column(db.Float, default=4.5)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    owner = db.relationship('User', backref='equipment', lazy=True)

    def to_dict(self):
        return {
            'id': self.id,
            'owner_id': self.owner_id,
            'owner_name': self.owner.name if self.owner else 'Unknown',
            'name': self.name,
            'category': self.category,
            'description': self.description,
            'brand': self.brand,
            'model_year': self.model_year,
            'horsepower': self.horsepower,
            'hours_used': self.hours_used,
            'rental_price': self.rental_price,
            'purchase_price': self.purchase_price,
            'price_type': self.price_type,
            'condition_type': self.condition_type,
            'location': self.location,
            'state': self.state,
            'image_url': self.image_url,
            'is_available': self.is_available,
            'rating': self.rating
        }


class Scheme(db.Model):
    __tablename__ = 'schemes'
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(250), nullable=False)
    short_name = db.Column(db.String(80))
    category = db.Column(db.String(50))
    description = db.Column(db.Text)
    benefits = db.Column(db.Text)
    eligibility = db.Column(db.Text)
    documents = db.Column(db.Text)
    ministry = db.Column(db.String(200))
    website_url = db.Column(db.String(500))
    helpline = db.Column(db.String(50))
    deadline = db.Column(db.String(100))
    max_benefit = db.Column(db.String(100))
    scheme_type = db.Column(db.String(20), default='central')
    is_active = db.Column(db.Boolean, default=True)

    def to_dict(self):
        return {
            'id': self.id,
            'name': self.name,
            'short_name': self.short_name,
            'category': self.category,
            'description': self.description,
            'benefits': self.benefits,
            'eligibility': self.eligibility,
            'documents': self.documents,
            'ministry': self.ministry,
            'website_url': self.website_url,
            'helpline': self.helpline,
            'deadline': self.deadline,
            'max_benefit': self.max_benefit,
            'scheme_type': self.scheme_type,
            'is_active': self.is_active
        }


class ForumPost(db.Model):
    __tablename__ = 'forum_posts'
    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=False)
    title = db.Column(db.String(300), nullable=False)
    content = db.Column(db.Text, nullable=False)
    category = db.Column(db.String(50), default='general')
    likes = db.Column(db.Integer, default=0)
    views = db.Column(db.Integer, default=0)
    is_active = db.Column(db.Boolean, default=True)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    author = db.relationship('User', backref='posts', lazy=True)
    replies = db.relationship('ForumReply', backref='post', lazy=True)

    def to_dict(self):
        reply_count = len(list(self.replies))
        return {
            'id': self.id,
            'user_id': self.user_id,
            'author_name': self.author.name if self.author else 'Unknown',
            'title': self.title,
            'content': self.content,
            'category': self.category,
            'likes': self.likes,
            'views': self.views,
            'reply_count': reply_count,
            'created_at': str(self.created_at)
        }


class ForumReply(db.Model):
    __tablename__ = 'forum_replies'
    id = db.Column(db.Integer, primary_key=True)
    post_id = db.Column(db.Integer, db.ForeignKey('forum_posts.id'), nullable=False)
    user_id = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=False)
    content = db.Column(db.Text, nullable=False)
    likes = db.Column(db.Integer, default=0)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    author = db.relationship('User', backref='replies', lazy=True)

    def to_dict(self):
        return {
            'id': self.id,
            'post_id': self.post_id,
            'user_id': self.user_id,
            'author_name': self.author.name if self.author else 'Unknown',
            'content': self.content,
            'likes': self.likes,
            'created_at': str(self.created_at)
        }


def ok(data=None, msg="OK", code=200):
    return jsonify({"success": True, "message": msg, "data": data}), code

def err(msg="Error", code=400):
    return jsonify({"success": False, "message": msg}), code


@app.route('/api/health')
def health():
    return ok({"status": "running", "version": "2.0"})


def validate_security_rules(email, password):
    import re
    # Email: @gmail.com + 1 Capital + 1 Number
    if not (email.lower().endswith("@gmail.com") and any(c.isupper() for c in email) and any(c.isdigit() for c in email)):
        return False, "Email must contain @gmail.com, a capital letter, and a number."
    
    # Password: 1 Capital + 1 Number + 1 Special Char
    # ...



@app.route('/api/auth/register', methods=['POST'])
def register():
    d = request.get_json()
    if not d: return err("No data provided")
    
    email = d.get('email', '')
    password = d.get('password', '')
    print(f"DEBUG: Register attempt for {email}")
    
    # Apply Security Rules
    is_valid, msg = validate_security_rules(email, password)
    if not is_valid: 
        print(f"DEBUG: Register failed - {msg}")
        return err(msg, 400)
    
    if User.query.filter_by(email=email).first():
        print(f"DEBUG: Register failed - Email exists")
        return err("Email already registered", 409)
        
    u = User(
        name=d.get('fullName', email.split('@')[0]),
        email=email,
        phone=d.get('phone'),
        role=d.get('userType', 'farmer'),
        location=d.get('location', 'Unknown')
    )
    u.set_password(password)
    db.session.add(u)
    db.session.commit()
    print(f"DEBUG: User {email} saved to database!")
    
    token = create_access_token(identity=str(u.id))
    return ok({"token": token, "user": u.to_dict()}, "Registered successfully", 201)


@app.route('/api/auth/login', methods=['POST'])
def login():
    d = request.get_json()
    if not d: return err("No data provided")
    
    email = d.get('email', '')
    password = d.get('password', '')
    print(f"DEBUG: Login attempt for {email}")
    
    # Apply Security Rules
    is_valid, msg = validate_security_rules(email, password)
    if not is_valid: 
        print(f"DEBUG: Login failed - {msg}")
        return err(msg, 400)
    
    u = User.query.filter_by(email=email).first()
    
    if not u:
        print(f"DEBUG: Login failed - User not found in DB")
        return err("User not found. Please register first.", 401)

    if not u.check_password(password):
        print(f"DEBUG: Login failed - Incorrect password")
        return err("Invalid password", 401)
        
    print(f"DEBUG: Login successful for {email}!")
    token = create_access_token(identity=str(u.id))
    return ok({"token": token, "user": u.to_dict()}, "Login successful")


def send_reset_email(target_email):
    sender_email = os.getenv('SMTP_USER')
    sender_password = os.getenv('SMTP_PASS')
    smtp_server = os.getenv('SMTP_SERVER', 'smtp.gmail.com')
    smtp_port = int(os.getenv('SMTP_PORT', 587))
    
    if not sender_email or not sender_password or "your-actual" in sender_password:
        print("\n" + "="*50)
        print(f"SIMULATION MODE: Reset link for {target_email}:")
        print(f"http://localhost:5173/forgotpassword")
        print("="*50 + "\n")
        return True, "Simulated: Check terminal for link"
    
    # ... (rest of actual SMTP logic)

    if not sender_email or not sender_password or "your-actual" in sender_password:
        print("\n" + "="*50)
        print(f"SIMULATION MODE: Reset link for {target_email}:")
        print(f"http://localhost:5173/forgotpassword")
        print("="*50 + "\n")
        return True, "Simulated: Check terminal for link"
    
    # ... (rest of actual SMTP logic)

    # Check for empty or placeholder credentials
    if not sender_email or not sender_password or \
       "your-email" in sender_email or "your-app-password" in sender_password:
        print(f"ERROR: SMTP credentials not configured in .env for {target_email}")
        return False, "SMTP credentials not configured. Please check .env file."

    try:
        subject = "Reset Your Krishi Mitra Password"
        body = f"""
        Hello,

        We received a request to reset your password for your Krishi Mitra account.
        Click the link below to reset it:
        
        {os.getenv('FRONTEND_URL', 'http://localhost:5173')}/forgotpassword

        If you did not request this, please ignore this email.

        Best regards,
        The Krishi Mitra Team
        """
        
        msg = MIMEMultipart()
        msg['From'] = sender_email
        msg['To'] = target_email
        msg['Subject'] = subject
        msg.attach(MIMEText(body, 'plain'))

        server = smtplib.SMTP(smtp_server, smtp_port)
        server.timeout = 10 # Add timeout
        server.starttls()
        server.login(sender_email, sender_password)
        server.send_message(msg)
        server.quit()
        print(f"DEBUG: Email successfully sent to {target_email}")
        return True, "Email sent successfully"
    except Exception as e:
        error_msg = str(e)
        print(f"DEBUG: Failed to send email to {target_email}: {error_msg}")
        return False, error_msg


@app.route('/api/auth/forgot-password', methods=['POST'])
def forgot_password():
    d = request.get_json()
    if not d: return err("No data provided")
    
    email = d.get('email', '')
    print(f"DEBUG: Forgot password attempt for {email}")
    
    u = User.query.filter_by(email=email).first()
    if not u:
        return err("No account found with this email address.", 404)
        
    # Send actual email
    success, message = send_reset_email(email)
    
    if success:
        return ok(msg="Reset link sent to your email!")
    else:
        return err(message, 500)


@app.route('/api/auth/me')
@jwt_required()
def get_me():
    u = User.query.get(int(get_jwt_identity()))
    return ok(u.to_dict()) if u else err("Not found", 404)


@app.route('/api/weather')
@jwt_required()
def weather():
    city = request.args.get('city', 'Delhi')
    api_key = os.getenv('OPENWEATHER_API_KEY', '')
    if not api_key or 'your_' in api_key:
        return ok({
            "city": city, "temperature": 28, "feels_like": 30,
            "humidity": 65, "description": "Partly Cloudy",
            "wind_speed": 12, "icon": "02d", "min_temp": 22, "max_temp": 34,
            "forecast": [
                {"day": "Mon", "temp": 30, "icon": "01d"},
                {"day": "Tue", "temp": 27, "icon": "10d"},
                {"day": "Wed", "temp": 25, "icon": "10d"},
                {"day": "Thu", "temp": 29, "icon": "02d"},
                {"day": "Fri", "temp": 31, "icon": "01d"}
            ]
        })
    try:
        r = requests.get(
            "https://api.openweathermap.org/data/2.5/weather",
            params={"q": city, "appid": api_key, "units": "metric"},
            timeout=5
        )
        if r.status_code != 200:
            return err("City not found", 404)
        w = r.json()
        return ok({
            "city": w['name'],
            "temperature": round(w['main']['temp']),
            "feels_like": round(w['main']['feels_like']),
            "humidity": w['main']['humidity'],
            "description": w['weather'][0]['description'].title(),
            "wind_speed": round(w['wind']['speed'] * 3.6),
            "icon": w['weather'][0]['icon'],
            "min_temp": round(w['main']['temp_min']),
            "max_temp": round(w['main']['temp_max'])
        })
    except Exception as e:
        return err(str(e), 500)


@app.route('/api/crops')
@jwt_required()
def get_crops():
    q = Crop.query.filter_by(is_active=True)
    if request.args.get('category'):
        q = q.filter_by(category=request.args['category'])
    if request.args.get('season'):
        q = q.filter_by(season=request.args['season'])
    if request.args.get('state'):
        q = q.filter_by(state=request.args['state'])
    return ok([c.to_dict() for c in q.all()])


@app.route('/api/crops/<int:cid>')
@jwt_required()
def get_crop(cid):
    c = Crop.query.get(cid)
    return ok(c.to_dict()) if c else err("Not found", 404)


@app.route('/api/marketplace')
@jwt_required()
def get_listings():
    q = MarketListing.query.filter_by(is_available=True)
    if request.args.get('category'):
        q = q.filter_by(category=request.args['category'])
    if request.args.get('state'):
        q = q.filter_by(state=request.args['state'])
    if request.args.get('organic') == 'true':
        q = q.filter_by(is_organic=True)
    return ok([l.to_dict() for l in q.order_by(MarketListing.created_at.desc()).all()])


@app.route('/api/marketplace', methods=['POST'])
@jwt_required()
def create_listing():
    uid = int(get_jwt_identity())
    d = request.get_json()
    l = MarketListing(
        seller_id=uid, title=d.get('title'),
        description=d.get('description'), category=d.get('category'),
        price=d.get('price'), unit=d.get('unit'), quantity=d.get('quantity'),
        location=d.get('location'), state=d.get('state'),
        image_url=d.get('image_url'), is_organic=d.get('is_organic', False)
    )
    db.session.add(l)
    db.session.commit()
    return ok(l.to_dict(), "Listing created", 201)


@app.route('/api/marketplace/<int:lid>', methods=['DELETE'])
@jwt_required()
def delete_listing(lid):
    uid = int(get_jwt_identity())
    l = MarketListing.query.get(lid)
    if not l:
        return err("Not found", 404)
    if l.seller_id != uid:
        return err("Unauthorized", 403)
    l.is_available = False
    db.session.commit()
    return ok(message="Listing removed")


@app.route('/api/equipment')
@jwt_required()
def get_equipment():
    q = Equipment.query.filter_by(is_available=True)
    if request.args.get('category'):
        q = q.filter_by(category=request.args['category'])
    if request.args.get('state'):
        q = q.filter_by(state=request.args['state'])
    if request.args.get('price_type'):
        q = q.filter_by(price_type=request.args['price_type'])
    return ok([e.to_dict() for e in q.order_by(Equipment.created_at.desc()).all()])


@app.route('/api/equipment', methods=['POST'])
@jwt_required()
def add_equipments():
    uid = int(get_jwt_identity())
    d = request.get_json()
    e = Equipment(
        owner_id=uid, name=d.get('name'), category=d.get('category'),
        description=d.get('description'), brand=d.get('brand'),
        model_year=d.get('model_year'), horsepower=d.get('horsepower'),
        hours_used=d.get('hours_used'), rental_price=d.get('rental_price'),
        purchase_price=d.get('purchase_price'), price_type=d.get('price_type', 'rent'),
        condition_type=d.get('condition_type', 'good'), location=d.get('location'),
        state=d.get('state'), image_url=d.get('image_url')
    )
    db.session.add(e)
    db.session.commit()
    return ok(e.to_dict(), "Equipment added", 201)


@app.route('/api/schemes')
@jwt_required()
def get_schemes():
    q = Scheme.query.filter_by(is_active=True)
    if request.args.get('category'):
        q = q.filter_by(category=request.args['category'])
    return ok([s.to_dict() for s in q.all()])


@app.route('/api/schemes/<int:sid>')
@jwt_required()
def get_scheme(sid):
    s = Scheme.query.get(sid)
    return ok(s.to_dict()) if s else err("Not found", 404)


@app.route('/api/forum/posts')
@jwt_required()
def get_posts():
    q = ForumPost.query.filter_by(is_active=True)
    if request.args.get('category'):
        q = q.filter_by(category=request.args['category'])
    return ok([p.to_dict() for p in q.order_by(ForumPost.created_at.desc()).all()])


@app.route('/api/forum/posts', methods=['POST'])
@jwt_required()
def create_post():
    uid = int(get_jwt_identity())
    d = request.get_json()
    p = ForumPost(
        user_id=uid, title=d.get('title'),
        content=d.get('content'), category=d.get('category', 'general')
    )
    db.session.add(p)
    db.session.commit()
    return ok(p.to_dict(), "Post created", 201)


@app.route('/api/forum/posts/<int:pid>')
@jwt_required()
def get_post(pid):
    p = ForumPost.query.get(pid)
    if not p:
        return err("Not found", 404)
    p.views += 1
    db.session.commit()
    data = p.to_dict()
    data['replies'] = [r.to_dict() for r in p.replies]
    return ok(data)


@app.route('/api/forum/posts/<int:pid>/replies', methods=['POST'])
@jwt_required()
def add_reply(pid):
    uid = int(get_jwt_identity())
    d = request.get_json()
    p = ForumPost.query.get(pid)
    if not p:
        return err("Post not found", 404)
    r = ForumReply(post_id=pid, user_id=uid, content=d.get('content'))
    db.session.add(r)
    db.session.commit()
    return ok(r.to_dict(), "Reply added", 201)


@app.route('/api/dashboard/stats')
@jwt_required()
def stats():
    return ok({
        "total_farmers":  User.query.filter_by(role='farmer').count(),
        "total_listings": MarketListing.query.filter_by(is_available=True).count(),
        "total_equipment":Equipment.query.filter_by(is_available=True).count(),
        "total_schemes":  Scheme.query.filter_by(is_active=True).count(),
        "total_crops":    Crop.query.count(),
        "forum_posts":    ForumPost.query.filter_by(is_active=True).count()
    })


@app.errorhandler(404)
def not_found(e):
    return err("Route not found", 404)

@app.errorhandler(500)
def server_error(e):
    return err("Server error", 500)


if __name__ == '__main__':
    with app.app_context():
        print("Connecting to MySQL database...")
        try:
            db.create_all()
            print("Database connected successfully!")
        except Exception as e:
            print("Database error: " + str(e))
            print("Check your .env file and make sure MySQL is running")
    app.run(debug=True, host='0.0.0.0', port=5000)