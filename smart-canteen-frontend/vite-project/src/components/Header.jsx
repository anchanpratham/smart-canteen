import React from 'react';
import { LogOut, ArrowLeft, LogIn, UserPlus, UserCog, UtensilsCrossed } from 'lucide-react';

const Header = ({ isLoggedIn, userRole, onLogout, onBackToHome, siteName, showBackButton, onBack, currentView, onSwitchToSignUp, onSwitchToAdminLogin, onSwitchToLogin }) => {
    return (
        <header className="sticky top-0 z-50 glass-effect border-b border-white/20 shadow-modern">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-20">

                    {/* Left Section: Back Button or Spacer */}
                    <div className="flex items-center w-1/4">
                        {showBackButton && (
                            <button
                                onClick={onBack}
                                className="group flex items-center space-x-2 px-3 py-2 rounded-lg bg-white/60 hover:bg-white/90 text-gray-700 hover:text-gray-900 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 shadow-sm hover:shadow-md text-sm"
                            >
                                <ArrowLeft className="w-5 h-5 transition-transform group-hover:-translate-x-1" />
                                <span className="hidden sm:inline font-semibold">Back</span>
                            </button>
                        )}
                    </div>

                    {/* Center Section: Logo/Site Name */}
                    <div className="flex-grow flex flex-col items-center justify-center w-2/4">
                        <div 
                            className="flex items-center space-x-2 cursor-pointer group"
                            onClick={isLoggedIn && onBackToHome ? onBackToHome : undefined}
                            style={{ cursor: isLoggedIn && onBackToHome ? 'pointer' : 'default' }}
                        >
                            <div className="relative">
                                <UtensilsCrossed className="w-6 h-6 sm:w-7 sm:h-7 text-orange-600 group-hover:rotate-12 transition-transform duration-500" />
                                <div className="absolute -top-1 -right-1 w-3 h-3 bg-orange-500 rounded-full animate-pulse"></div>
                            </div>
                            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black gradient-text-food tracking-tight cursor-pointer whitespace-nowrap group-hover:scale-105 transition-transform duration-300">
                                {siteName}
                            </h1>
                        </div>
                        <div className="h-1 w-20 bg-gradient-to-r from-orange-500 via-amber-500 to-yellow-500 rounded-full mt-1.5 opacity-80 group-hover:w-24 transition-all duration-300"></div>
                    </div>

                    {/* Right Section: Navigation/Auth */}
                    <div className="flex items-center justify-end w-1/4 space-x-3">
                        {isLoggedIn ? (
                            <div className="flex items-center space-x-3">
                                <div className="hidden md:flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-200/50 shadow-sm">
                                    <div className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-pulse mr-2.5 shadow-sm shadow-emerald-500/50"></div>
                                    <span className="text-xs font-bold text-emerald-700 uppercase tracking-wider">
                                        {userRole}
                                    </span>
                                </div>
                                <button
                                    onClick={onLogout}
                                    className="group flex items-center space-x-2 px-3 py-2 rounded-lg bg-gradient-to-r from-red-50 to-rose-50 text-red-600 hover:from-red-100 hover:to-rose-100 hover:text-red-700 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-300 shadow-sm hover:shadow-md text-sm"
                                    title="Logout"
                                >
                                    <span className="hidden sm:inline font-semibold">Logout</span>
                                    <LogOut className="w-4 h-4 group-hover:rotate-12 transition-transform" />
                                </button>
                            </div>
                        ) : (
                            <div className="flex items-center space-x-2 sm:space-x-3">
                                {currentView !== 'login' && onSwitchToLogin && (
                                    <button
                                        onClick={onSwitchToLogin}
                                        className="hidden sm:flex items-center space-x-2 px-4 py-2 rounded-lg bg-gradient-to-r from-orange-600 to-red-600 text-white font-semibold shadow-md shadow-orange-500/30 hover:from-orange-700 hover:to-red-700 hover:shadow-lg transition-all duration-300 btn-modern text-sm"
                                    >
                                        <LogIn className="w-4 h-4" />
                                        <span>Log In</span>
                                    </button>
                                )}
                                {currentView !== 'signup' && (
                                    <button
                                        onClick={onSwitchToSignUp}
                                        className="hidden md:flex items-center space-x-2 px-4 py-2 rounded-lg border-2 border-orange-600 text-orange-600 font-semibold hover:bg-orange-50 transition-all duration-300 shadow-sm hover:shadow-md text-sm"
                                    >
                                        <UserPlus className="w-4 h-4" />
                                        <span>Sign Up</span>
                                    </button>
                                )}
                                {currentView !== 'admin-login' && (
                                    <button
                                        onClick={onSwitchToAdminLogin}
                                        className="p-2 rounded-lg text-gray-500 hover:text-orange-600 hover:bg-orange-50/50 transition-all duration-300 shadow-sm hover:shadow-md"
                                        title="Admin Portal"
                                    >
                                        <UserCog className="w-5 h-5" />
                                    </button>
                                )}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;
