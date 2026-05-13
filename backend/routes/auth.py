from flask import Blueprint, jsonify, request
from flask_jwt_extended import create_access_token
from extensions import bcrypt
# Comment out the User import for now
# from models.models import User

auth_bp = Blueprint('auth', __name__, url_prefix='/api/auth')

@auth_bp.route('/ping', methods=['GET'])
def ping():
    return jsonify({"status": "success", "message": "Auth route is working!"}), 200

@auth_bp.route('/register', methods=['POST'])
def register():
    """Simple test registration endpoint"""
    try:
        data = request.get_json()
        return jsonify({
            "message": "Registration endpoint reached (database not connected yet)",
            "received_data": data
        }), 200
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@auth_bp.route('/login', methods=['POST'])
def login():
    """Simple test login endpoint"""
    try:
        data = request.get_json()
        return jsonify({
            "message": "Login endpoint reached (database not connected yet)",
            "received_data": data
        }), 200
    except Exception as e:
        return jsonify({"error": str(e)}), 500