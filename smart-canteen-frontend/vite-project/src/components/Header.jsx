import React from 'react';
import { LogOut, ArrowLeft, LogIn, UserPlus, UserCog } from 'lucide-react';

const Header = ({ isLoggedIn, userRole, onLogout, onBackToHome, siteName, showBackButton, onBack, currentView, onSwitchToSignUp, onSwitchToAdminLogin }) => {
    return (
        <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100 shadow-sm animate-slide-up">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-20">

                    {/* Left Section: Back Button or Spacer */}
                    <div className="flex items-center w-1/4">
                        {showBackButton && (
                            <button
                                onClick={onBack}
                                className="group flex items-center space-x-2 px-4 py-2 rounded-xl bg-gray-50 text-gray-600 hover:bg-gray-100 hover:text-gray-900 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-200"
                            >
                                <ArrowLeft className="w-5 h-5 transition-transform group-hover:-translate-x-1" />
                                <span className="hidden sm:inline font-medium">Back</span>
                            </button>
                        )}
                    </div>

                    {/* Center Section: Logo/Site Name */}
                    <div className="flex-grow flex flex-col items-center justify-center w-2/4">
                        <h1
                            className="text-2xl sm:text-3xl lg:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-green-600 via-emerald-600 to-teal-600 tracking-tighter uppercase cursor-pointer whitespace-nowrap hover:scale-105 transition-transform duration-300"
                            onClick={isLoggedIn ? onBackToHome : null}
                        >
                            {siteName}
                        </h1>
                        <div className="h-1 w-16 bg-gradient-to-r from-green-400 to-teal-400 rounded-full mt-1 opacity-80"></div>
                    </div>

                    {/* Right Section: Navigation/Auth */}
                    <div className="flex items-center justify-end w-1/4 space-x-3">
                        {isLoggedIn ? (
                            <div className="flex items-center space-x-4">
                                <div className="hidden md:flex items-center px-3 py-1 rounded-full bg-green-50 border border-green-100">
                                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse mr-2"></div>
                                    <span className="text-xs font-semibold text-green-700 uppercase tracking-wide">
                                        {userRole}
                                    </span>
                                </div>
                                <button
                                    onClick={onLogout}
                                    className="flex items-center space-x-2 px-4 py-2 rounded-xl bg-red-50 text-red-600 hover:bg-red-100 hover:text-red-700 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-200"
                                    title="Logout"
                                >
                                    <span className="hidden sm:inline font-medium">Logout</span>
                                    <LogOut className="w-5 h-5" />
                                </button>
                            </div>
                        ) : (
                            <div className="flex items-center space-x-2 sm:space-x-3">
                                <button
                                    onClick={() => window.location.hash = '#login'}
                                    className="hidden sm:flex items-center space-x-2 px-4 py-2 rounded-xl bg-green-600 text-white font-semibold shadow-lg shadow-green-200 hover:bg-green-700 hover:shadow-xl hover:-translate-y-0.5 transition-all duration-200"
                                >
                                    <LogIn className="w-4 h-4" />
                                    <span>Log In</span>
                                </button>
                                <button
                                    onClick={onSwitchToSignUp}
                                    className="hidden md:flex items-center space-x-2 px-4 py-2 rounded-xl border-2 border-green-600 text-green-600 font-semibold hover:bg-green-50 transition-all duration-200"
                                >
                                    <UserPlus className="w-4 h-4" />
                                    <span>Sign Up</span>
                                </button>
                                <button
                                    onClick={onSwitchToAdminLogin}
                                    className="p-2 rounded-xl text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-all duration-200"
                                    title="Admin Portal"
                                >
                                    <UserCog className="w-6 h-6" />
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;
