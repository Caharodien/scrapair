import React from 'react';
import { Navigate } from 'react-router-dom';
import { useUser } from '../context/UserContext';

/**
 * Protected Route - Checks if user is authenticated
 */
const ProtectedUserRoute = ({ children }) => {
  const { isAuthenticated, loading } = useUser();

  if (loading) {
    return null; // Or a loading spinner
  }

  if (!isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  return children;
};

export default ProtectedUserRoute;
