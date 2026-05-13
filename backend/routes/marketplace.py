from flask import Blueprint, jsonify
from models.models import Product

market_bp = Blueprint('marketplace', __name__, url_prefix='/api/marketplace')

@market_bp.route('/test', methods=['GET'])
def test():
    return jsonify({"message": "Marketplace route works!"}), 200