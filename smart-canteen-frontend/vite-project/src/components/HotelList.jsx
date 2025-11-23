import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { MapPin, ArrowRight, AlertTriangle } from 'lucide-react';

const HotelList = ({ apiBaseUrl, onSelectHotel }) => {
    const [hotels, setHotels] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchHotels = async () => {
            try {
                const response = await axios.get(`${apiBaseUrl}/api/hotels`);
                const data = response.data && response.data.length > 0 ? response.data : [
                    { _id: 'h1', name: 'Hotel Shabari', location: 'Near MCA College' },
                    { _id: 'h2', name: 'Hotel Harshitha', location: 'Near Sadananda Hall' },
                    { _id: 'h3', name: 'Shri Ram Fast Food', location: 'Near Gate 2' },
                    { _id: 'h4', name: 'The Mess Hall', location: 'Hostel Block' },
                ];
                setHotels(data);
                setLoading(false);
            } catch (err) {
                console.error("Error fetching hotels:", err);
                setHotels([
                    { _id: 'h1', name: 'Hotel Shabari', location: 'Near MCA College' },
                    { _id: 'h2', name: 'Hotel Harshitha', location: 'Near Sadananda Hall' },
                    { _id: 'h3', name: 'Shri Ram Fast Food', location: 'Near Gate 2' },
                    { _id: 'h4', name: 'The Mess Hall', location: 'Hostel Block' },
                ]);
                setError('Using fallback data. Failed to fetch from backend. Ensure Node.js server is running.');
                setLoading(false);
            }
        };
        fetchHotels();
    }, [apiBaseUrl]);

    // Enhanced color palette with gradients
    const getHotelGradient = (index) => {
        const gradients = [
            'from-blue-500 to-indigo-600',
            'from-purple-500 to-pink-600',
            'from-green-500 to-teal-600',
            'from-orange-500 to-red-600',
            'from-cyan-500 to-blue-600',
            'from-rose-500 to-pink-600'
        ];
        return gradients[index % gradients.length];
    };

    const getHotelIcon = (index) => {
        const icons = ['🍽️', '🍛', '🥘', '🍜', '🍕', '🍔'];
        return icons[index % icons.length];
    };

    if (loading) return (
        <div className="flex flex-col items-center justify-center min-h-[60vh] animate-fade-in">
            <div className="w-16 h-16 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin mb-4"></div>
            <p className="text-2xl font-bold text-indigo-700 animate-pulse">Getting your options ready...</p>
        </div>
    );

    if (hotels.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] animate-fade-in text-center px-4">
                <div className="text-6xl mb-6">🍽️</div>
                <p className="text-4xl font-bold text-gray-600 mb-4">No Food Options Available</p>
                <p className="text-xl text-gray-500">Please contact the admin or check back later.</p>
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto py-12 sm:py-16 px-4 w-full animate-fade-in">

            {/* Enhanced Header Section */}
            <div className="text-center mb-16">
                <div className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 rounded-full shadow-modern mb-6 animate-bounce-subtle border-4 border-white/50">
                    <span className="text-4xl">🍽️</span>
                </div>
                <h2 className="text-5xl sm:text-7xl font-black gradient-text-food mb-6 tracking-tight">
                    HUNGRY? 🤤
                </h2>
                <p className="text-xl sm:text-2xl font-medium text-gray-700 mb-8 max-w-2xl mx-auto">
                    Choose your favorite spot and let's get you fed! 🍽️
                </p>
                <div className="w-32 h-1.5 bg-gradient-to-r from-orange-500 via-amber-500 to-yellow-500 mx-auto rounded-full shadow-sm"></div>
            </div>

            {/* Error Message */}
            {error && (
                <div className="mb-12 bg-gradient-to-r from-yellow-50 to-orange-50 border border-yellow-200/50 text-yellow-800 px-8 py-6 rounded-2xl text-sm font-medium shadow-modern animate-fade-in max-w-2xl mx-auto glass-effect">
                    <div className="flex items-center justify-center space-x-3">
                        <AlertTriangle className="w-6 h-6 text-yellow-600 flex-shrink-0" />
                        <span className="font-semibold">{error}</span>
                    </div>
                </div>
            )}

            {/* Modern Hotel Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 max-w-5xl mx-auto mb-16">
                {hotels.map((hotel, index) => {
                    const gradient = getHotelGradient(index);
                    const icon = getHotelIcon(index);
                    return (
                        <div
                            key={hotel._id}
                            onClick={() => onSelectHotel(hotel._id, hotel.name)}
                            className="group relative glass-effect rounded-3xl shadow-modern hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3 cursor-pointer overflow-hidden border border-white/30 card-modern"
                        >
                            {/* Decorative Gradient Background */}
                            <div className={`absolute top-0 left-0 w-full h-40 bg-gradient-to-br ${gradient} opacity-5 group-hover:opacity-15 transition-opacity duration-500`}></div>

                            <div className="relative p-8 flex flex-col items-center text-center h-full bg-white/40 backdrop-blur-sm">
                                {/* Icon */}
                                <div className={`w-28 h-28 rounded-full bg-gradient-to-br ${gradient} flex items-center justify-center text-5xl shadow-modern mb-6 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 border-4 border-white/50`}>
                                    {icon}
                                </div>

                                {/* Hotel Name */}
                                <h3 className="text-2xl font-black text-gray-900 mb-3 group-hover:gradient-text transition-all duration-300">
                                    {hotel.name}
                                </h3>

                                {/* Location */}
                                <div className="flex items-center text-gray-600 mb-8 bg-white/60 backdrop-blur-sm px-5 py-2.5 rounded-full border border-gray-200/50 shadow-sm">
                                    <MapPin className="w-4 h-4 mr-2 text-indigo-600" />
                                    <span className="text-sm font-semibold">{hotel.location || 'Location not specified'}</span>
                                </div>

                                {/* CTA Button */}
                                <div className="mt-auto w-full">
                                    <button className={`w-full py-2.5 px-4 rounded-lg font-semibold text-white bg-gradient-to-r ${gradient} shadow-md group-hover:shadow-lg transition-all duration-300 flex items-center justify-center space-x-2 transform group-hover:scale-105 btn-modern text-sm`}>
                                        <span>Order Here</span>
                                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                    </button>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* Enhanced Call to Action */}
            <div className="text-center animate-slide-up pb-12">
                <div className="inline-flex items-center space-x-4 glass-effect px-10 py-5 rounded-full shadow-modern border border-white/30 transform hover:scale-105 transition-all duration-300 cursor-default">
                    <span className="text-2xl animate-bounce">🍕</span>
                    <h3 className="text-lg sm:text-xl font-black gradient-text-food tracking-wide">
                        What's stopping you? Pre-order now!
                    </h3>
                    <span className="text-2xl animate-bounce" style={{ animationDelay: '0.2s' }}>🍔</span>
                </div>
            </div>
        </div>
    );
};

export default HotelList;
