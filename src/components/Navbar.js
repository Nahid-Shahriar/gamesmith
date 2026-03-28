import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import useAuth from '../hooks/useAuth';

const Navbar = () => {

    const {user, loading} = useAuth();

    if (loading) {
        return <div className="bg-slate-900/95 py-4">Loading...</div>;
    }

    return (
        <div className="font-poppins">
            <nav className="bg-slate-900/95 backdrop-blur-xl border-b border-purple-500/20 shadow-2xl sticky top-0 z-50">
                <div className="container mx-auto flex items-center justify-between px-4 py-4">
                <Link
                to="/"
                className="font-extrabold text-3xl md:text-4xl bg-gradient-to-r from-purple-400 via-blue-400 to-purple-400 bg-clip-text text-transparent drop-shadow-lg tracking-widest hover:scale-105 transition-transform duration-300"
                >
                Gamesmith
                </Link>
                    <div className="flex gap-2 md:gap-4">
                        <NavLink
                            to="/Services"
                            className={({ isActive }) =>
                                `px-4 py-2 md:px-6 md:py-3 rounded-xl transition-all duration-300 font-semibold ${
                                    isActive
                                        ? "bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg transform scale-105"
                                        : "text-purple-200 hover:bg-white/10 hover:text-white backdrop-blur-sm border border-transparent hover:border-purple-400/30"
                                }`
                            }
                        >
                            Solutions 
                        </NavLink>
                        <NavLink
                            to="/Partners"
                            className={({ isActive }) =>
                                `px-4 py-2 md:px-6 md:py-3 rounded-xl transition-all duration-300 font-semibold ${
                                    isActive
                                        ? "bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg transform scale-105"
                                        : "text-purple-200 hover:bg-white/10 hover:text-white backdrop-blur-sm border border-transparent hover:border-purple-400/30"
                                }`
                            }
                        >
                            Partners
                        </NavLink>
                        {
                            user?.email ? (
                                <>
                                    {
                                        user.role === 'user' &&
                                        <NavLink to='/dashboard' 
                                        className={({ isActive }) =>
                                            `px-4 py-2 md:px-6 md:py-3 rounded-xl transition-all duration-300 font-semibold ${
                                                isActive
                                                    ? "bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg transform scale-105"
                                                    : "text-purple-200 hover:bg-white/10 hover:text-white backdrop-blur-sm border border-transparent hover:border-purple-400/30"
                                            }`
                                        }
                                        >
                                            Dashboard
                                        </NavLink>
                                    }

                                    {
                                        user.role === 'admin' && 
                                        <NavLink to='/admin' 
                                        className={({ isActive }) =>
                                            `px-4 py-2 md:px-6 md:py-3 rounded-xl transition-all duration-300 font-semibold ${
                                                isActive
                                                    ? "bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg transform scale-105"
                                                    : "text-purple-200 hover:bg-white/10 hover:text-white backdrop-blur-sm border border-transparent hover:border-purple-400/30"
                                            }`
                                        }
                                        >
                                            Admin 
                                        </NavLink>
                                    }

                                    {
                                        user.role === 'partner' &&
                                        <NavLink to='/partner' 
                                        className={({ isActive }) =>
                                            `px-4 py-2 md:px-6 md:py-3 rounded-xl transition-all duration-300 font-semibold ${
                                                isActive
                                                    ? "bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg transform scale-105"
                                                    : "text-purple-200 hover:bg-white/10 hover:text-white backdrop-blur-sm border border-transparent hover:border-purple-400/30"
                                            }`
                                        }
                                        >
                                            Dashboard
                                        </NavLink>

                                    }
                                </>
                            ) : 
                            (
                            <NavLink to='/login' 
                                className={({ isActive }) =>
                                    `px-4 py-2 md:px-6 md:py-3 rounded-xl transition-all duration-300 font-semibold ${
                                        isActive
                                            ? "bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg transform scale-105"
                                            : "text-purple-200 hover:bg-white/10 hover:text-white backdrop-blur-sm border border-transparent hover:border-purple-400/30"
                                    }`
                                }
                                >
                                Login
                            </NavLink>
                            )
                        }
                    </div>
                </div>
            </nav>
        </div>
    );
};
export default Navbar;
