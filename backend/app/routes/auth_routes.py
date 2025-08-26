from flask import Blueprint, request, jsonify
from app.controllers.auth_controller import register_user, login_user, authenticate_with_google, verify_token

auth_bp = Blueprint('auth', __name__)

@auth_bp.route('/register', methods=['POST'])
def register():
    data = request.json
    result = register_user(data)
    if 'error' in result:
        return jsonify(result), 400
    return jsonify(result)

@auth_bp.route('/login', methods=['POST'])
def login():
    data = request.json
    result = login_user(data)
    if 'error' in result:
        return jsonify(result), 401
    return jsonify(result)

@auth_bp.route('/google', methods=['POST'])
def google_auth():
    token_id = request.json.get('token_id')
    result = authenticate_with_google(token_id)
    if 'error' in result:
        return jsonify(result), 401
    return jsonify(result)

@auth_bp.route('/validate', methods=['GET'])
def validate_token():
    auth_header = request.headers.get('Authorization')
    if not auth_header or not auth_header.startswith('Bearer '):
        return jsonify({'error': 'Invalid token format'}), 401
    
    token = auth_header.split(' ')[1]
    result = verify_token(token)
    
    if 'error' in result:
        return jsonify(result), 401
    
    return jsonify(result)