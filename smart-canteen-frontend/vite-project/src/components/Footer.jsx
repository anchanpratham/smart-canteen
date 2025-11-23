import React from 'react';
import { Twitter, Instagram, Globe } from 'lucide-react';

const Footer = ({ setView }) => {
    const quotes = [
        "🍽️ Good food is the foundation of genuine happiness! 🌟",
        "🥘 Your favorite tiffin is just a click away! 📱",
        "🍛 Fresh, hot, and delicious - every time! 🔥",
        "🎓 College life just got tastier! 📚",
        "🍲 Pre-order now, eat later! ⏰"
    ];

    return (
        <footer className="bg-gray-900 text-white overflow-hidden shadow-inner mt-auto animate-slide-up">
            <div className="py-6">
                {/* Animated Quote Marquee */}
                <div className="w-full overflow-hidden relative bg-gray-800/50 py-3 mb-8">
                    <div className="whitespace-nowrap animate-marquee inline-block">
                        {quotes.map((quote, index) => (
                            <span key={index} className="mx-8 text-sm font-medium text-gray-300">
                                {quote}
                            </span>
                        ))}
                        {/* Duplicate for seamless loop */}
                        {quotes.map((quote, index) => (
                            <span key={`dup-${index}`} className="mx-8 text-sm font-medium text-gray-300">
                                {quote}
                            </span>
                        ))}
                    </div>
                </div>

                {/* Footer Links and Info */}
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">

                        {/* Brand Section */}
                        <div className="flex flex-col items-center md:items-start">
                            <h3 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-teal-400 uppercase tracking-wider mb-2">
                                TIFFIN ON TIME
                            </h3>
                            <p className="text-gray-400 text-sm max-w-xs">
                                Your trusted college canteen partner. Bringing delicious meals right to your fingertips.
                            </p>
                        </div>

                        {/* Quick Links */}
                        <div className="flex flex-col items-center">
                            <h4 className="text-lg font-semibold text-white uppercase tracking-wide mb-4">
                                Quick Links
                            </h4>
                            <div className="flex flex-col space-y-2">
                                <button onClick={() => setView('about')} className="text-gray-400 hover:text-green-400 transition-colors duration-200 text-sm font-medium">
                                    About Us
                                </button>
                                <button onClick={() => setView('contact')} className="text-gray-400 hover:text-green-400 transition-colors duration-200 text-sm font-medium">
                                    Contact
                                </button>
                                <button onClick={() => setView('support')} className="text-gray-400 hover:text-green-400 transition-colors duration-200 text-sm font-medium">
                                    Support
                                </button>
                            </div>
                        </div>

                        {/* Social & Copyright */}
                        <div className="flex flex-col items-center md:items-end">
                            <h4 className="text-lg font-semibold text-white uppercase tracking-wide mb-4">
                                Connect
                            </h4>
                            <div className="flex space-x-4 mb-4">
                                <a href="#" className="p-2 rounded-full bg-gray-800 text-gray-400 hover:text-white hover:bg-green-600 transition-all duration-300 transform hover:scale-110">
                                    <Twitter className="w-5 h-5" />
                                </a>
                                <a href="#" className="p-2 rounded-full bg-gray-800 text-gray-400 hover:text-white hover:bg-pink-600 transition-all duration-300 transform hover:scale-110">
                                    <Instagram className="w-5 h-5" />
                                </a>
                                <a href="#" className="p-2 rounded-full bg-gray-800 text-gray-400 hover:text-white hover:bg-blue-600 transition-all duration-300 transform hover:scale-110">
                                    <Globe className="w-5 h-5" />
                                </a>
                            </div>
                            <p className="text-gray-500 text-xs">
                                © 2025 TIFFIN ON TIME. All rights reserved.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
