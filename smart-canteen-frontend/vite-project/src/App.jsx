import React, { useState } from 'react';
import axios from 'axios';
// Correcting imports to resolve relative path issues (using the correct subdirectory)
import LoginPage from './components/LoginPage';
import AdminLoginPage from './components/AdminLoginPage';
import HotelList from './components/HotelList'; // After successful student login
import MenuPage from './components/MenuPage'; // Menu page for selected hotel
import ConfirmationPage from './components/ConfirmationPage'; // Order confirmation page
import AdminDashboard from './components/AdminDashboard'; // After successful admin login
import AboutUs from './components/AboutUs'; // About Us page
import Contact from './components/Contact'; // Contact page
import Support from './components/Support'; // Support page
import Footer from './components/Footer'; // Footer component
import SignUpPage from './components/SignUpPage'; // Added for completeness
import Header from './components/Header'; // Header component

// NOTE: CSS imports remain commented out as they caused separate errors previously.
// import './App.css'; 
// import './index.css'; 

const API_BASE_URL = "http://localhost:5000"; // Or your active Ngrok URL if sharing

const App = () => {
    // State to manage overall application view and authentication
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [userRole, setUserRole] = useState(null); // student, admin, or null/guest
    const [currentView, setCurrentView] = useState('login'); // login, signup, admin-login, main, menu, confirmation, dashboard
    const [selectedHotel, setSelectedHotel] = useState(null); // {id, name}
    const [orderDetails, setOrderDetails] = useState(null); // order confirmation details

    // --- Authentication Handlers ---
    const handleLogin = (role) => {
        setIsAuthenticated(true);
        setUserRole(role);
        // Direct the user to the appropriate page based on role
        if (role === 'admin') {
            setCurrentView('dashboard');
        } else {
            setCurrentView('main'); // Main hotel list for students
        }
    };

    const handleLogout = () => {
        setIsAuthenticated(false);
        setUserRole(null);
        setCurrentView('login');
        setSelectedHotel(null);
        setOrderDetails(null);
    };

    // --- Hotel and Order Handlers ---
    const handleSelectHotel = (hotelId, hotelName) => {
        setSelectedHotel({ id: hotelId, name: hotelName });
        setCurrentView('menu');
    };

    const handlePlaceOrderSuccess = (orderData) => {
        setOrderDetails(orderData);
        setCurrentView('confirmation');
    };

    const handleBackToHome = () => {
        setCurrentView('main');
        setSelectedHotel(null);
        setOrderDetails(null);
    };

    // --- View Switchers ---
    const switchToLoginView = () => setCurrentView('login');
    const switchToAdminLoginView = () => setCurrentView('admin-login');
    const switchToSignUpView = () => setCurrentView('signup'); // Added helper for clean transfer
    const switchToAboutView = () => setCurrentView('about');

    // --- Back Handlers ---
    const handleBack = () => {
        if (isAuthenticated) {
            if (currentView === 'menu') {
                setCurrentView('main');
                setSelectedHotel(null);
            } else if (currentView === 'confirmation') {
                setCurrentView('main');
                setSelectedHotel(null);
                setOrderDetails(null);
            }
        } else {
            setCurrentView('login');
        }
    };

    // --- Component Rendering Logic ---
    let ComponentToRender;

    if (isAuthenticated) {
        if (userRole === 'admin') {
            ComponentToRender = (
                <AdminDashboard
                    apiBaseUrl={API_BASE_URL}
                    userRole={userRole}
                    onLogout={handleLogout}
                />
            );
        } else {
            // Student/User View
            switch (currentView) {
                case 'menu':
                    ComponentToRender = (
                        <MenuPage
                            apiBaseUrl={API_BASE_URL}
                            selectedHotel={selectedHotel}
                            handlePlaceOrderSuccess={handlePlaceOrderSuccess}
                            handleBackToHome={handleBackToHome}
                        />
                    );
                    break;
                case 'confirmation':
                    ComponentToRender = (
                        <ConfirmationPage
                            details={orderDetails}
                            selectedHotel={selectedHotel}
                            handleBackToHome={handleBackToHome}
                        />
                    );
                    break;
                case 'main':
                default:
                    ComponentToRender = (
                        <HotelList
                            apiBaseUrl={API_BASE_URL}
                            onSelectHotel={handleSelectHotel}
                        />
                    );
                    break;
            }
        }
    } else {
        // Not authenticated: show login/signup/admin login forms
        switch (currentView) {
            case 'signup':
                ComponentToRender = (
                    <SignUpPage 
                        onSwitchToLogin={switchToLoginView} 
                        apiBaseUrl={API_BASE_URL}
                        onLogin={handleLogin}
                    />
                );
                break;
            case 'admin-login':
                ComponentToRender = (
                    <AdminLoginPage
                        onAdminLogin={() => handleLogin('admin')}
                        onBackToLogin={switchToLoginView}
                        apiBaseUrl={API_BASE_URL}
                    />
                );
                break;
            case 'about':
                ComponentToRender = (
                    <div className="max-w-7xl mx-auto w-full">
                        <AboutUs />
                        <div className="text-center mt-8 mb-8">
                            <button
                                className="px-6 py-2 bg-gray-200 text-gray-700 font-semibold rounded-lg hover:bg-gray-300 transition-colors"
                                onClick={switchToLoginView}
                            >
                                Back to Login
                            </button>
                        </div>
                        <Footer setView={setCurrentView} />
                    </div>
                );
                break;
            case 'contact':
                ComponentToRender = (
                    <div className="max-w-7xl mx-auto w-full">
                        <Contact />
                        <div className="text-center mt-8 mb-8">
                            <button
                                className="px-6 py-2 bg-gray-200 text-gray-700 font-semibold rounded-lg hover:bg-gray-300 transition-colors"
                                onClick={switchToLoginView}
                            >
                                Back to Login
                            </button>
                        </div>
                        <Footer setView={setCurrentView} />
                    </div>
                );
                break;
            case 'support':
                ComponentToRender = (
                    <div className="max-w-7xl mx-auto w-full">
                        <Support />
                        <div className="text-center mt-8 mb-8">
                            <button
                                className="px-6 py-2 bg-gray-200 text-gray-700 font-semibold rounded-lg hover:bg-gray-300 transition-colors"
                                onClick={switchToLoginView}
                            >
                                Back to Login
                            </button>
                        </div>
                        <Footer setView={setCurrentView} />
                    </div>
                );
                break;
            case 'login':
            default:
                // Default entry point: User Login Page
                ComponentToRender = (
                    <LoginPage
                        onLogin={handleLogin}
                        onSwitchToSignUp={switchToSignUpView}
                        onSwitchToAdminLogin={switchToAdminLoginView}
                        apiBaseUrl={API_BASE_URL}
                        setView={setCurrentView}
                    />
                );
                break;
        }
    }

    // Determine if back button should be shown
    const showBackButton = isAuthenticated
        ? (currentView === 'menu' || currentView === 'confirmation')
        : (currentView === 'about' || currentView === 'contact' || currentView === 'support');

    return (
        <div className="App flex flex-col min-h-screen font-sans text-gray-900 relative">
            <Header
                isLoggedIn={isAuthenticated}
                userRole={userRole}
                onLogout={handleLogout}
                onBackToHome={handleBackToHome}
                siteName="TIFFIN ON TIME"
                showBackButton={showBackButton}
                onBack={handleBack}
                currentView={currentView}
                onSwitchToSignUp={switchToSignUpView}
                onSwitchToAdminLogin={switchToAdminLoginView}
                onSwitchToLogin={switchToLoginView}
            />
            <main className="grow flex flex-col relative z-0">
                {ComponentToRender}
            </main>
        </div>
    );
};

export default App;
