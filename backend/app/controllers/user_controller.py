from app import db
from bson.objectid import ObjectId
from datetime import datetime

def get_user_profile(user_id):
    try:
        user = db.users.find_one({'_id': ObjectId(user_id)})
    except:
        return {'error': 'Invalid user ID'}
    
    if not user:
        return {'error': 'User not found'}
    
    return _format_user(user)

def update_user_profile(user_id, data):
    try:
        user = db.users.find_one({'_id': ObjectId(user_id)})
    except:
        return {'error': 'Invalid user ID'}
    
    if not user:
        return {'error': 'User not found'}
    
    # Update basic user info
    update_data = {'updated_at': datetime.utcnow()}
    
    if 'name' in data:
        update_data['name'] = data['name']
    if 'phone' in data:
        update_data['phone'] = data['phone']
    if 'address' in data:
        update_data['address'] = data['address']
    
    # Update onboarding status
    onboarding_status = user.get('onboarding_status', {})
    onboarding_status['profileCompleted'] = True
    update_data['onboarding_status'] = onboarding_status
    
    db.users.update_one({'_id': ObjectId(user_id)}, {'$set': update_data})
    
    # Get updated user
    updated_user = db.users.find_one({'_id': ObjectId(user_id)})
    
    return {
        'message': 'Profile updated successfully',
        'user': _format_user(updated_user)
    }

def update_artisan_details(user_id, data):
    try:
        user = db.users.find_one({'_id': ObjectId(user_id)})
    except:
        return {'error': 'Invalid user ID'}
    
    if not user:
        return {'error': 'User not found'}
    
    # Update user role to ARTISAN
    db.users.update_one({'_id': ObjectId(user_id)}, {'$set': {'role': 'ARTISAN'}})
    
    # Check if artisan profile exists
    artisan_profile = db.artisan_profiles.find_one({'user_id': str(user_id)})
    
    if not artisan_profile:
        # Create new artisan profile
        new_profile = {
            'user_id': str(user_id),
            'craft_type': data.get('craftType'),
            'experience_years': data.get('experienceYears'),
            'bio': data.get('bio'),
            'location': data.get('location'),
            'portfolio_images': [],
            'created_at': datetime.utcnow(),
            'updated_at': datetime.utcnow()
        }
        db.artisan_profiles.insert_one(new_profile)
    else:
        # Update existing artisan profile
        update_data = {
            'craft_type': data.get('craftType', artisan_profile.get('craft_type')),
            'experience_years': data.get('experienceYears', artisan_profile.get('experience_years')),
            'bio': data.get('bio', artisan_profile.get('bio')),
            'location': data.get('location', artisan_profile.get('location')),
            'updated_at': datetime.utcnow()
        }
        db.artisan_profiles.update_one(
            {'user_id': str(user_id)}, 
            {'$set': update_data}
        )
    
    # Update onboarding status
    onboarding_status = user.get('onboarding_status', {})
    onboarding_status['artisanProfileCompleted'] = True
    db.users.update_one(
        {'_id': ObjectId(user_id)}, 
        {'$set': {'onboarding_status': onboarding_status, 'updated_at': datetime.utcnow()}}
    )
    
    # Get updated user
    updated_user = db.users.find_one({'_id': ObjectId(user_id)})
    
    return {
        'message': 'Artisan details updated successfully',
        'user': _format_user(updated_user)
    }

def get_artisan_by_id(artisan_id):
    try:
        user = db.users.find_one({'_id': ObjectId(artisan_id)})
    except:
        return {'error': 'Invalid artisan ID'}
    
    if not user or user.get('role') != 'ARTISAN':
        return {'error': 'Artisan not found'}
    
    artisan_profile = db.artisan_profiles.find_one({'user_id': str(artisan_id)})
    if not artisan_profile:
        return {'error': 'Artisan profile not found'}
    
    artisan_data = _format_user(user)
    artisan_data['artisanProfile'] = {
        'craftType': artisan_profile.get('craft_type'),
        'experienceYears': artisan_profile.get('experience_years'),
        'bio': artisan_profile.get('bio'),
        'location': artisan_profile.get('location'),
        'portfolioImages': artisan_profile.get('portfolio_images', [])
    }
    
    return artisan_data

def get_artisans(craft_type=None, location=None):
    # Build query based on filters
    query = {'role': 'ARTISAN'}
    profile_query = {}
    
    if craft_type:
        profile_query['craft_type'] = craft_type
    
    if location:
        profile_query['location'] = {'$regex': location, '$options': 'i'}
    
    # First get matching artisan profiles
    matching_profiles = list(db.artisan_profiles.find(profile_query))
    matching_user_ids = [ObjectId(profile['user_id']) for profile in matching_profiles]
    
    # Then get the corresponding users
    if matching_user_ids:
        query['_id'] = {'$in': matching_user_ids}
        artisans = list(db.users.find(query))
    else:
        artisans = list(db.users.find(query))
    
    # Format and return the results
    result = []
    for artisan in artisans:
        artisan_data = _format_user(artisan)
        artisan_profile = next((p for p in matching_profiles if p['user_id'] == str(artisan['_id'])), None)
        
        if artisan_profile:
            artisan_data['artisanProfile'] = {
                'craftType': artisan_profile.get('craft_type'),
                'experienceYears': artisan_profile.get('experience_years'),
                'bio': artisan_profile.get('bio'),
                'location': artisan_profile.get('location'),
                'portfolioImages': artisan_profile.get('portfolio_images', [])
            }
        
        result.append(artisan_data)
    
    return {'artisans': result}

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