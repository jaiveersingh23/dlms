import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';

const ProtectedRoute = ({ allowedRoles }) => {
    // 1. Get token and user from local storage
    const token = localStorage.getItem('token');
    const userStr = localStorage.getItem('user');

    // 2. Check if authenticated
    if (!token || !userStr) {
        return <Navigate to="/auth" replace />;
    }

    try {
        const user = JSON.parse(userStr);

        // 3. Check role authorization
        if (allowedRoles && !allowedRoles.includes(user.role)) {
            // Redirect to their appropriate dashboard if they try to access a wrong one
            if (user.role === 'PATIENT') {
                return <Navigate to="/dashboard/patient" replace />;
            } else if (['LAB_TECH', 'ADMIN', 'DOCTOR'].includes(user.role)) {
                return <Navigate to="/dashboard/lab" replace />;
            } else {
                return <Navigate to="/" replace />;
            }
        }

        // 4. Authorized
        return <Outlet />;
    } catch (e) {
        // If JSON parse fails, clear storage and redirect to auth
        localStorage.clear();
        return <Navigate to="/auth" replace />;
    }
};

export default ProtectedRoute;
