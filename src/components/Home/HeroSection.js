import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const HeroSection = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [scrollY, setScrollY] = useState(0);
    const navigate = useNavigate();

    useEffect(() => {
        const handleScroll = () => {
            const scrollPosition = window.scrollY;
            setScrollY(scrollPosition);
        };
    
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

  
    useEffect(() => {
        const preventOverScroll = () => {
            
            document.body.style.overflowX = 'hidden';
            document.body.style.scrollbarWidth = 'none'; 
            document.body.style.msOverflowStyle = 'none'; 
            
            document.documentElement.style.overflowX = 'hidden';
            document.documentElement.style.scrollbarWidth = 'none'; 
            document.documentElement.style.msOverflowStyle = 'none'; 
            
   
            const style = document.createElement('style');
            style.textContent = `
                body::-webkit-scrollbar,
                html::-webkit-scrollbar,
                *::-webkit-scrollbar {
                    display: none;
                }
                body, html {
                    -webkit-scrollbar-width: none;
                    scrollbar-width: none;
                }
            `;
            document.head.appendChild(style);
        };

        preventOverScroll();
        return () => {
            document.body.style.overflowX = 'auto';
            document.body.style.scrollbarWidth = 'auto';
            document.body.style.msOverflowStyle = 'auto';
            document.documentElement.style.overflowX = 'auto';
            document.documentElement.style.scrollbarWidth = 'auto';
            document.documentElement.style.msOverflowStyle = 'auto';
        };
    }, []);

    //seacrh 
    const handleSearch = (e) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            navigate(`/services?search=${encodeURIComponent(searchQuery.trim())}`);
        } else {
            navigate('/services');
        }
    };

    return (
        <div className="relative w-full" style={{ height: '100vh', overflow: 'hidden' }}>
            {/* Fixed Background */}
            <div className="fixed inset-0 bg-hero-bg bg-cover bg-center bg-no-repeat"></div>
            
            {/* Parallax Overlay */}
            <div 
                className="fixed inset-0 bg-gradient-to-br from-slate-900/80 via-purple-900/80 to-slate-900/80 transition-transform duration-75 ease-out"
                style={{
                    transform: `translateY(${scrollY * 0.3}px)`,
                }}
            >

            </div>
            {/* Scrollable Content Container - Single scroll container */}
            <div 
                className="relative z-10 w-full scrollbar-hide"
                style={{ 
                    height: '100vh', 
                    overflowY: 'auto', 
                    overflowX: 'hidden',
                    scrollbarWidth: 'none',
                    msOverflowStyle: 'none'
                }}
            >
                {/* Custom CSS to hide scrollbar */}
                <style jsx>{`
                    .scrollbar-hide::-webkit-scrollbar {
                        display: none;
                    }
                    .scrollbar-hide {
                        -ms-overflow-style: none;
                        scrollbar-width: none;
                    }
                `}</style>
                
                {/* Hero Section */}
                <div className="min-h-screen flex items-center justify-center">
                    <div className="text-center max-w-4xl mx-auto px-4 py-16">
                        <h1 
                            className="text-5xl md:text-7xl font-extrabold mb-6 text-white drop-shadow-2xl leading-tight transition-transform duration-75 ease-out"
                            style={{
                                transform: `translateY(${scrollY * -0.2}px)`,
                                opacity: Math.max(1 - scrollY / 800, 0.3),
                            }}
                        >
                            One Stop Solution For Your{' '}
                            <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                                Gaming Consoles
                            </span>
                        </h1>
                        <h2 
                            className="text-xl md:text-2xl font-medium mb-12 text-purple-200 leading-relaxed max-w-2xl mx-auto transition-transform duration-75 ease-out"
                            style={{
                                transform: `translateY(${scrollY * -0.15}px)`,
                                opacity: Math.max(1 - scrollY / 600, 0.4),
                            }}
                        >
                            Console repairing, modding and much more.<br />
                            Order any service, anytime.
                        </h2>
                        
                        {/* Search Section */}
                        <div 
                            className="max-w-2xl mx-auto mb-12 transition-transform duration-75 ease-out"
                            style={{
                                transform: `translateY(${scrollY * -0.1}px)`,
                                opacity: Math.max(1 - scrollY / 400, 0.5),
                            }}
                        >
                            <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-4 sm:gap-0">
                                <input
                                    type="search"
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="flex-1 p-4 rounded-xl sm:rounded-r-none bg-white/10 backdrop-blur-xl border border-white/20 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300"
                                    placeholder="Search for services..."
                                />
                                <button 
                                    type="submit"
                                    className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white px-8 py-4 rounded-xl sm:rounded-l-none font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
                                >
                                    Search
                                </button>
                            </form>
                        </div>

                        {/* Feature Cards */}
                        <div 
                            className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16 transition-transform duration-75 ease-out"
                            style={{
                                transform: `translateY(${scrollY * -0.05}px)`,
                                opacity: Math.max(1 - scrollY / 300, 0.6),
                            }}
                        >
                            <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6 hover:bg-white/15 transition-all duration-300 transform hover:scale-105">
                                <div className="text-4xl mb-4">🔧</div>
                                <h3 className="text-xl font-bold text-white mb-2">Expert Repairs</h3>
                                <p className="text-purple-200">Professional console and controller repair services</p>
                            </div>
                            <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6 hover:bg-white/15 transition-all duration-300 transform hover:scale-105">
                                <div className="text-4xl mb-4">⚡</div>
                                <h3 className="text-xl font-bold text-white mb-2">Custom Modding</h3>
                                <p className="text-purple-200">Unlock new features with safe firmware modifications</p>
                            </div>
                            <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6 hover:bg-white/15 transition-all duration-300 transform hover:scale-105">
                                <div className="text-4xl mb-4">🎮</div>
                                <h3 className="text-xl font-bold text-white mb-2">All Consoles</h3>
                                <p className="text-purple-200">PlayStation, Xbox, Nintendo Switch & retro systems</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Essential Information Section */}
                <div 
                    className="bg-slate-900/95 backdrop-blur-xl border-t border-white/10 py-16 transition-transform duration-75 ease-out"
                    style={{
                        transform: `translateY(${scrollY * 0.1}px)`,
                    }}
                >
                    <div className="max-w-6xl mx-auto px-4">
                        <h2 className="text-3xl font-bold text-white text-center mb-12">
                            Essential Information
                        </h2>
                        
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            {/* Contact Information */}
                            <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-8">
                                <div className="text-center mb-6">
                                    <div className="text-4xl mb-4">📞</div>
                                    <h3 className="text-xl font-bold text-white mb-4">Contact Us</h3>
                                </div>
                                <div className="space-y-4 text-purple-200">
                                    <div className="flex items-center justify-center">
                                        <svg className="w-5 h-5 mr-3 text-purple-400" fill="currentColor" viewBox="0 0 20 20">
                                            <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                                            <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                                        </svg>
                                        <span>support@gamesmith.com</span>
                                    </div>
                                    <div className="flex items-center justify-center">
                                        <svg className="w-5 h-5 mr-3 text-purple-400" fill="currentColor" viewBox="0 0 20 20">
                                            <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                                        </svg>
                                        <span>+880 1234-567890</span>
                                    </div>
                                    <div className="flex items-center justify-center">
                                        <svg className="w-5 h-5 mr-3 text-purple-400" fill="currentColor" viewBox="0 0 20 20">
                                            <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                                        </svg>
                                        <span>Dhaka, Bangladesh</span>
                                    </div>
                                </div>
                            </div>

                            {/* Business Hours */}
                            <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-8">
                                <div className="text-center mb-6">
                                    <div className="text-4xl mb-4">⏰</div>
                                    <h3 className="text-xl font-bold text-white mb-4">Business Hours</h3>
                                </div>
                                <div className="space-y-3 text-purple-200">
                                    <div className="flex justify-between">
                                        <span>Monday - Friday</span>
                                        <span className="text-white">9:00 AM - 8:00 PM</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span>Saturday</span>
                                        <span className="text-white">10:00 AM - 6:00 PM</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span>Sunday</span>
                                        <span className="text-white">12:00 PM - 5:00 PM</span>
                                    </div>
                                    <div className="border-t border-white/20 pt-3 mt-4">
                                        <p className="text-center text-sm">
                                            Emergency repairs available 24/7
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Quick Links */}
                            <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-8">
                                <div className="text-center mb-6">
                                    <div className="text-4xl mb-4">📋</div>
                                    <h3 className="text-xl font-bold text-white mb-4">Quick Links</h3>
                                </div>
                                <div className="space-y-3">
                                    <button 
                                        onClick={() => navigate('/terms')}
                                        className="w-full text-left px-4 py-2 text-purple-200 hover:text-white hover:bg-white/10 rounded-lg transition-all duration-200"
                                    >
                                        📋 Terms of Service
                                    </button>
                                    <button 
                                        onClick={() => navigate('/privacy')}
                                        className="w-full text-left px-4 py-2 text-purple-200 hover:text-white hover:bg-white/10 rounded-lg transition-all duration-200"
                                    >
                                        🔒 Privacy Policy
                                    </button>
                                    <button 
                                        onClick={() => navigate('/warranty')}
                                        className="w-full text-left px-4 py-2 text-purple-200 hover:text-white hover:bg-white/10 rounded-lg transition-all duration-200"
                                    >
                                        🛡️ Warranty Information
                                    </button>
                                    <button 
                                        onClick={() => navigate('/payment')}
                                        className="w-full text-left px-4 py-2 text-purple-200 hover:text-white hover:bg-white/10 rounded-lg transition-all duration-200"
                                    >
                                        💳 Payment Methods
                                    </button>
                                    <button 
                                        onClick={() => navigate('/support')}
                                        className="w-full text-left px-4 py-2 text-purple-200 hover:text-white hover:bg-white/10 rounded-lg transition-all duration-200"
                                    >
                                        📞 Support Center
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Social Media Links */}
                        <div className="mt-12 text-center">
                            <h3 className="text-xl font-bold text-white mb-6">Follow Us</h3>
                            <div className="flex justify-center space-x-6">
                
                                <a href="https://twitter.com/gamesmith" target="_blank" rel="noopener noreferrer" className="text-purple-200 hover:text-white transition-colors duration-200">
                                    <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
                                    </svg>
                                </a>
                                
                                <a href="https://facebook.com/gamesmith" target="_blank" rel="noopener noreferrer" className="text-purple-200 hover:text-white transition-colors duration-200">
                                    <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M22.46 6c-.77.35-1.6.58-2.46.69.88-.53 1.56-1.37 1.88-2.38-.83.5-1.75.85-2.72 1.05C18.37 4.5 17.26 4 16 4c-2.35 0-4.27 1.92-4.27 4.29 0 .34.04.67.11.98C8.28 9.09 5.11 7.38 3 4.79c-.37.63-.58 1.37-.58 2.15 0 1.49.75 2.81 1.91 3.56-.71 0-1.37-.2-1.95-.5v.03c0 2.08 1.48 3.82 3.44 4.21a4.22 4.22 0 0 1-1.93.07 4.28 4.28 0 0 0 4 2.98 8.521 8.521 0 0 1-5.33 1.84c-.34 0-.68-.02-1.02-.06C3.44 20.29 5.7 21 8.12 21 16 21 20.33 14.46 20.33 8.79c0-.19 0-.37-.01-.56.84-.6 1.56-1.36 2.14-2.23z"/>
                                    </svg>
                                </a>
                                
                                <a href="https://instagram.com/gamesmith" target="_blank" rel="noopener noreferrer" className="text-purple-200 hover:text-white transition-colors duration-200">
                                    <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                                    </svg>
                                </a>
                                <a href="https://linkedin.com/company/gamesmith" target="_blank" rel="noopener noreferrer" className="text-purple-200 hover:text-white transition-colors duration-200">
                                    <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                                    </svg>
                                </a>
                            </div>
                        </div>

                        {/* Footer Note */}
                        <div className="mt-12 pt-8 border-t border-white/20 text-center">
                            <p className="text-purple-200 text-sm">
                                © 2025 GameSmith. All rights reserved. | Licensed Gaming Console Repair Service
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default HeroSection;
