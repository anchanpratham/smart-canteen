import React, { useState } from 'react';
import { Mail, Lock, Loader, AlertTriangle, Utensils, ArrowRight } from 'lucide-react';
import axios from 'axios';
import Footer from './Footer';

const LoginPage = ({ onLogin, onSwitchToSignUp, apiBaseUrl, setView }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setIsSubmitting(true);

        try {
            const response = await axios.post(`${apiBaseUrl}/api/auth/login`, {
                email,
                password
            });

            // Login successful
            const userRole = response.data.user.role;
            onLogin(userRole);
        } catch (err) {
            // Check if the error object structure is available
            const errorMessage = err.response?.data?.message || 'Login failed. Please check your credentials and try again.';
            setError(errorMessage);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="min-h-screen flex flex-col relative overflow-hidden">
            {/* Animated Background Elements - Food Theme */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-orange-400/25 to-amber-400/20 rounded-full blur-3xl animate-pulse"></div>
                <div className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-tl from-red-400/20 to-orange-400/25 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-r from-yellow-400/15 to-orange-400/15 rounded-full blur-3xl"></div>
                {/* Food icons floating */}
                <div className="absolute top-20 left-10 text-6xl opacity-10 animate-bounce" style={{ animationDuration: '3s' }}>🍛</div>
                <div className="absolute bottom-20 right-20 text-5xl opacity-10 animate-bounce" style={{ animationDuration: '4s', animationDelay: '1s' }}>🍲</div>
                <div className="absolute top-1/3 right-10 text-4xl opacity-10 animate-bounce" style={{ animationDuration: '5s', animationDelay: '2s' }}>🥘</div>
            </div>

            {/* Main Content Area */}
            <div className="flex-grow flex items-center justify-center px-4 py-12 relative z-10">
                <div className="w-full max-w-md glass-effect rounded-3xl shadow-modern overflow-hidden border border-white/30">
                    {/* Header Section - Food Theme */}
                    <div className="relative bg-gradient-to-br from-orange-600 via-red-600 to-amber-600 p-10 text-center overflow-hidden">
                        <div className="absolute inset-0 food-pattern opacity-30"></div>
                        <div className="absolute inset-0 bg-gradient-to-br from-orange-500/20 to-red-500/20"></div>
                        <div className="relative z-10">
                            <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-white/25 backdrop-blur-md text-white mb-6 shadow-2xl border-2 border-white/40 animate-bounce-subtle food-glow">
                                <Utensils className="w-12 h-12" />
                            </div>
                            <h1 className="text-4xl font-black text-white tracking-tight mb-2 drop-shadow-lg">TIFFIN ON TIME</h1>
                            <p className="text-orange-50 mt-3 text-base font-medium italic drop-shadow-md">
                                "Skip the queue, not the meal."
                            </p>
                            <div className="flex justify-center gap-2 mt-4">
                                <span className="text-2xl animate-bounce" style={{ animationDelay: '0s' }}>🍽️</span>
                                <span className="text-2xl animate-bounce" style={{ animationDelay: '0.2s' }}>🍛</span>
                                <span className="text-2xl animate-bounce" style={{ animationDelay: '0.4s' }}>🥘</span>
                            </div>
                        </div>
                    </div>

                    {/* Form Section */}
                    <div className="p-10 bg-white/50 backdrop-blur-sm">
                        <div className="mb-8 text-center">
                            <h2 className="text-3xl font-black text-gray-900 mb-2">Welcome Back</h2>
                            <p className="text-sm text-gray-600 font-medium">Sign in to your account</p>
                        </div>

                        {error && (
                            <div className="mb-6 p-4 rounded-xl bg-gradient-to-r from-red-50 to-rose-50 border border-red-200/50 flex items-start text-red-700 text-sm shadow-sm animate-fade-in">
                                <AlertTriangle className="w-5 h-5 mr-3 flex-shrink-0 mt-0.5 text-red-500" />
                                <span className="font-medium">{error}</span>
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="group">
                                <label htmlFor="email" className="block text-sm font-bold text-gray-700 mb-2 ml-1">Email Address</label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                        <Mail className="h-5 w-5 text-gray-400 group-focus-within:text-indigo-600 transition-colors" />
                                    </div>
                                    <input
                                        id="email"
                                        type="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        className="block w-full pl-12 pr-4 py-2.5 border border-gray-200 rounded-lg text-gray-900 placeholder-gray-400 bg-white/80 focus:outline-none focus:ring-2 focus:ring-orange-500/50 focus:border-orange-500 transition-all text-sm font-medium shadow-sm hover:shadow-md"
                                        placeholder="admin@nmamit.in"
                                        required
                                        disabled={isSubmitting}
                                    />
                                </div>
                            </div>

                            <div className="group">
                                <div className="flex justify-between items-center mb-2">
                                    <label htmlFor="password" className="block text-sm font-bold text-gray-700">Password</label>
                                    <button 
                                        type="button"
                                        onClick={() => {
                                            // Forgot password functionality - can be implemented later
                                            alert('Forgot password feature coming soon!');
                                        }}
                                        className="text-xs font-semibold text-orange-600 hover:text-orange-700 hover:underline transition-colors"
                                    >
                                        Forgot Password?
                                    </button>
                                </div>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                        <Lock className="h-5 w-5 text-gray-400 group-focus-within:text-indigo-600 transition-colors" />
                                    </div>
                                    <input
                                        id="password"
                                        type="password"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        className="block w-full pl-12 pr-4 py-2.5 border border-gray-200 rounded-lg text-gray-900 placeholder-gray-400 bg-white/80 focus:outline-none focus:ring-2 focus:ring-orange-500/50 focus:border-orange-500 transition-all text-sm font-medium shadow-sm hover:shadow-md"
                                        placeholder="••••••••"
                                        required
                                        disabled={isSubmitting}
                                    />
                                </div>
                            </div>

                            <button
                                type="submit"
                                className={`w-full flex justify-center items-center py-2.5 px-4 border border-transparent rounded-lg shadow-md text-sm font-semibold text-white bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700 focus:outline-none focus:ring-2 focus:ring-orange-500/30 transition-all duration-300 transform hover:-translate-y-0.5 active:scale-[0.98] btn-modern food-glow ${isSubmitting ? 'opacity-70 cursor-not-allowed' : ''}`}
                                disabled={isSubmitting}
                            >
                                {isSubmitting ? (
                                    <>
                                        <Loader className="w-5 h-5 mr-3 animate-spin" />
                                        Logging In...
                                    </>
                                ) : (
                                    <>
                                        Log In
                                        <ArrowRight className="ml-3 w-5 h-5" />
                                    </>
                                )}
                            </button>
                        </form>

                        <div className="mt-8 text-center space-y-4">
                            <p className="text-sm text-gray-600 font-medium">
                                Don't have an account?{' '}
                                <button
                                    onClick={onSwitchToSignUp}
                                    className="font-bold text-orange-600 hover:text-orange-700 hover:underline transition-colors"
                                >
                                    Create an account
                                </button>
                            </p>
                            <p className="text-sm text-gray-600 font-medium">
                                Are you an admin?{' '}
                                <button
                                    onClick={e => { e.preventDefault(); setTimeout(() => onSwitchToAdminLogin(), 0); }}
                                    className="font-bold text-indigo-600 hover:text-indigo-700 hover:underline transition-colors"
                                >
                                    Login here
                                </button>
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            <Footer setView={setView} />
        </div>
    );
};

export default LoginPage;
