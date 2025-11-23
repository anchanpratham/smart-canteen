import React, { useState } from 'react';
import { ChefHat, Mail, Lock, ArrowRight, Loader, AlertTriangle, ArrowLeft, UserPlus, X } from 'lucide-react';
import axios from 'axios';

const AdminLoginPage = ({ onAdminLogin, onBackToLogin, apiBaseUrl }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    // Registration state
    const [showRegisterModal, setShowRegisterModal] = useState(false);
    const [registerName, setRegisterName] = useState('');
    const [registerEmail, setRegisterEmail] = useState('');
    const [registerPassword, setRegisterPassword] = useState('');
    const [registerError, setRegisterError] = useState('');
    const [isRegistering, setIsRegistering] = useState(false);
    const [registrationSuccess, setRegistrationSuccess] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setIsSubmitting(true);

        try {
            const response = await axios.post(`${apiBaseUrl}/api/auth/login`, {
                email,
                password
            });

            // Check if user is admin
            if (response.data.user.role !== 'admin') {
                setError('Access denied. Admin privileges required.');
                return;
            }

            // Admin login successful
            onAdminLogin();
        } catch (err) {
            setError(err.response?.data?.message || 'Admin login failed. Please check credentials.');
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleRegister = async (e) => {
        e.preventDefault();
        setRegisterError('');
        setIsRegistering(true);
        setRegistrationSuccess(false);

        // Client-side password validation
        const passwordHasLetter = /[a-zA-Z]/.test(registerPassword);
        const passwordHasDigit = /\d/.test(registerPassword);
        const passwordMinLength = registerPassword.length >= 8;

        if (!passwordHasLetter || !passwordHasDigit || !passwordMinLength) {
            setRegisterError("Password must be at least 8 characters and contain both letters and numbers.");
            setIsRegistering(false);
            return;
        }

        try {
            await axios.post(`${apiBaseUrl}/api/auth/register`, {
                name: registerName,
                email: registerEmail,
                password: registerPassword,
                role: 'admin'
            });

            // Registration successful
            setRegistrationSuccess(true);
            setRegisterName('');
            setRegisterEmail('');
            setRegisterPassword('');
            // Close modal after 2 seconds
            setTimeout(() => {
                setShowRegisterModal(false);
                setRegistrationSuccess(false);
            }, 2000);

        } catch (err) {
            setRegisterError(err.response?.data?.message || 'Admin registration failed. Please try again.');
        } finally {
            setIsRegistering(false);
        }
    };

    const isPasswordValid = (p) => {
        return {
            minLength: p.length >= 8,
            hasLetter: /[a-zA-Z]/.test(p),
            hasDigit: /\d/.test(p),
            isValid: p.length === 0 || (p.length >= 8 && /[a-zA-Z]/.test(p) && /\d/.test(p))
        };
    };

    const handleModalClose = () => {
        setShowRegisterModal(false);
        setRegisterError('');
        setRegistrationSuccess(false);
    };

    return (
        <div className="min-h-screen flex flex-col bg-gray-50 relative overflow-hidden">

            {/* Decorative Background Elements */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute -top-[10%] -left-[10%] w-[50%] h-[50%] rounded-full bg-gradient-to-br from-orange-200/30 to-amber-200/30 blur-3xl"></div>
                <div className="absolute top-[20%] -right-[10%] w-[40%] h-[40%] rounded-full bg-gradient-to-tr from-red-200/20 to-orange-200/20 blur-3xl"></div>
            </div>

            {/* Header */}
            <header className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-20 border-b border-white/50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
                        <div className="flex items-center text-orange-900 font-black text-xl tracking-tight">
                        <ChefHat className="w-6 h-6 mr-2 text-orange-600" />
                        TIFFIN ON TIME <span className="ml-2 px-2 py-0.5 bg-orange-100 text-orange-700 text-xs rounded-full font-bold uppercase tracking-wider">Admin</span>
                    </div>
                </div>
            </header>

            {/* Admin Login Card */}
            <div className="flex-grow flex items-center justify-center px-4 py-12 relative z-10">
                <div className="w-full max-w-md bg-white/90 backdrop-blur-xl rounded-3xl shadow-elegant border border-white/50 overflow-hidden relative transform transition-all hover:shadow-2xl duration-500">

                    {/* Back to Login Button */}
                    <button
                        onClick={onBackToLogin}
                                    className="absolute top-6 left-6 flex items-center text-sm font-medium text-gray-500 hover:text-orange-600 transition-colors group"
                    >
                        <ArrowLeft className="w-4 h-4 mr-1 group-hover:-translate-x-1 transition-transform" />
                        User Portal
                    </button>

                    <div className="p-8 md:p-10 mt-8">

                        {/* Header Section */}
                        <div className="text-center mb-8 animate-fade-in">
                            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-orange-500 to-red-600 text-white mb-6 shadow-lg animate-bounce-subtle">
                                <Lock className="w-10 h-10" />
                            </div>
                            <h2 className="text-3xl font-black text-gray-900 mb-2 tracking-tight">Admin Access</h2>
                            <p className="text-gray-500 font-light">"Manage orders & fulfillment"</p>
                        </div>

                        {/* Form Section */}
                        <form onSubmit={handleSubmit} className="space-y-6">

                            {/* Error Message */}
                            {error && (
                                <div className="p-4 rounded-xl bg-red-50 border border-red-100 flex items-start text-red-700 animate-fade-in shadow-sm">
                                    <AlertTriangle className="w-5 h-5 mr-3 flex-shrink-0 mt-0.5" />
                                    <span className="text-sm font-medium">{error}</span>
                                </div>
                            )}

                            {/* Email Input */}
                            <div className="group">
                                <label className="block text-sm font-bold text-gray-700 mb-2 ml-1">Admin Email</label>
                                <div className="relative transition-all duration-300 transform group-focus-within:scale-[1.02]">
                                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                        <Mail className="h-5 w-5 text-gray-400 group-focus-within:text-orange-500 transition-colors" />
                                    </div>
                                    <input
                                        type="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        className="block w-full pl-11 pr-4 py-3.5 border border-gray-200 rounded-xl leading-5 bg-gray-50/50 placeholder-gray-400 focus:outline-none focus:bg-white focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all duration-200 font-medium"
                                        placeholder="admin@nmamit.in"
                                        required
                                        disabled={isSubmitting}
                                    />
                                </div>
                            </div>

                            {/* Password Input */}
                            <div className="group">
                                <label className="block text-sm font-bold text-gray-700 mb-2 ml-1">Password</label>
                                <div className="relative transition-all duration-300 transform group-focus-within:scale-[1.02]">
                                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                        <Lock className="h-5 w-5 text-gray-400 group-focus-within:text-indigo-500 transition-colors" />
                                    </div>
                                    <input
                                        type="password"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        className="block w-full pl-11 pr-4 py-3.5 border border-gray-200 rounded-xl leading-5 bg-gray-50/50 placeholder-gray-400 focus:outline-none focus:bg-white focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all duration-200 font-medium"
                                        placeholder="••••••••"
                                        required
                                        disabled={isSubmitting}
                                    />
                                </div>
                            </div>

                            {/* Submit Button */}
                            <button
                                type="submit"
                                className={`w-full flex justify-center items-center py-2.5 px-4 border border-transparent rounded-lg shadow-md text-sm font-semibold text-white bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700 focus:outline-none focus:ring-2 focus:ring-orange-500/30 transition-all duration-300 transform hover:-translate-y-0.5 active:scale-[0.98] btn-modern ${isSubmitting ? 'opacity-75 cursor-not-allowed' : ''}`}
                                disabled={isSubmitting}
                            >
                                {isSubmitting ? (
                                    <>
                                        <Loader className="w-5 h-5 mr-2 animate-spin" />
                                        Authenticating...
                                    </>
                                ) : (
                                    <>
                                        Admin Login
                                        <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                                    </>
                                )}
                            </button>
                        </form>

                        {/* Admin Register Option */}
                        <div className="text-center mt-8 pt-6 border-t border-gray-100">
                            <p className="text-gray-500 text-sm mb-3">Need to add a new administrator?</p>
                            <button
                                type="button"
                                onClick={() => setShowRegisterModal(true)}
                                className="text-orange-600 hover:text-orange-800 font-bold text-sm flex items-center justify-center mx-auto transition-colors hover:underline"
                            >
                                <UserPlus className="w-4 h-4 mr-2" />
                                Register New Admin
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Custom Modal Overlay */}
            {showRegisterModal && (
                <div className="fixed inset-0 z-50 overflow-y-auto" aria-labelledby="modal-title" role="dialog" aria-modal="true">
                    <div className="flex items-center justify-center min-h-screen px-4 text-center sm:block sm:p-0">
                        {/* Background overlay */}
                        {/* <div className="fixed inset-0 bg-gray-900/60 backdrop-blur-sm transition-opacity" aria-hidden="true" onClick={handleModalClose}></div> */}

                        {/* Modal panel */}
                        <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>
                        <div className="inline-block align-middle bg-white rounded-2xl text-left overflow-hidden shadow-2xl transform transition-all sm:my-8 sm:max-w-lg w-full animate-scale-up">
                            <div className="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
                                <div className="flex justify-between items-center mb-6">
                                    <h3 className="text-xl leading-6 font-black text-gray-900" id="modal-title">
                                        Admin Registration
                                    </h3>
                                    <button onClick={handleModalClose} className="text-gray-400 hover:text-gray-600 transition-colors p-1 rounded-full hover:bg-gray-100">
                                        <X className="w-6 h-6" />
                                    </button>
                                </div>

                                {registrationSuccess ? (
                                    <div className="bg-green-50 border border-green-200 text-green-700 px-6 py-8 rounded-xl text-center animate-fade-in">
                                        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                            <ArrowRight className="w-8 h-8 text-green-600" />
                                        </div>
                                        <h4 className="text-lg font-bold mb-2">Registration Successful!</h4>
                                        <p className="text-green-600">You can now log in with your new admin credentials.</p>
                                    </div>
                                ) : (
                                    <>
                                        {registerError && (
                                            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl text-sm font-medium mb-6 animate-fade-in flex items-start">
                                                <AlertTriangle className="w-5 h-5 mr-3 flex-shrink-0 mt-0.5" />
                                                <span>{registerError}</span>
                                            </div>
                                        )}
                                        <form onSubmit={handleRegister} id="adminRegisterForm" className="space-y-5">
                                            <div>
                                                <label htmlFor="registerName" className="block text-sm font-bold text-gray-700 mb-1">Name</label>
                                                <input
                                                    type="text"
                                                    id="registerName"
                                                    className="block w-full px-4 py-3 border border-gray-300 rounded-xl shadow-sm focus:ring-2 focus:ring-orange-500 focus:border-orange-500 sm:text-sm transition-all"
                                                    placeholder="Enter your name"
                                                    value={registerName}
                                                    onChange={(e) => setRegisterName(e.target.value)}
                                                    required
                                                    disabled={isRegistering}
                                                />
                                            </div>
                                            <div>
                                                <label htmlFor="registerEmail" className="block text-sm font-bold text-gray-700 mb-1">Email</label>
                                                <input
                                                    type="email"
                                                    id="registerEmail"
                                                    className="block w-full px-4 py-3 border border-gray-300 rounded-xl shadow-sm focus:ring-2 focus:ring-orange-500 focus:border-orange-500 sm:text-sm transition-all"
                                                    placeholder="admin@nmamit.in"
                                                    value={registerEmail}
                                                    onChange={(e) => setRegisterEmail(e.target.value)}
                                                    required
                                                    disabled={isRegistering}
                                                />
                                            </div>
                                            <div>
                                                <label htmlFor="registerPassword" className="block text-sm font-bold text-gray-700 mb-1">Password</label>
                                                <input
                                                    type="password"
                                                    id="registerPassword"
                                                    className={`block w-full px-4 py-3 border rounded-xl shadow-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm transition-all ${registerPassword && !isPasswordValid(registerPassword).isValid ? 'border-red-300 focus:ring-red-200 focus:border-red-400' : 'border-gray-300'}`}
                                                    placeholder="Enter password"
                                                    value={registerPassword}
                                                    onChange={(e) => setRegisterPassword(e.target.value)}
                                                    required
                                                    disabled={isRegistering}
                                                />

                                                {registerPassword && (
                                                    <div className="mt-3 bg-gray-50 p-3 rounded-lg border border-gray-100">
                                                        <p className="text-xs font-semibold text-gray-500 mb-2 uppercase tracking-wide">Password Requirements</p>
                                                        <ul className="space-y-1">
                                                            <li className={`text-xs flex items-center ${isPasswordValid(registerPassword).minLength ? 'text-green-600 font-medium' : 'text-gray-500'}`}>
                                                                <div className={`w-1.5 h-1.5 rounded-full mr-2 ${isPasswordValid(registerPassword).minLength ? 'bg-green-500' : 'bg-gray-300'}`}></div>
                                                                8+ characters
                                                            </li>
                                                            <li className={`text-xs flex items-center ${isPasswordValid(registerPassword).hasLetter ? 'text-green-600 font-medium' : 'text-gray-500'}`}>
                                                                <div className={`w-1.5 h-1.5 rounded-full mr-2 ${isPasswordValid(registerPassword).hasLetter ? 'bg-green-500' : 'bg-gray-300'}`}></div>
                                                                At least one letter
                                                            </li>
                                                            <li className={`text-xs flex items-center ${isPasswordValid(registerPassword).hasDigit ? 'text-green-600 font-medium' : 'text-gray-500'}`}>
                                                                <div className={`w-1.5 h-1.5 rounded-full mr-2 ${isPasswordValid(registerPassword).hasDigit ? 'bg-green-500' : 'bg-gray-300'}`}></div>
                                                                At least one number
                                                            </li>
                                                        </ul>
                                                    </div>
                                                )}
                                            </div>
                                        </form>
                                    </>
                                )}
                            </div>
                            <div className="bg-gray-50 px-4 py-4 sm:px-6 sm:flex sm:flex-row-reverse border-t border-gray-100">
                                {!registrationSuccess && (
                                    <button
                                        type="submit"
                                        form="adminRegisterForm"
                                        className={`w-full inline-flex justify-center rounded-lg border border-transparent shadow-md px-4 py-2 bg-gradient-to-r from-orange-600 to-red-600 text-sm font-semibold text-white hover:from-orange-700 hover:to-red-700 focus:outline-none focus:ring-2 focus:ring-orange-500/30 sm:ml-3 sm:w-auto transition-all transform hover:-translate-y-0.5 btn-modern ${isRegistering ? 'opacity-75 cursor-not-allowed' : ''}`}
                                        disabled={isRegistering}
                                    >
                                        {isRegistering ? (
                                            <>
                                                <Loader className="w-4 h-4 mr-2 animate-spin" />
                                                Registering...
                                            </>
                                        ) : (
                                            'Register Admin'
                                        )}
                                    </button>
                                )}
                                <button
                                    type="button"
                                    className="mt-3 w-full inline-flex justify-center rounded-lg border border-gray-300 shadow-sm px-4 py-2 bg-white text-sm font-semibold text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500 sm:mt-0 sm:ml-3 sm:w-auto transition-colors"
                                    onClick={handleModalClose}
                                >
                                    Close
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

        </div>
    );
};

export default AdminLoginPage;
