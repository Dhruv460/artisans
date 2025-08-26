from flask import Blueprint, request, jsonify
from app.controllers.user_controller import (
    get_user_profile, 
    update_user_profile, 
    update_artisan_details, 
    get_artisan_by_id,
    get_artisans
)
from app.utils.auth_utils import token_required

user_bp = Blueprint('user', __name__)

@user_bp.route('/profile', methods=['GET'])
@token_required
def profile(current_user):
    result = get_user_profile(current_user['_id'])
    return jsonify(result)

@user_bp.route('/profile', methods=['PUT'])
@token_required
def update_profile(current_user):
    data = request.json
    result = update_user_profile(current_user['_id'], data)
    return jsonify(result)

@user_bp.route('/artisan-details', methods=['POST'])
@token_required
def artisan_details(current_user):
    data = request.json
    result = update_artisan_details(current_user['_id'], data)
    return jsonify(result)

@user_bp.route('/artisan/<artisan_id>', methods=['GET'])
def get_artisan(artisan_id):
    result = get_artisan_by_id(artisan_id)
    if 'error' in result:
        return jsonify(result), 404
    return jsonify(result)

@user_bp.route('/artisans', methods=['GET'])
def list_artisans():
    craft_type = request.args.get('craftType')
    location = request.args.get('location')
    result = get_artisans(craft_type, location)
    return jsonify(result)