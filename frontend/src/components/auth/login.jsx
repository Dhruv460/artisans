import React, { useContext, useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { AuthContext } from '../../context/authContext';
import GoogleAuthButton from './googleAuthButton';

const LoginPage = () => {
  const { currentUser, loading, login } = useContext(AuthContext);
  const [authError, setAuthError] = useState('');
  const navigate = useNavigate();

  // Handle successful Google login
  const handleGoogleSuccess = (data) => {
    try {
      console.log("Google login successful:", data);
      
      // If your AuthContext has a login method, use it
      if (typeof login === 'function') {
        login(data.user, data.token);
      } else {
        // Otherwise, handle auth state manually
        localStorage.setItem('authToken', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));
        
        // Redirect to dashboard or onboarding based on isNewUser flag
        if (data.isNewUser) {
          navigate('/onboarding');
        } else {
          navigate('/dashboard');
        }
      }
    } catch (error) {
      console.error("Error handling Google login success:", error);
      setAuthError("Authentication succeeded but there was an error logging in. Please try again.");
    }
  };

  // If already logged in, redirect to dashboard
  if (loading) {
    return (
      <div className="min-h-screen flex justify-center items-center bg-neutral-light">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }
  
  if (currentUser) {
    return <Navigate to="/dashboard" />;
  }

  return (
    <div className="min-h-screen flex justify-center items-center bg-neutral-light px-4">
      <div className="w-full max-w-md bg-white rounded-lg shadow-lg p-8">
        <div className="text-center mb-8">
          <img src="/logo.png" alt="CraftConnect" className="h-16 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-gray-800 mb-2">Welcome to CraftConnect</h1>
          <p className="text-gray-600">
            Connect Indian Crafts to the Global Market
          </p>
        </div>
        
        <div className="space-y-6">
          {/* Pass the onSuccess handler to GoogleAuthButton */}
          <GoogleAuthButton onSuccess={handleGoogleSuccess} />
          
          {/* Show auth error if any */}
          {authError && (
            <div className="text-red-500 text-sm text-center">
              {authError}
            </div>
          )}
          
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-300"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-white text-gray-500">or continue with</span>
            </div>
          </div>
          
          <button className="w-full py-3 px-4 border border-gray-300 rounded-md text-gray-700 bg-white opacity-50 cursor-not-allowed" disabled>
            Phone Number
          </button>
          
          <button className="w-full py-3 px-4 border border-gray-300 rounded-md text-gray-700 bg-white opacity-50 cursor-not-allowed" disabled>
            Email
          </button>
        </div>
        
        <div className="mt-8 text-center text-sm text-gray-600">
          <p>New to CraftConnect? <a href="/about" className="text-primary hover:text-primary-dark font-medium">Learn more</a> about our platform</p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;