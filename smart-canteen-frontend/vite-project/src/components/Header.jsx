import React from 'react';
import { LogOut, ArrowLeft, LogIn, UserPlus, UserCog } from 'lucide-react';

const Header = ({ isLoggedIn, userRole, onLogout, onBackToHome, siteName, showBackButton, onBack, currentView, onSwitchToSignUp, onSwitchToAdminLogin }) => {
    return (
        <header className="sticky top-0 z-20 shadow-2xl animate-slide-up navbar navbar-expand-lg navbar-light bg-white">
            <div className="container-fluid max-w-7xl px-4 sm:px-6 lg:px-8 py-6 flex justify-between items-center relative">

                {/* Back Button (Top Left Corner) */}
                {showBackButton && (
                    <div className="absolute left-4 top-1/2 transform -translate-y-1/2">
                        <button
                            onClick={onBack}
                            className="bg-white/10 backdrop-blur-sm text-white px-4 py-2 rounded-xl font-semibold hover:bg-white/20 transition-all duration-300 shadow-lg hover:shadow-xl active:scale-95 border border-white/20 flex items-center space-x-2"
                        >
                            <ArrowLeft className="w-5 h-5" />
                            <span className="hidden sm:inline">Back</span>
                        </button>
                    </div>
                )}

                {/* Logo/Site Name (Center) - Enhanced with gradient text */}
                <div className="flex-grow text-center">
                    <h1
                        className="text-3xl sm:text-4xl lg:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-green-600 via-blue-600 to-purple-600 tracking-widest uppercase cursor-pointer whitespace-nowrap hover:scale-105 transition-all duration-300 drop-shadow-lg"
                        onClick={isLoggedIn ? onBackToHome : null}
                    >
                        {siteName}
                    </h1>
                    <div className="h-1 w-24 bg-gradient-to-r from-transparent via-green-400 to-transparent mx-auto mt-2 rounded-full opacity-70"></div>
                </div>

                {/* Navigation/Auth (Top Right Corner) - Modern design */}
                <div className="absolute right-4 top-1/2 transform -translate-y-1/2">
                    {isLoggedIn ? (
                        <div className="flex items-center space-x-4">
                            <div className="hidden sm:flex items-center space-x-2 text-white/90">
                                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                                <span className="text-sm font-medium capitalize tracking-wide">
                                    {userRole} Active
                                </span>
                            </div>
                            <button
                                onClick={onLogout}
                                className="bg-white/10 backdrop-blur-sm text-white px-4 py-2 rounded-xl font-semibold hover:bg-white/20 transition-all duration-300 shadow-lg hover:shadow-xl active:scale-95 border border-white/20"
                            >
                                <span className="hidden sm:inline">Logout</span>
                                <LogOut className="w-5 h-5 sm:hidden" />
                            </button>
                        </div>
                    ) : (
                        <div className="navbar-nav ms-auto flex items-center space-x-3">
                            <button
                                onClick={() => window.location.hash = '#login'}
                                className="btn btn-success px-4 py-2 rounded-xl font-semibold hover:bg-green-600 transition-all duration-300 shadow-lg hover:shadow-xl active:scale-95 flex items-center space-x-2"
                            >
                                <LogIn className="w-4 h-4" />
                                <span>LOG IN</span>
                            </button>
                            <button
                                onClick={onSwitchToSignUp}
                                className="btn btn-outline-success px-4 py-2 rounded-xl font-semibold hover:bg-green-50 transition-all duration-300 shadow-lg hover:shadow-xl active:scale-95 flex items-center space-x-2"
                            >
                                <UserPlus className="w-4 h-4" />
                                <span>SIGN UP</span>
                            </button>
                            <button
                                onClick={onSwitchToAdminLogin}
                                className="btn btn-outline-secondary px-4 py-2 rounded-xl font-semibold hover:bg-gray-50 transition-all duration-300 shadow-lg hover:shadow-xl active:scale-95 flex items-center space-x-2"
                            >
                                <UserCog className="w-4 h-4" />
                                <span>Admin Portal</span>
                            </button>
                        </div>
                    )}
                </div>
            </div>

            {/* Decorative bottom border */}
            <div className="h-px bg-gradient-to-r from-transparent via-white/30 to-transparent"></div>
        </header>
    );
};

export default Header;
