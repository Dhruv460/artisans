from app import create_app
# Add to run.py
import os
print(f"GOOGLE_CLIENT_ID loaded as: {os.environ.get('GOOGLE_CLIENT_ID')}")
app = create_app()

if __name__ == '__main__':
    # Change port from 5000 to 5001 or another available port
    app.run(debug=True, port=5001)