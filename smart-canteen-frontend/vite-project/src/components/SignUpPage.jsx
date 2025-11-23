import React, { useState } from 'react';
import { ChefHat, Mail, Lock, User, ArrowRight, Loader, AlertTriangle, ArrowLeft, CheckCircle } from 'lucide-react';
import axios from 'axios';

const SignUpPage = ({ onSwitchToLogin, apiBaseUrl, onLogin }) => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: ''
    });
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');
        setIsSubmitting(true);

        // Client-side validation
        if (formData.password !== formData.confirmPassword) {
            setError('Passwords do not match.');
            setIsSubmitting(false);
            return;
        }

        try {
            const response = await axios.post(`${apiBaseUrl}/api/auth/register`, {
                name: formData.name,
                email: formData.email,
                password: formData.password
            });

            setSuccess('Registration successful! Redirecting to login...');
            setFormData({
                name: '',
                email: '',
                password: '',
                confirmPassword: ''
            });
            // Auto-redirect to login after 2 seconds
            setTimeout(() => {
                if (onSwitchToLogin) {
                    onSwitchToLogin();
                }
            }, 2000);
        } catch (err) {
            setError(err.response?.data?.message || 'Registration failed. Please try again.');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="min-h-screen flex flex-col relative overflow-hidden">
            {/* Animated Background Elements - Food Theme */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-orange-400/25 to-amber-400/20 rounded-full blur-3xl animate-pulse"></div>
                <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-red-400/20 to-orange-400/25 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1.5s' }}></div>
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-r from-yellow-400/15 to-orange-400/15 rounded-full blur-3xl"></div>
                <div className="absolute top-32 right-16 text-5xl opacity-10 animate-bounce" style={{ animationDuration: '3.5s' }}>🍜</div>
                <div className="absolute bottom-32 left-16 text-6xl opacity-10 animate-bounce" style={{ animationDuration: '4.5s', animationDelay: '1s' }}>🍱</div>
            </div>

            <div className="flex-grow flex items-center justify-center px-4 py-16 relative z-10">
                <div className="w-full max-w-lg glass-effect rounded-3xl shadow-modern overflow-hidden border border-white/30 transform transition-all duration-500 hover:shadow-2xl">

                    {/* Header Section - Food Theme */}
                    <div className="bg-gradient-to-br from-orange-600 via-red-600 to-amber-600 p-12 text-center relative overflow-hidden">
                        <div className="absolute inset-0 food-pattern opacity-30"></div>
                        <div className="absolute inset-0 bg-gradient-to-br from-orange-500/20 to-red-500/20"></div>
                        <div className="relative z-10">
                            <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-white/25 backdrop-blur-md text-white mb-6 shadow-2xl border-2 border-white/40 animate-bounce-subtle food-glow">
                                <ChefHat className="w-12 h-12 transform -rotate-6" />
                            </div>
                            <h1 className="text-4xl font-black text-white tracking-tight mb-2 drop-shadow-lg">
                                Tiffin Time Sign Up
                            </h1>
                            <p className="text-orange-50 mt-3 text-base font-medium italic drop-shadow-md">
                                "The perfect meal is just a click away."
                            </p>
                            <div className="flex justify-center gap-2 mt-4">
                                <span className="text-2xl animate-bounce" style={{ animationDelay: '0s' }}>🍴</span>
                                <span className="text-2xl animate-bounce" style={{ animationDelay: '0.3s' }}>🥗</span>
                                <span className="text-2xl animate-bounce" style={{ animationDelay: '0.6s' }}>🍕</span>
                            </div>
                        </div>
                    </div>

                    {/* Form Section */}
                    <div className="p-10 sm:p-12 bg-white/50 backdrop-blur-sm">

                        {/* Error Alert - More prominent shadow and color */}
                        {error && (
                            <div className="mb-8 p-4 rounded-xl bg-gradient-to-r from-red-50 to-rose-50 border border-red-200/50 flex items-start text-red-800 text-sm font-medium shadow-sm animate-fade-in">
                                <AlertTriangle className="w-5 h-5 mr-3 flex-shrink-0 mt-0.5 text-red-500" />
                                <span className='leading-relaxed font-medium'>{error}</span>
                            </div>
                        )}

                        {/* Success Alert - Uses CheckCircle icon */}
                        {success && (
                            <div className="mb-8 p-4 rounded-xl bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200/50 flex items-start text-green-800 text-sm font-medium shadow-sm animate-fade-in">
                                <CheckCircle className="w-5 h-5 mr-3 flex-shrink-0 mt-0.5 text-green-500" />
                                <span className='leading-relaxed font-medium'>{success}</span>
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="space-y-6 sm:space-y-7">

                            {/* Input Field Helper Component (for cleaner structure) */}
                            {({ icon: Icon, label, id, ...props }) => (
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2" htmlFor={id}>
                                        {label}
                                    </label>
                                    <div className="relative">
                                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                            <Icon className="h-5 w-5 text-gray-400" />
                                        </div>
                                        <input
                                            id={id}
                                            {...props}
                                            className="block w-full pl-11 pr-4 py-3 border border-gray-300 rounded-xl text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-4 focus:ring-indigo-200/50 focus:border-indigo-600 transition duration-200 ease-in-out text-base disabled:bg-gray-50 disabled:cursor-not-allowed"
                                        />
                                    </div>
                                    {id === 'email' && (
                                        <p className="mt-1 text-xs text-gray-500/80 font-medium">Must end with @nmamit.in</p>
                                    )}
                                </div>
                            )}

                            {/* Name Input */}
                            {/* Replaced with a cleaner structure (not a real component, just for presentation) */}
                            <div className="space-y-1">
                                <label className="block text-sm font-medium text-gray-700" htmlFor="name">
                                    Full Name
                                </label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                        <User className="h-5 w-5 text-gray-400" />
                                    </div>
                                    <input
                                        id="name"
                                        name="name"
                                        type="text"
                                        value={formData.name}
                                        onChange={handleChange}
                                        className="block w-full pl-11 pr-4 py-2.5 border border-gray-200 rounded-lg text-gray-900 placeholder-gray-400 bg-white/80 focus:outline-none focus:ring-2 focus:ring-orange-500/50 focus:border-orange-500 transition duration-200 ease-in-out text-sm font-medium shadow-sm hover:shadow-md disabled:bg-gray-50 disabled:cursor-not-allowed"
                                        placeholder="Enter your full name"
                                        required
                                        disabled={isSubmitting}
                                    />
                                </div>
                            </div>

                            {/* Email Input */}
                            <div className="space-y-1">
                                <label className="block text-sm font-medium text-gray-700" htmlFor="email">
                                    College Email
                                </label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                        <Mail className="h-5 w-5 text-gray-400" />
                                    </div>
                                    <input
                                        id="email"
                                        name="email"
                                        type="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        className="block w-full pl-11 pr-4 py-2.5 border border-gray-200 rounded-lg text-gray-900 placeholder-gray-400 bg-white/80 focus:outline-none focus:ring-2 focus:ring-orange-500/50 focus:border-orange-500 transition duration-200 ease-in-out text-sm font-medium shadow-sm hover:shadow-md disabled:bg-gray-50 disabled:cursor-not-allowed"
                                        placeholder="user@nmamit.in"
                                        required
                                        disabled={isSubmitting}
                                    />
                                </div>
                                <p className="mt-1 text-xs text-gray-500/80 font-medium">Must end with @nmamit.in</p>
                            </div>

                            {/* Password Input */}
                            <div className="space-y-1">
                                <label className="block text-sm font-medium text-gray-700" htmlFor="password">
                                    Password
                                </label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                        <Lock className="h-5 w-5 text-gray-400" />
                                    </div>
                                    <input
                                        id="password"
                                        name="password"
                                        type="password"
                                        value={formData.password}
                                        onChange={handleChange}
                                        className="block w-full pl-11 pr-4 py-2.5 border border-gray-200 rounded-lg text-gray-900 placeholder-gray-400 bg-white/80 focus:outline-none focus:ring-2 focus:ring-orange-500/50 focus:border-orange-500 transition duration-200 ease-in-out text-sm font-medium shadow-sm hover:shadow-md disabled:bg-gray-50 disabled:cursor-not-allowed"
                                        placeholder="Min 8 chars, letters & numbers"
                                        required
                                        disabled={isSubmitting}
                                    />
                                </div>
                            </div>

                            {/* Confirm Password Input */}
                            <div className="space-y-1">
                                <label className="block text-sm font-medium text-gray-700" htmlFor="confirmPassword">
                                    Confirm Password
                                </label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                        <Lock className="h-5 w-5 text-gray-400" />
                                    </div>
                                    <input
                                        id="confirmPassword"
                                        name="confirmPassword"
                                        type="password"
                                        value={formData.confirmPassword}
                                        onChange={handleChange}
                                        className="block w-full pl-11 pr-4 py-2.5 border border-gray-200 rounded-lg text-gray-900 placeholder-gray-400 bg-white/80 focus:outline-none focus:ring-2 focus:ring-orange-500/50 focus:border-orange-500 transition duration-200 ease-in-out text-sm font-medium shadow-sm hover:shadow-md disabled:bg-gray-50 disabled:cursor-not-allowed"
                                        placeholder="Re-enter your password"
                                        required
                                        disabled={isSubmitting}
                                    />
                                </div>
                            </div>

                            {/* Submit Button - Enhanced with scale effect and shadow */}
                            <button
                                type="submit"
                                className={`w-full flex justify-center items-center py-2.5 px-4 border border-transparent rounded-lg shadow-md text-sm font-semibold text-white bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700 focus:outline-none focus:ring-2 focus:ring-orange-500/30 transition-all duration-300 transform hover:-translate-y-0.5 active:scale-[0.98] btn-modern food-glow ${isSubmitting ? 'opacity-70 cursor-not-allowed' : ''}`}
                                disabled={isSubmitting}
                            >
                                {isSubmitting ? (
                                    <>
                                        <Loader className="w-5 h-5 mr-3 animate-spin" />
                                        Creating Account...
                                    </>
                                ) : (
                                    <>
                                        Sign Up
                                        <ArrowRight className="w-5 h-5 ml-3" />
                                    </>
                                )}
                            </button>

                            {/* Switch to Login Button - More prominent */}
                            <div className="pt-4 text-center">
                                <button
                                    type="button"
                                    onClick={onSwitchToLogin}
                                    className="text-base text-orange-700 hover:text-orange-800 font-extrabold transition-colors flex items-center justify-center w-full group"
                                >
                                    <ArrowLeft className="w-5 h-5 mr-3 group-hover:-translate-x-1 transition-transform" />
                                        <span className='border-b-2 border-transparent group-hover:border-orange-700 transition-colors duration-200'>
                                        Already have an account? Log in
                                    </span>
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SignUpPage;