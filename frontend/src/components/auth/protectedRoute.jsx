import React, { useContext } from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { AuthContext } from '../../context/authContext';

const ProtectedRoute = ({ requireCompleteProfile = true }) => {
  const { currentUser, loading, isNewUser } = useContext(AuthContext);
  
  // Show loading state while checking authentication
  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }
  
  // If user is not logged in, redirect to login page
  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }
  
  // If route requires completed profile and user hasn't completed it yet,
  // redirect to profile completion page
  if (requireCompleteProfile && isNewUser) {
    return <Navigate to="/profile/complete" replace />;
  }
  
  // If all conditions pass, render the child routes
  return <Outlet />;
};

export default ProtectedRoute;