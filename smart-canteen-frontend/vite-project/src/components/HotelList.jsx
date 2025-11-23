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
                <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-orange-400 to-red-500 rounded-full shadow-lg mb-6 animate-bounce-subtle">
                    <span className="text-3xl">🍽️</span>
                </div>
                <h2 className="text-4xl sm:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-gray-800 via-gray-700 to-gray-800 mb-6 tracking-wider uppercase">
                    HUNGRY?
                </h2>
                <p className="text-xl sm:text-2xl font-light text-gray-600 mb-8 max-w-2xl mx-auto">
                    Choose your favorite spot and let's get you fed!
                </p>
                <div className="w-24 h-1 bg-gradient-to-r from-indigo-500 to-purple-600 mx-auto rounded-full"></div>
            </div>

            {/* Error Message */}
            {error && (
                <div className="mb-12 bg-gradient-to-r from-yellow-50 to-orange-50 border border-yellow-200 text-yellow-800 px-8 py-6 rounded-2xl text-sm font-medium shadow-lg animate-fade-in max-w-2xl mx-auto">
                    <div className="flex items-center justify-center space-x-3">
                        <AlertTriangle className="w-6 h-6 text-yellow-600 flex-shrink-0" />
                        <span>{error}</span>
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
                            className="group relative bg-white rounded-3xl shadow-elegant hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 cursor-pointer overflow-hidden border border-gray-100"
                        >
                            {/* Decorative Gradient Background */}
                            <div className={`absolute top-0 left-0 w-full h-32 bg-gradient-to-r ${gradient} opacity-10 group-hover:opacity-20 transition-opacity duration-300`}></div>

                            <div className="relative p-8 flex flex-col items-center text-center h-full">
                                {/* Icon */}
                                <div className={`w-24 h-24 rounded-full bg-gradient-to-br ${gradient} flex items-center justify-center text-5xl shadow-lg mb-6 group-hover:scale-110 transition-transform duration-300`}>
                                    {icon}
                                </div>

                                {/* Hotel Name */}
                                <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-indigo-600 transition-colors">
                                    {hotel.name}
                                </h3>

                                {/* Location */}
                                <div className="flex items-center text-gray-500 mb-8 bg-gray-50 px-4 py-2 rounded-full">
                                    <MapPin className="w-4 h-4 mr-2 text-indigo-500" />
                                    <span className="text-sm font-medium">{hotel.location || 'Location not specified'}</span>
                                </div>

                                {/* CTA Button */}
                                <div className="mt-auto w-full">
                                    <button className={`w-full py-3 px-6 rounded-xl font-bold text-white bg-gradient-to-r ${gradient} shadow-md group-hover:shadow-lg transition-all duration-300 flex items-center justify-center space-x-2`}>
                                        <span>Order Here</span>
                                        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                    </button>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* Enhanced Call to Action */}
            <div className="text-center animate-slide-up pb-12">
                <div className="inline-flex items-center space-x-4 bg-gradient-to-r from-indigo-50 to-purple-50 px-8 py-4 rounded-full shadow-lg border border-indigo-100 transform hover:scale-105 transition-transform duration-300 cursor-default">
                    <span className="text-2xl animate-bounce">⚡</span>
                    <h3 className="text-lg sm:text-xl font-bold text-gray-800 tracking-wide">
                        What's stopping you? Pre-order now!
                    </h3>
                    <span className="text-2xl animate-bounce">⚡</span>
                </div>
            </div>
        </div>
    );
};

export default HotelList;
