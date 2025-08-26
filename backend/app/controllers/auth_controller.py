from app import db
from app.utils.auth_utils import hash_password, verify_password, generate_token, decode_token
from google.oauth2 import id_token
from google.auth.transport import requests
from flask import current_app
from bson.objectid import ObjectId
from datetime import datetime

def register_user(data):
    # Check if email already exists
    if db.users.find_one({'email': data.get('email')}):
        return {'error': 'Email already registered'}
    
    # Create new user
    new_user = {
        'name': data.get('name'),
        'email': data.get('email'),
        'password_hash': hash_password(data.get('password')),
        'role': 'USER',
        'profile_picture': None,
        'phone': None,
        'address': None,
        'is_google_auth': False,
        'onboarding_status': {},
        'created_at': datetime.utcnow(),
        'updated_at': datetime.utcnow()
    }
    
    result = db.users.insert_one(new_user)
    new_user['_id'] = str(result.inserted_id)
    
    # Generate JWT token
    token = generate_token(new_user['_id'])
    
    return {
        'token': token,
        'user': _format_user(new_user),
        'isNewUser': True
    }

def login_user(data):
    user = db.users.find_one({'email': data.get('email')})
    
    if not user or not verify_password(data.get('password'), user.get('password_hash')):
        return {'error': 'Invalid email or password'}
    
    # Generate JWT token
    token = generate_token(str(user['_id']))
    
    return {
        'token': token,
        'user': _format_user(user),
        'isNewUser': not user.get('onboarding_status', {}).get('profileCompleted', False)
    }

def authenticate_with_google(token_id):
    try:
        # Debug information
        print(f"Token ID (first 10 chars): {token_id[:10]}...")
        print(f"Google Client ID config value: {current_app.config.get('GOOGLE_CLIENT_ID')}")
        
        # Check if Google Client ID is available
        client_id = current_app.config.get('GOOGLE_CLIENT_ID')
        if not client_id:
            print("ERROR: Google Client ID is not set in Flask config!")
            return {'error': 'Server configuration error - Google Client ID missing'}, 500
        
        # Verify the token
        idinfo = id_token.verify_oauth2_token(
            token_id, 
            requests.Request(), 
            client_id
        )
        
        # Get user info
        email = idinfo['email']
        name = idinfo['name']
        profile_picture = idinfo.get('picture')
        
        print(f"Successfully authenticated Google user: {email}")
        
        # Check if user exists
        user = db.users.find_one({'email': email})
        is_new_user = False
        
        if not user:
            # Create new user
            print(f"Creating new user for: {email}")
            new_user = {
                'name': name,
                'email': email,
                'profile_picture': profile_picture,
                'is_google_auth': True,
                'role': 'USER',
                'phone': None,
                'address': None,
                'onboarding_status': {},
                'created_at': datetime.utcnow(),
                'updated_at': datetime.utcnow()
            }
            
            result = db.users.insert_one(new_user)
            user = db.users.find_one({'_id': result.inserted_id})
            is_new_user = True
            print(f"New user created with ID: {result.inserted_id}")
        else:
            print(f"Found existing user: {user.get('_id')}")
        
        # Generate JWT token
        token = generate_token(str(user['_id']))
        print(f"Generated JWT token for user")
        
        return {
            'token': token,
            'user': _format_user(user),
            'isNewUser': is_new_user or not user.get('onboarding_status', {}).get('profileCompleted', False)
        }
        
    except ValueError as e:
        print(f"Google token validation error: {str(e)}")
        return {'error': f'Invalid token: {str(e)}'}, 401
    except Exception as e:
        print(f"Unexpected error in Google auth: {str(e)}")
        import traceback
        traceback.print_exc()
        return {'error': f'Authentication error: {str(e)}'}, 500
    
    
def verify_token(token):
    decoded = decode_token(token)
    
    if 'error' in decoded:
        return decoded
    
    user_id = decoded.get('sub')
    
    try:
        user = db.users.find_one({'_id': ObjectId(user_id)})
    except:
        return {'error': 'Invalid user ID'}
    
    if not user:
        return {'error': 'User not found'}
    
    return {'user': _format_user(user)}

def _format_user(user):
    """Convert MongoDB user document to frontend-friendly format"""
    if not user:
        return None
    
    return {
        'id': str(user['_id']),
        'name': user['name'],
        'email': user['email'],
        'profilePicture': user.get('profile_picture'),
        'phone': user.get('phone'),
        'address': user.get('address'),
        'role': user.get('role'),
        'onboardingStatus': user.get('onboarding_status', {}),
        'createdAt': user.get('created_at').isoformat() if user.get('created_at') else None,
        'updatedAt': user.get('updated_at').isoformat() if user.get('updated_at') else None
    }