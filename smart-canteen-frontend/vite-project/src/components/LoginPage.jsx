import React, { useState } from 'react';
import { Mail, Lock, Loader, AlertTriangle, Utensils } from 'lucide-react';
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
        <div className="min-vh-100 d-flex flex-column" style={{ backgroundColor: '#f5f7fa' }}>

            {/* 1. Content Added to Blank Space: Introductory Message */}
            <div className="text-center py-5" style={{ background: 'linear-gradient(to top, #f5f7fa, #ffffff)' }}>
                <div className="container">
                    <h4 className="fw-light text-secondary mb-0">Welcome Back! Pre-order your tiffin and skip the queue.</h4>
                </div>
            </div>

            {/* 3. Login Card (Centered) */}
            <div className="d-flex align-items-start justify-content-center flex-grow-1 px-3 pb-5 pt-3">
                <div className="card shadow-lg border-0" style={{ maxWidth: '22rem', width: '100%', borderRadius: '1rem' }}>
                    <div className="card-body p-4 p-md-5">

                        {/* Header Section */}
                        <div className="text-center mb-4">
                            <Utensils className="text-success mx-auto mb-3" style={{ width: '2rem', height: '2rem' }} />
                            <h1 className="h4 fw-bold text-gray-900 mb-1">TIFFIN ON TIME</h1>
                            <p className="lead fw-light text-muted small">"Order now, your idli is waiting for you!"</p>
                        </div>

                        {/* Error Message - Placed before the form */}
                        {error && (
                            <div className="alert alert-danger d-flex align-items-center py-2" role="alert">
                                <AlertTriangle className="w-4 h-4 me-2" style={{ width: '1.25rem', height: '1.25rem' }} />
                                <small>{error}</small>
                            </div>
                        )}

                        {/* Form Section */}
                        <form onSubmit={handleSubmit} className="mb-3">

                            {/* Email Input */}
                            <div className="mb-3">
                                <div className="input-group input-group-lg">
                                    <span className="input-group-text bg-white border-end-0">
                                        <Mail className="w-5 h-5 text-secondary" style={{ width: '1.25rem', height: '1.25rem' }} />
                                    </span>
                                    <input
                                        id="email"
                                        type="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        className="form-control border-start-0"
                                        placeholder="College Email"
                                        required
                                        disabled={isSubmitting}
                                    />
                                </div>
                                <div className="form-text text-start ms-2 mt-1 small">Try: admin@nmamit.in for admin access</div>
                            </div>

                            {/* Password Input */}
                            <div className="mb-4">
                                <div className="input-group input-group-lg">
                                    <span className="input-group-text bg-white border-end-0">
                                        <Lock className="w-5 h-5 text-secondary" style={{ width: '1.25rem', height: '1.25rem' }} />
                                    </span>
                                    <input
                                        id="password"
                                        type="password"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        className="form-control border-start-0"
                                        placeholder="Password"
                                        required
                                        disabled={isSubmitting}
                                    />
                                </div>
                            </div>

                            {/* Submit Button */}
                            <div className="d-grid mb-3">
                                <button
                                    type="submit"
                                    className={`btn btn-success btn-lg fw-bold ${isSubmitting ? 'disabled' : ''}`}
                                    disabled={isSubmitting}
                                >
                                    {isSubmitting ? (
                                        <>
                                            <Loader className="w-5 h-5 me-2 animate-spin" style={{ width: '1.25rem', height: '1.25rem' }} />
                                            Logging In...
                                        </>
                                    ) : (
                                        'Log In'
                                    )}
                                </button>
                            </div>

                            {/* Additional Links - Moved to Header/Footer, simplified here */}
                            <div className="d-flex justify-content-between small mt-3">
                                <a href="#" className="text-secondary text-decoration-none">Forgot Password?</a>
                                {/* Removed Admin/Signup buttons from card footer as they are now in the header */}
                            </div>
                        </form>
                    </div>
                </div>
            </div>

            {/* Footer */}
            <Footer setView={setView} />

        </div>
    );
};

export default LoginPage;
