import React, { useState } from 'react';
import { ChefHat, Mail, Lock, User, ArrowRight, Loader, AlertTriangle, ArrowLeft, CheckCircle } from 'lucide-react';
import axios from 'axios';

const SignUpPage = ({ onSwitchToLogin, apiBaseUrl }) => {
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

            setSuccess('Registration successful! You can now log in.');
            setFormData({
                name: '',
                email: '',
                password: '',
                confirmPassword: ''
            });
        } catch (err) {
            setError(err.response?.data?.message || 'Registration failed. Please try again.');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        // Added subtle background pattern and slightly darker base color
        <div className="min-h-screen flex flex-col bg-gray-50 font-sans relative overflow-hidden">
            <div className="absolute inset-0 bg-repeat opacity-[0.03]" style={{ backgroundImage: "url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNDQUNGRiI+PHBhdGggZD0iTTMwIDEwSDB2MzBoNDBWMHYtMTBaIi8+PC9nPjwvZz48L3N2Zz4=')" }}></div>

            <div className="flex-grow flex items-center justify-center px-4 py-16 relative z-10">
                <div className="w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-gray-100/50 overflow-hidden transform transition duration-500 hover:shadow-3xl">

                    {/* Header Section - Enhanced Gradient and Shadow */}
                    <div className="bg-gradient-to-br from-indigo-700 to-purple-600 p-12 text-center relative overflow-hidden">
                        {/* Abstract shape for flair */}
                        <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/20 rounded-full transform translate-x-1/2 -translate-y-1/2"></div>
                        <div className="relative z-10">
                            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-white/30 backdrop-blur-sm text-white mb-5 shadow-xl border border-white/50">
                                <ChefHat className="w-10 h-10 transform -rotate-6" />
                            </div>
                            <h1 className="text-4xl font-extrabold text-white tracking-tight">
                                Tiffin Time Sign Up
                            </h1>
                            <p className="text-indigo-200 mt-3 text-base font-medium italic">
                                "The perfect meal is just a click away."
                            </p>
                        </div>
                    </div>

                    {/* Form Section */}
                    <div className="p-10 sm:p-12">

                        {/* Error Alert - More prominent shadow and color */}
                        {error && (
                            <div className="mb-8 p-4 rounded-xl bg-red-50 border border-red-300 flex items-start text-red-800 text-sm font-medium shadow-md transition duration-300 ease-in-out">
                                <AlertTriangle className="w-5 h-5 mr-3 flex-shrink-0 mt-0.5 text-red-500" />
                                <span className='leading-relaxed'>{error}</span>
                            </div>
                        )}

                        {/* Success Alert - Uses CheckCircle icon */}
                        {success && (
                            <div className="mb-8 p-4 rounded-xl bg-green-50 border border-green-300 flex items-start text-green-800 text-sm font-medium shadow-md transition duration-300 ease-in-out">
                                <CheckCircle className="w-5 h-5 mr-3 flex-shrink-0 mt-0.5 text-green-500" />
                                <span className='leading-relaxed'>{success}</span>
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
                                        className="block w-full pl-11 pr-4 py-3 border border-gray-300 rounded-xl text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-4 focus:ring-indigo-200/50 focus:border-indigo-600 transition duration-200 ease-in-out text-base disabled:bg-gray-50 disabled:cursor-not-allowed"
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
                                        className="block w-full pl-11 pr-4 py-3 border border-gray-300 rounded-xl text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-4 focus:ring-indigo-200/50 focus:border-indigo-600 transition duration-200 ease-in-out text-base disabled:bg-gray-50 disabled:cursor-not-allowed"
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
                                        className="block w-full pl-11 pr-4 py-3 border border-gray-300 rounded-xl text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-4 focus:ring-indigo-200/50 focus:border-indigo-600 transition duration-200 ease-in-out text-base disabled:bg-gray-50 disabled:cursor-not-allowed"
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
                                        className="block w-full pl-11 pr-4 py-3 border border-gray-300 rounded-xl text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-4 focus:ring-indigo-200/50 focus:border-indigo-600 transition duration-200 ease-in-out text-base disabled:bg-gray-50 disabled:cursor-not-allowed"
                                        placeholder="Re-enter your password"
                                        required
                                        disabled={isSubmitting}
                                    />
                                </div>
                            </div>

                            {/* Submit Button - Enhanced with scale effect and shadow */}
                            <button
                                type="submit"
                                className={`w-full flex justify-center items-center py-3.5 px-6 border border-transparent rounded-xl shadow-lg text-lg font-bold text-white transition-all transform hover:scale-[1.01] focus:outline-none focus:ring-4 focus:ring-indigo-500 focus:ring-opacity-70 ${isSubmitting ? 'bg-indigo-500 cursor-not-allowed' : 'bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 shadow-indigo-500/50'}`}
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
                                    className="text-base text-indigo-700 hover:text-indigo-800 font-extrabold transition-colors flex items-center justify-center w-full group"
                                >
                                    <ArrowLeft className="w-5 h-5 mr-3 group-hover:-translate-x-1 transition-transform" />
                                    <span className='border-b-2 border-transparent group-hover:border-indigo-700 transition-colors duration-200'>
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