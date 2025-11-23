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
        <div className="min-h-screen flex flex-col bg-gray-100 font-inter">

            {/* Main Content Area */}
            <div className="flex-grow flex items-center justify-center px-4 py-12">
                <div className="w-full max-w-md bg-white rounded-3xl shadow-lg border border-gray-200 overflow-hidden">

                    {/* Header Section */}
                    <div className="bg-gradient-to-r from-green-600 to-emerald-600 p-10 text-center">
                        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-white/25 backdrop-blur-sm text-white mb-5 shadow-md">
                            <Utensils className="w-10 h-10" />
                        </div>
                        <h1 className="text-4xl font-extrabold text-white tracking-wide">TIFFIN ON TIME</h1>
                        <p className="text-green-100 mt-3 text-base font-semibold italic">
                            "Skip the queue, not the meal."
                        </p>
                    </div>

                    {/* Form Section */}
                    <div className="p-10">
                        <div className="mb-8 text-center">
                            <h2 className="text-2xl font-bold text-gray-900">Welcome Back</h2>
                            <p className="text-sm text-gray-500 mt-1">Sign in to your account</p>
                        </div>

                        {error && (
                            <div className="mb-6 p-4 rounded-lg bg-red-50 border border-red-200 flex items-start text-red-700 text-sm shadow-sm">
                                <AlertTriangle className="w-5 h-5 mr-3 flex-shrink-0 mt-0.5" />
                                <span>{error}</span>
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div>
                                <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">Email Address</label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <Mail className="h-6 w-6 text-gray-400" />
                                    </div>
                                    <input
                                        id="email"
                                        type="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        className="block w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-3 focus:ring-green-500 focus:border-transparent transition-all text-sm"
                                        placeholder="admin@nmamit.in"
                                        required
                                        disabled={isSubmitting}
                                    />
                                </div>
                            </div>

                            <div>
                                <div className="flex justify-between items-center mb-2">
                                    <label htmlFor="password" className="block text-sm font-semibold text-gray-700">Password</label>
                                    <a href="#" className="text-xs font-medium text-green-600 hover:text-green-700 hover:underline">Forgot Password?</a>
                                </div>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <Lock className="h-6 w-6 text-gray-400" />
                                    </div>
                                    <input
                                        id="password"
                                        type="password"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        className="block w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-3 focus:ring-green-500 focus:border-transparent transition-all text-sm"
                                        placeholder="••••••••"
                                        required
                                        disabled={isSubmitting}
                                    />
                                </div>
                            </div>

                            <button
                                type="submit"
                                className={`w-full flex justify-center items-center py-3 px-6 border border-transparent rounded-xl shadow-lg text-sm font-extrabold text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-4 focus:ring-green-500 focus:ring-opacity-50 transition-all ${isSubmitting ? 'opacity-70 cursor-not-allowed' : ''}`}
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

                        <div className="mt-8 text-center">
                            <p className="text-sm text-gray-600">
                                Don't have an account?{' '}
                                <button
                                    onClick={onSwitchToSignUp}
                                    className="font-extrabold text-green-600 hover:text-green-700 hover:underline transition-colors"
                                >
                                    Create an account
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
