import React, { useState, useEffect } from 'react';
import axios from 'axios';

const HotelList = ({ apiBaseUrl, onSelectHotel }) => {
    const [hotels, setHotels] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchHotels = async () => {
            try {
                // Hitting the public API route to get all available hotels
                const response = await axios.get(`${apiBaseUrl}/api/hotels`); 
                setHotels(response.data);
                setLoading(false);
            } catch (err) {
                console.error("Error fetching hotels:", err);
                setError('Failed to fetch hotels. Check console for details. Ensure backend is running and data is loaded.');
                setLoading(false);
            }
        };
        fetchHotels();
    }, [apiBaseUrl]);

    // Generates a mock image with a bright blue background (like the reference circles)
    const getPlaceholderImage = (index) => {
        // Use a consistent, prominent blue color (#007bff is vibrant blue)
        const colors = ['#007bff', '#28a745', '#ffc107', '#dc3545']; // Array of colors for slight variation
        const color = colors[index % colors.length];
        
        // Use the first word of the hotel name for the text
        const hotelText = hotels[index].name.split(/\s+/).slice(0, 1).join('+').toUpperCase(); 
        
        return `https://placehold.co/200x200/${color.substring(1)}/ffffff?text=${hotelText}`;
    };

    if (loading) return (
        <p className="text-center py-20 text-3xl font-extrabold text-blue-700">Getting your options ready...</p>
    );
    
    if (error || hotels.length === 0) {
        return (
            <div className="text-center py-20">
                <p className="text-4xl font-extrabold text-blue-700 mb-6">No Food Options Available</p>
                <p className="text-xl text-gray-700">Please contact the admin or check back later.</p>
            </div>
        );
    }

    return (
        <div className="max-w-6xl mx-auto py-10">
            {/* NEW HEADING SECTION: White text for contrast against pink background */}
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4 text-center tracking-wider">
                HUNGRY ?? SUGGESTING SOME FOODS THAT WILL MAKE YOUR HUNGER VANISH !!!
            </h2>
            
            {/* Hotel Cards / Blue Circles Section */}
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-4 gap-4 sm:gap-10 py-12 px-4 justify-items-center">
                {hotels.map((hotel, index) => (
                    <div 
                        key={hotel._id} 
                        className="flex flex-col items-center cursor-pointer transform transition duration-300 hover:scale-110"
                        onClick={() => onSelectHotel(hotel._id, hotel.name)} 
                    >
                        {/* Blue Circle / Food Image Placeholder */}
                        <div className="w-24 h-24 sm:w-36 sm:h-36 rounded-full overflow-hidden border-4 border-white shadow-2xl mb-3">
                            <img 
                                src={getPlaceholderImage(index)} 
                                alt={hotel.name} 
                                className="w-full h-full object-cover"
                                // Fallback for image loading errors
                                onError={(e) => { e.target.onerror = null; e.target.src = "https://placehold.co/200x200/007bff/ffffff?text=FOOD"; }}
                            />
                        </div>
                        
                        {/* Hotel Name Below Image (White text for pink background) */}
                        <h3 className="text-lg sm:text-xl font-bold text-white text-center tracking-wide">
                            {hotel.name.toUpperCase()}
                        </h3>
                    </div>
                ))}
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-8 text-center tracking-wider">
                WHATS STOPPING YOU PRE ORDER NOW !!
            </h2>
        </div>
    );
};

export default HotelList;
