from flask import Blueprint, jsonify
from models.models import Crop

crops_bp = Blueprint('crops', __name__, url_prefix='/api/crops')

@crops_bp.route('/test', methods=['GET'])
def test():
    return jsonify({"message": "Crops route works!"}), 200