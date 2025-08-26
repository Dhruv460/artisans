import { GoogleLogin } from '@react-oauth/google';
import axios from 'axios';
import { useState } from 'react';

const GoogleAuthButton = ({ onSuccess = () => {} }) => {
  const [error, setError] = useState(null);

  const handleGoogleSuccess = async (response) => {
    try {
      // Get the ID token from Google's response
      const token = response.credential;
      console.log("ID Token received:", token.substring(0, 20) + "...");
      
      // Send the token to your backend
      const result = await axios.post("http://127.0.0.1:5001/api/auth/google", {
        token_id: token
      });
      
      console.log("Login successful:", result.data);
      
      if (result.data.token) {
        localStorage.setItem('authToken', result.data.token);
        
        // Check if onSuccess is provided and is a function
        if (typeof onSuccess === 'function') {
          onSuccess(result.data);
        }
      }
    } catch (error) {
      console.error("Google login error:", error);
      setError("Google authentication failed. Please try again.");
    }
  };

  return (
    <div>
      <GoogleLogin
        onSuccess={handleGoogleSuccess}
        onError={() => setError("Google login failed")}
        useOneTap
      />
      {error && <p className="text-red-500 mt-2">{error}</p>}
    </div>
  );
};

export default GoogleAuthButton;