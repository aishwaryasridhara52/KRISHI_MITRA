from flask import Blueprint, jsonify
from models.models import GovernmentScheme

schemes_bp = Blueprint('schemes', __name__, url_prefix='/api/schemes')

@schemes_bp.route('/test', methods=['GET'])
def test():
    return jsonify({"message": "Schemes route works!"}), 200