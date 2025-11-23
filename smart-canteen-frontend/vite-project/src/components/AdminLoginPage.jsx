import React, { useState } from 'react';
import { ChefHat, Mail, Lock, ArrowRight, Loader, AlertTriangle, ArrowLeft, UserPlus } from 'lucide-react';
import axios from 'axios';

// IMPORTANT: Assuming Bootstrap is loaded in your main index.html/App component
// The 'bootstrap' object is assumed to be available globally for modal control
// if not available, the close button must be handled differently.

const AdminLoginPage = ({ onAdminLogin, onBackToLogin, apiBaseUrl }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    // Registration state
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

            // Check if user is admin (Backend should handle this, but frontend check is backup)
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

        // Client-side password validation (matching backend rules)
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

            // Registration successful, clear form and show success
            setRegistrationSuccess(true);
            setRegisterName('');
            setRegisterEmail('');
            setRegisterPassword('');

            // Automatically hide modal after successful registration
            const modalElement = document.getElementById('adminRegisterModal');
            if (modalElement && typeof bootstrap !== 'undefined' && bootstrap.Modal.getInstance(modalElement)) {
                bootstrap.Modal.getInstance(modalElement).hide();
            }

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
    
    // Function to handle modal closing and clear registration state
    const handleModalClose = () => {
        setRegisterError('');
        setRegistrationSuccess(false);
    };


    return (
        <div className="min-vh-100 d-flex flex-column" style={{ backgroundColor: '#f5f7fa' }}>
            {/* Header (Branding and Navigation) - Keeping consistent with LoginPage */}
            <header className="navbar navbar-expand-lg navbar-light bg-white shadow-sm sticky-top">
                <div className="container-fluid px-4 px-md-5">
                    <div className="navbar-brand fw-bold text-success fs-4 d-flex align-items-center">
                        <ChefHat className="me-2 text-primary" style={{ width: '1.5rem', height: '1.5rem' }} />
                        TIFFIN ON TIME - ADMIN
                    </div>
                </div>
            </header>

            {/* Introductory Message */}
            <div className="text-center py-4" style={{ background: 'linear-gradient(to top, #f5f7fa, #ffffff)' }}>
                <div className="container">
                    <h4 className="fw-light text-secondary mb-0">Welcome to TIFFIN ON TIME Admin Panel! Manage orders with authority.</h4>
                </div>
            </div>

            {/* Admin Login Card (Centered) */}
            <div className="d-flex align-items-start justify-content-center flex-grow-1 px-3 pb-5 pt-3">
                <div className="card shadow-lg border-0 position-relative" style={{ maxWidth: '24rem', width: '100%', borderRadius: '1rem' }}>
                    
                    {/* Back to Login Button */}
                    <button
                        onClick={onBackToLogin}
                        className="btn btn-sm btn-outline-secondary position-absolute top-0 start-0 mt-3 ms-3 d-flex align-items-center"
                    >
                        <ArrowLeft className="me-1" style={{ width: '1rem', height: '1rem' }} />
                        User Portal
                    </button>

                    <div className="card-body p-4 p-md-5">

                        {/* Header Section */}
                        <div className="text-center mb-4 mt-4">
                            <ChefHat className="text-primary mx-auto mb-3" style={{ width: '2.5rem', height: '2.5rem' }} />
                            <h2 className="h4 fw-bold text-dark mb-1">Admin Login</h2>
                            <p className="lead fw-light text-muted small">"Access order fulfillment"</p>
                        </div>

                        {/* Form Section */}
                        <form onSubmit={handleSubmit}>

                            {/* Error Message */}
                            {error && (
                                <div className="alert alert-danger d-flex align-items-center py-2" role="alert">
                                    <AlertTriangle className="w-4 h-4 me-2" style={{ width: '1.25rem', height: '1.25rem' }} />
                                    <small>{error}</small>
                                </div>
                            )}

                            {/* Email Input */}
                            <div className="mb-3">
                                <label htmlFor="email" className="form-label fw-semibold visually-hidden">Admin Email</label>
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
                                        placeholder="Admin Email (e.g., admin@nmamit.in)"
                                        required
                                        disabled={isSubmitting}
                                    />
                                </div>
                            </div>

                            {/* Password Input */}
                            <div className="mb-4">
                                <label htmlFor="password" className="form-label fw-semibold visually-hidden">Password</label>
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
                            <div className="d-grid mb-4">
                                <button
                                    type="submit"
                                    className={`btn btn-primary btn-lg fw-bold d-flex align-items-center justify-content-center ${isSubmitting ? 'disabled' : ''}`}
                                    disabled={isSubmitting}
                                >
                                    {isSubmitting ? (
                                        <>
                                            <Loader className="w-5 h-5 me-2 animate-spin" style={{ width: '1.25rem', height: '1.25rem' }} />
                                            Authenticating...
                                        </>
                                    ) : (
                                        <>
                                            Admin Login
                                            <ArrowRight className="w-5 h-5 ms-2" style={{ width: '1.25rem', height: '1.25rem' }} />
                                        </>
                                    )}
                                </button>
                            </div>
                        </form>

                        {/* Admin Register Option (Fixed to open Modal) */}
                        <div className="text-center small">
                            <p className="text-muted mb-2">New admin? Register here.</p>
                            <button
                                type="button"
                                className="btn btn-sm btn-link text-primary text-decoration-none fw-semibold"
                                data-bs-toggle="modal"
                                data-bs-target="#adminRegisterModal"
                            >
                                <UserPlus className="me-1" style={{ width: '1rem', height: '1rem' }} />
                                Register New Admin
                            </button>
                        </div>
                    </div>
                </div>
            </div>
            
            {/* Admin Register Modal - Added for functionality */}
            <div className="modal fade" id="adminRegisterModal" tabIndex="-1" aria-labelledby="adminRegisterModalLabel" aria-hidden="true" onHidden={handleModalClose}>
                <div className="modal-dialog">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h5 className="modal-title fw-bold" id="adminRegisterModalLabel">Admin Registration</h5>
                            <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close" onClick={handleModalClose}></button>
                        </div>
                        <div className="modal-body">
                            {registrationSuccess ? (
                                <div className="alert alert-success">
                                    Admin registration successful! You can now log in.
                                </div>
                            ) : (
                                <>
                                    {registerError && (
                                        <div className="alert alert-danger my-3" role="alert">
                                            <AlertTriangle className="w-5 h-5 me-2" style={{ width: '1.25rem', height: '1.25rem' }} />
                                            {registerError}
                                        </div>
                                    )}
                                    <form onSubmit={handleRegister} id="adminRegisterForm" noValidate>
                                        
                                        {/* Name Input */}
                                        <div className="mb-3">
                                            <label htmlFor="registerName" className="form-label fw-semibold">Name</label>
                                            <input
                                                type="text"
                                                className="form-control form-control-lg"
                                                id="registerName"
                                                placeholder="Enter your name"
                                                value={registerName}
                                                onChange={(e) => setRegisterName(e.target.value)}
                                                required
                                                disabled={isRegistering}
                                            />
                                        </div>

                                        {/* Email Input */}
                                        <div className="mb-3">
                                            <label htmlFor="registerEmail" className="form-label fw-semibold">Email</label>
                                            <input
                                                type="email"
                                                className="form-control form-control-lg"
                                                id="registerEmail"
                                                placeholder="admin@nmamit.in"
                                                value={registerEmail}
                                                onChange={(e) => setRegisterEmail(e.target.value)}
                                                required
                                                disabled={isRegistering}
                                            />
                                        </div>

                                        {/* Password Input */}
                                        <div className="mb-3">
                                            <label htmlFor="registerPassword" className="form-label fw-semibold">Password</label>
                                            <input
                                                type="password"
                                                className={`form-control form-control-lg ${registerPassword && !isPasswordValid(registerPassword).isValid ? 'is-invalid' : ''}`}
                                                id="registerPassword"
                                                placeholder="Enter password"
                                                value={registerPassword}
                                                onChange={(e) => setRegisterPassword(e.target.value)}
                                                required
                                                disabled={isRegistering}
                                            />
                                            <div className="form-text small">Password must be 8+ chars, with letters and numbers.</div>
                                            {registerPassword && !isPasswordValid(registerPassword).isValid && (
                                                <div className="invalid-feedback d-block small">
                                                    <ul>
                                                        <li className={isPasswordValid(registerPassword).minLength ? 'text-success' : 'text-danger'}>8+ characters</li>
                                                        <li className={isPasswordValid(registerPassword).hasLetter ? 'text-success' : 'text-danger'}>At least one letter</li>
                                                        <li className={isPasswordValid(registerPassword).hasDigit ? 'text-success' : 'text-danger'}>At least one number</li>
                                                    </ul>
                                                </div>
                                            )}
                                        </div>
                                    </form>
                                </>
                            )}
                        </div>
                        <div className="modal-footer">
                            <button type="button" className="btn btn-secondary" data-bs-dismiss="modal" onClick={handleModalClose}>Close</button>
                            {!registrationSuccess && (
                                <button
                                    type="submit"
                                    form="adminRegisterForm"
                                    className={`btn btn-primary ${isRegistering ? 'disabled' : ''}`}
                                    disabled={isRegistering}
                                >
                                    {isRegistering ? (
                                        <>
                                            <Loader className="w-4 h-4 me-1 animate-spin" style={{ width: '1rem', height: '1rem' }} />
                                            Registering...
                                        </>
                                    ) : (
                                        'Register Admin'
                                    )}
                                </button>
                            )}
                        </div>
                    </div>
                </div>
            </div>

        </div>
    );
};

export default AdminLoginPage;
