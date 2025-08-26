# from flask import Flask, request
# from flask_cors import CORS
# from app.config import Config
# import pymongo
# from flask import jsonify

# # Initialize MongoDB client
# mongo_client = pymongo.MongoClient(Config.MONGO_URI)
# db = mongo_client.get_database()

# def create_app(config_class=Config):
#     app = Flask(__name__)
#     app.config.from_object(config_class)
    
#     # SIMPLER CORS SETUP - Apply to entire app
#     CORS(app, origins=["http://localhost:5173"], supports_credentials=True)
    
#     # Register blueprints
#     from app.routes.auth_routes import auth_bp
#     from app.routes.user_routes import user_bp
    
#     app.register_blueprint(auth_bp, url_prefix='/api/auth')
#     app.register_blueprint(user_bp, url_prefix='/api/users')
    
#     @app.route('/api/health')
#     def health_check():
#         return jsonify({'status': 'healthy'})
    
#     return app

from flask import Flask, jsonify
from flask_cors import CORS
from app.config import Config
import pymongo

# Initialize MongoDB client
mongo_client = pymongo.MongoClient(Config.MONGO_URI)
db = mongo_client.get_database()

def create_app(config_class=Config):
    app = Flask(__name__)
    app.config.from_object(config_class)
    
    # Simple CORS configuration that will work
    CORS(app)
    
    # Register blueprints
    from app.routes.auth_routes import auth_bp
    from app.routes.user_routes import user_bp
    
    app.register_blueprint(auth_bp, url_prefix='/api/auth')
    app.register_blueprint(user_bp, url_prefix='/api/users')
    
    @app.route('/api/health')
    def health_check():
        return jsonify({'status': 'healthy'})
    
    return app