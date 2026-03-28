import React, { useEffect } from 'react';
import Navbar from "../../components/Navbar";
import useAuth from "../../hooks/useAuth";
import { useNavigate } from 'react-router-dom';
import ViewAllPartnerPayments from '../../components/Partners/ViewAllPartnerPayments';
import ViewAllPartnerAppointments from '../../components/Partners/ViewAllPartnerAppointments';

const PartnerDashboard = () => {
    const { user, logOut, loading } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        if (!loading && user && user.role) {
            const currentPath = window.location.pathname;
            
            if (user.role === 'admin' && currentPath !== '/admin') {
                navigate('/admin');
            } else if (user.role === 'user' && currentPath !== '/dashboard') {
                navigate('/dashboard');
            }
        }
    }, [user, navigate, loading]);

    if (loading) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center">
                <div className="text-white text-xl">Loading...</div>
            </div>
        );
    }

    if (!loading && !user) {
        navigate('/login');
        return null;
    }
    
    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
            <Navbar />
            <div className="container mx-auto p-6">
                {/* Header with Profile and Logout */}
                <div className="bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl rounded-2xl p-8 mb-8">
                    <div className="flex flex-col md:flex-row justify-between items-center">
                        {/* Welcome Section */}
                        <div className="text-center md:text-left mb-6 md:mb-0">
                            <h1 className="text-4xl md:text-5xl font-extrabold mb-4 bg-gradient-to-r from-purple-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
                                Dashboard
                            </h1>
                            <div className="space-y-2">
                                <p className="text-xl text-purple-200">
                                    Welcome back, <span className="font-bold text-white">{user.name}</span>!
                                </p>
                                <p className="text-lg text-purple-300">
                                    Email: <span className="font-semibold text-purple-100">{user.email}</span>
                                </p>
                                <div className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-500/20 text-blue-200 border border-blue-500/30">
                                    <span className="w-2 h-2 bg-blue-400 rounded-full mr-2"></span>
                                    {user.role.charAt(0).toUpperCase() + user.role.slice(1)} Account
                                </div>
                            </div>
                        </div>

                        {/* Profile Avatar and Logout */}
                        <div className="flex flex-col items-center space-y-4">
                            {/* User Avatar */}
                            <div className="w-20 h-20 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center text-white text-2xl font-bold shadow-lg">
                                {user.name?.charAt(0).toUpperCase()}
                            </div>
                            
                            {/* Logout Button */}
                            <button 
                                onClick={logOut} 
                                className="group bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white px-6 py-3 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center space-x-2"
                            >
                                <svg 
                                    xmlns="http://www.w3.org/2000/svg" 
                                    className="h-5 w-5 group-hover:rotate-12 transition-transform duration-300" 
                                    fill="none" 
                                    viewBox="0 0 24 24" 
                                    stroke="currentColor"
                                >
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                                </svg>
                                <span>Log Out</span>
                            </button>
                        </div>
                    </div>
                </div>

                {/* Payments Received */}
                <div className="bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl rounded-2xl p-8 mb-8">
                    <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
                        <span className="text-3xl mr-3">💰</span>
                        Payments Received
                    </h2>
                    <ViewAllPartnerPayments />
                </div>

                {/* Appointments Scheduled */}
                <div className="bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl rounded-2xl p-8 mb-8">
                    <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
                        <span className="text-3xl mr-3">📅</span>
                        Appointments Scheduled
                    </h2>
                    <ViewAllPartnerAppointments />
                </div>
            </div>
        </div>
    );
};

export default PartnerDashboard;