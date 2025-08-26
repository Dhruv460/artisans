"""
This file is for reference only since MongoDB is schemaless
It describes the expected document structure
"""

USER_SCHEMA = {
    '_id': 'ObjectId',
    'name': 'string',
    'email': 'string',
    'password_hash': 'string',
    'profile_picture': 'string or None',
    'phone': 'string or None',
    'address': 'string or None',
    'role': 'string - one of USER, ARTISAN, ADMIN',
    'is_google_auth': 'boolean',
    'onboarding_status': {
        'profileCompleted': 'boolean',
        'artisanProfileCompleted': 'boolean'
    },
    'created_at': 'datetime',
    'updated_at': 'datetime'
}

ARTISAN_PROFILE_SCHEMA = {
    '_id': 'ObjectId',
    'user_id': 'string - reference to users collection',
    'craft_type': 'string',
    'experience_years': 'integer',
    'bio': 'string',
    'location': 'string',
    'portfolio_images': ['array of strings'],
    'created_at': 'datetime',
    'updated_at': 'datetime'
}