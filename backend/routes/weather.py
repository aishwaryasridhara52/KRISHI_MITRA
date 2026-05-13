from flask import Blueprint, jsonify

weather_bp = Blueprint('weather', __name__, url_prefix='/api/weather')

@weather_bp.route('/test', methods=['GET'])
def test():
    return jsonify({"message": "Weather route works!"}), 200