import React, { useState } from 'react';

// Inline SVG for a clean, professional icon (e.g., a simple plate or checkmark)
const FoodIcon = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        {/* The 'Food Icon' is a stylized bowl/plate structure */}
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z"/>
        {/* Line representing the tiffin content */}
        <path fill="currentColor" stroke="none" d="M12 6a6 6 0 00-6 6h12a6 6 0 00-6-6z"/>
    </svg>
);


// --- Login Page Component ---
const LoginPage = ({ onLogin }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setError('');
        setIsSubmitting(true);

        // Simulate network delay for a better UI experience
        setTimeout(() => {
            // Password validation: at least one letter, one digit, and min 8 characters
            const passwordHasLetter = /[a-zA-Z]/.test(password);
            const passwordHasDigit = /\d/.test(password);
            const passwordMinLength = password.length >= 8;
            
            const isPasswordValid = passwordHasLetter && passwordHasDigit && passwordMinLength;
            
            // MOCK AUTHENTICATION LOGIC: Requires @nmamit.in and a complex password
            if (email.endsWith('@nmamit.in') && isPasswordValid) { 
                // Call the onLogin handler from the parent App component
                onLogin(); 
            } else if (!email.endsWith('@nmamit.in')) {
                setError('Invalid email domain. Please use an email ending in @nmamit.in.'); 
            } else if (!isPasswordValid) {
                setError('Password must be at least 8 characters long and contain both letters and numbers.');
            } else {
                setError('Invalid credentials. Please check your email and password.');
            }
            setIsSubmitting(false);
        }, 800);
    };

    return (
        // Styling is optimized to center the form within the content area defined by App.jsx
        <div className="flex justify-center items-center h-full pt-16 pb-16">
            <div className="w-full max-w-sm bg-white p-8 sm:p-10 rounded-3xl shadow-2xl transition duration-500 transform hover:scale-[1.01] border-t-4 border-indigo-600">
                
                {/* Header/Logo Area - Updated with new name and tagline */}
                <div className="text-center mb-10">
                    <FoodIcon className="mx-auto w-14 h-14 text-indigo-600 mb-3" />
                    {/* Website Name */}
                    <div className="text-3xl font-black text-gray-900 tracking-wider">TIFFIN <span className="text-indigo-600">ON TIME</span></div>
                    {/* Tagline */}
                    <p className="text-sm text-gray-500 mt-2 font-medium italic">"Order now, your idli is waiting for you!"</p>
                </div>

                <form onSubmit={handleSubmit}>
                    <div className="mb-6">
                        <label className="block text-gray-700 text-sm font-semibold mb-2" htmlFor="email">
                            College Email
                        </label>
                        <input
                            id="email"
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full p-3 border-2 border-gray-200 rounded-xl text-gray-800 leading-tight focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition duration-200 text-base shadow-sm"
                            placeholder="user@nmamit.in"
                            required
                            disabled={isSubmitting}
                        />
                    </div>
                    
                    <div className="mb-8">
                        <label className="block text-gray-700 text-sm font-semibold mb-2" htmlFor="password">
                            Password
                        </label>
                        <input
                            id="password"
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full p-3 border-2 border-gray-200 rounded-xl text-gray-800 leading-tight focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition duration-200 text-base shadow-sm"
                            placeholder="Min 8 chars, incl. letters & numbers"
                            required
                            disabled={isSubmitting}
                        />
                    </div>
                    
                    {error && (
                        <div className="mb-6 p-3 bg-red-100 border border-red-400 rounded-xl text-red-800 text-center font-medium transition duration-300">
                            {error}
                        </div>
                    )}
                    
                    <div className="flex flex-col items-center justify-center">
                        <button
                            type="submit"
                            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-4 rounded-xl text-lg transition duration-300 shadow-lg hover:shadow-xl disabled:bg-indigo-400 flex items-center justify-center transform hover:translate-y-[-1px]"
                            disabled={isSubmitting}
                        >
                            {isSubmitting ? (
                                <>
                                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                    </svg>
                                    Authenticating...
                                </>
                            ) : (
                                'Log In'
                            )}
                        </button>
                        <a href="#" className="text-gray-500 text-sm mt-5 hover:text-indigo-600 font-medium transition duration-150">
                            Forgot Password?
                        </a>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default LoginPage;
