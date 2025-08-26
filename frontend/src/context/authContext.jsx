import React, { createContext, useState, useEffect } from 'react';
import { verifyToken } from '../services/authService';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    const checkAuth = async () => {
      const token = localStorage.getItem('authToken');
      console.log("Token from localStorage:", token ? "Found" : "Not found");
      
      if (token) {
        try {
          console.log("Verifying token...");
          const userData = await verifyToken(token);
          console.log("Token verification successful:", userData);
          setCurrentUser(userData);
        } catch (error) {
          console.error("Token verification failed:", error);
          // Don't remove token on every error - only if it's an auth error
          if (error.response && (error.response.status === 401 || error.response.status === 403)) {
            localStorage.removeItem('authToken');
          }
          setCurrentUser(null);
        }
      } else {
        console.log("No token found in localStorage");
      }
      setLoading(false);
    };
    
    checkAuth();
  }, []);
  
  const login = (user, token) => {
    console.log("Logging in user:", user.email);
    localStorage.setItem('authToken', token);
    setCurrentUser(user);
  };
  
  const logout = () => {
    console.log("Logging out user");
    localStorage.removeItem('authToken');
    setCurrentUser(null);
  };
  
  const updateUser = (userData) => {
    console.log("Updating user data");
    setCurrentUser(userData);
  };
  
  // For debugging
  console.log("AuthContext state:", { currentUser, loading });
  
  return (
    <AuthContext.Provider value={{ 
      currentUser, 
      loading, 
      login, 
      logout,
      updateUser
    }}>
      {children}
    </AuthContext.Provider>
  );
};