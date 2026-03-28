import React from 'react';
import useAuth from '../hooks/useAuth';
import {Outlet, Navigate, useLocation} from 'react-router-dom';

const PrivateOutlet = () => {
    const {user, loading} = useAuth();
    const location = useLocation();

    // Show loading while checking authentication
    if (loading) {
        return <div>Loading...</div>;
    }

    // check if user exists and has email after loading
    return (user && user.email) ? <Outlet/> : <Navigate to="/login" state={{from : location}} replace/>;
};

export default PrivateOutlet;