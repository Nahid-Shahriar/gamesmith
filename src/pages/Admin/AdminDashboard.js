import React from 'react';
import Navbar from "../../components/Navbar";
import useAuth from "../../hooks/useAuth";
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import CreateUser from '../../components/Admin/UserModule/CreateUser';
import ViewUsers from '../../components/Admin/UserModule/ViewUsers';
import CreateCategory from '../../components/Admin/CategoryModule/CreateCategory';
import ViewCategory from '../../components/Admin/CategoryModule/ViewCategory';
import CreateSlot from '../../components/Admin/SlotModule/CreateSlot';
import ViewSlots from '../../components/Admin/SlotModule/ViewSlots';
import CreateService from '../../components/Admin/ServiceModule/CreateService';
import ViewServices from '../../components/Admin/ServiceModule/ViewServices';
import CreatePartner from '../../components/Admin/PartnerModule/CreatePartner';
import ViewPartners from '../../components/Admin/PartnerModule/ViewPartners';
import ViewAllPayments from '../../components/Admin/PaymentsModule/ViewAllPayments';
import ViewAllAppointments from '../../components/Admin/AppointmentModule/ViewAllAppointment';

const AdminDashboard = () => {
    const { user, logOut, loading } = useAuth();
    const navigate = useNavigate();
    useEffect(() => {
        // Only redirect after loading completes and user exists
        if (!loading && user && user.role) {
            const currentPath = window.location.pathname;
            
            if (user.role === 'admin' && currentPath !== '/admin') {
                navigate('/admin');
            } else if (user.role === 'partner' && currentPath !== '/partner') {
                navigate('/partner');
            }
        }
    }, [user, navigate, loading]);

    // Show loading while fetching user data
    if (loading) {
        return <div>Loading...</div>;
    }

    // After loading, if no user, redirect to login
    if (!loading && !user) {
        navigate('/login');
        return null;
    }
    
    return (
        <div className="min-h-screen bg-gray-100">
            <Navbar />
            <div className="container mx-auto p-6">
                <div className="bg-white shadow-md rounded-lg p-6">
                    <h1 className="text-3xl font-bold text-gray-800 mb-6 text-center">Dashboard</h1>
                    <div className="text-center mb-6">
                        <p className="text-lg text-gray-600">Welcome, <span className="font-semibold text-gray-800">{user.name}</span>!</p>
                        <p className="text-lg text-gray-600">Your email: <span className="font-semibold text-gray-800">{user.email}</span></p>
                    </div>
                    <div className="flex justify-center">
                        <button 
                            onClick={logOut} 
                            className="bg-red-500 text-white px-6 py-3 rounded-lg font-medium hover:bg-red-600 transition duration-200"
                        >
                            Log Out
                        </button>
                    </div>

                    <div className="grid lg:grid-cols-1 grid-cols-1 gap-6 my-10">

                        <div className="min-w-full shadow rounded border border-gray-200 overflow-hidden">
                            <h2 className="flex items-center justify-center bg-purple-800 font-bold text-white p-3">All Bookings</h2>
                            <ViewAllPayments />
                        </div>

                        <div className="min-w-full shadow rounded border border-gray-200 overflow-hidden">
                            <h2 className="flex items-center justify-center bg-purple-800 font-bold text-white p-3">All Appointments</h2>
                            <ViewAllAppointments />
                        </div>
                        
                        <div className="min-w-full shadow rounded border border-gray-200 overflow-hidden">
                            <h2 className="flex items-center justify-center bg-purple-800 font-bold text-white p-3">User Creation and View</h2>
                            <CreateUser />
                            <ViewUsers />
                        </div>

                        <div className="min-w-full shadow rounded border border-gray-200 overflow-hidden">
                            <h2 className="flex items-center justify-center bg-purple-800 font-bold text-white p-3">Category Creation and View</h2>
                            <CreateCategory />
                            <ViewCategory />
                        </div>

                        <div className="min-w-full shadow rounded border border-gray-200 overflow-hidden">
                            <h2 className="flex items-center justify-center bg-purple-800 font-bold text-white p-3">Slot Creation and View</h2>
                            <CreateSlot />
                            <ViewSlots />
                        </div>

                        <div className="min-w-full shadow rounded border border-gray-200 overflow-hidden">
                            <h2 className="flex items-center justify-center bg-purple-800 font-bold text-white p-3">Solution Creation and View</h2>
                            <CreateService />
                            <ViewServices />
                        </div>

                        <div className="min-w-full shadow rounded border border-gray-200 overflow-hidden">
                            <h2 className="flex items-center justify-center bg-purple-800 font-bold text-white p-3">Partner Creattion and View</h2>
                            <CreatePartner />
                            <ViewPartners />
                        </div>

                    </div>

                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;