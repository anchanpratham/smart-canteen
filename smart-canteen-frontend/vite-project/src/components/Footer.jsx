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
        <footer className="glass-dark text-white overflow-hidden shadow-modern mt-auto animate-slide-up border-t border-white/10">
            <div className="py-6">
                {/* Animated Quote Marquee */}
                <div className="w-full overflow-hidden relative bg-black/30 backdrop-blur-sm py-4 mb-8 border-y border-white/10">
                    <div className="marquee-container">
                        <div className="whitespace-nowrap animate-marquee inline-block">
                            {quotes.map((quote, index) => (
                                <span key={index} className="mx-8 text-sm font-semibold text-gray-200">
                                    {quote}
                                </span>
                            ))}
                            {/* Duplicate for seamless loop */}
                            {quotes.map((quote, index) => (
                                <span key={`dup-${index}`} className="mx-8 text-sm font-semibold text-gray-200">
                                    {quote}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Footer Links and Info */}
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">

                        {/* Brand Section */}
                        <div className="flex flex-col items-center md:items-start">
                            <h3 className="text-xl font-black gradient-text-food uppercase tracking-wider mb-3">
                                TIFFIN ON TIME 🍽️
                            </h3>
                            <p className="text-gray-300 text-sm max-w-xs font-medium leading-relaxed">
                                Your trusted college canteen partner. Bringing delicious meals right to your fingertips.
                            </p>
                        </div>

                        {/* Quick Links */}
                        <div className="flex flex-col items-center">
                            <h4 className="text-lg font-black text-white uppercase tracking-wide mb-4">
                                Quick Links
                            </h4>
                            <div className="flex flex-col space-y-3">
                                <button onClick={() => setView('about')} className="text-gray-300 hover:text-orange-400 transition-all duration-300 text-sm font-semibold hover:translate-x-1 transform">
                                    About Us
                                </button>
                                <button onClick={() => setView('contact')} className="text-gray-300 hover:text-orange-400 transition-all duration-300 text-sm font-semibold hover:translate-x-1 transform">
                                    Contact
                                </button>
                                <button onClick={() => setView('support')} className="text-gray-300 hover:text-orange-400 transition-all duration-300 text-sm font-semibold hover:translate-x-1 transform">
                                    Support
                                </button>
                            </div>
                        </div>

                        {/* Social & Copyright */}
                        <div className="flex flex-col items-center md:items-end">
                            <h4 className="text-lg font-black text-white uppercase tracking-wide mb-4">
                                Connect
                            </h4>
                            <div className="flex space-x-4 mb-4">
                                <a href="#" className="p-3 rounded-full glass-effect bg-white/10 text-gray-300 hover:text-white hover:bg-blue-500/80 transition-all duration-300 transform hover:scale-110 hover:rotate-12 shadow-sm hover:shadow-md">
                                    <Twitter className="w-5 h-5" />
                                </a>
                                <a href="#" className="p-3 rounded-full glass-effect bg-white/10 text-gray-300 hover:text-white hover:bg-pink-500/80 transition-all duration-300 transform hover:scale-110 hover:rotate-12 shadow-sm hover:shadow-md">
                                    <Instagram className="w-5 h-5" />
                                </a>
                                <a href="#" className="p-3 rounded-full glass-effect bg-white/10 text-gray-300 hover:text-white hover:bg-cyan-500/80 transition-all duration-300 transform hover:scale-110 hover:rotate-12 shadow-sm hover:shadow-md">
                                    <Globe className="w-5 h-5" />
                                </a>
                            </div>
                            <p className="text-gray-400 text-xs font-medium">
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
