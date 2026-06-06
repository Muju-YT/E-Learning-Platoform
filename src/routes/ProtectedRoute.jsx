import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCourses } from '../context/CourseContext';

export const ProtectedRoute = ({ children, allowedRoles }) => {
  const { user, loading } = useAuth();
  const { triggerToast } = useCourses();
  const location = useLocation();

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center bg-slate-50 dark:bg-slate-950">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-brand-500 border-t-transparent"></div>
      </div>
    );
  }

  if (!user) {
    // Save current location to redirect back after login
    triggerToast("Please login to access this section.", "info");
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    triggerToast("Unauthorized access to this section.", "error");
    // Redirect to home or correct role dashboard
    let redirectPath = '/dashboard';
    if (user.role === 'admin') redirectPath = '/admin';
    else if (user.role === 'instructor') redirectPath = '/instructor';
    return <Navigate to={redirectPath} replace />;
  }

  return children;
};
export default ProtectedRoute;
