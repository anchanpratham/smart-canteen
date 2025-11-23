import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { ShoppingCart, Plus, Minus, ArrowRight, ArrowLeft, Utensils, AlertTriangle, CheckCircle, Clock } from 'lucide-react';

const MenuPage = ({ apiBaseUrl, selectedHotel, handlePlaceOrderSuccess, handleBackToHome }) => {
    const [menuItems, setMenuItems] = useState([]);
    const [cart, setCart] = useState([]); // [{ _id, name, price, quantity, menuItemId }]
    const [seatsToReserve, setSeatsToReserve] = useState(1);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitError, setSubmitError] = useState(null);

    const mockMenuItems = [
        { _id: 'h1-m1', name: 'Idli Vada Combo', price: 40, category: 'Breakfast' },
        { _id: 'h1-m2', name: 'Masala Dosa', price: 55, category: 'Snacks' },
        { _id: 'h1-m3', name: 'Veg Thali', price: 120, category: 'Indian' },
        { _id: 'h1-m4', name: 'Cold Coffee', price: 45, category: 'Drinks' },
        { _id: 'h1-m5', name: 'Gulab Jamun (2 pcs)', price: 30, category: 'Dessert' },
    ];

    useEffect(() => {
        const fetchMenu = async () => {
            setLoading(true);
            setError(null);
            if (!selectedHotel || !selectedHotel.id) {
                setError('No hotel selected.');
                setLoading(false);
                return;
            }

            try {
                const response = await axios.get(`${apiBaseUrl}/api/menu/${selectedHotel.id}`);

                if (response.data && response.data.length > 0) {
                    setMenuItems(response.data);
                } else {
                    setMenuItems(mockMenuItems);
                    setError('Using fallback data. API returned no items.');
                }
                setLoading(false);
            } catch (err) {
                console.error(`Error fetching menu for ${selectedHotel.name}:`, err);
                setMenuItems(mockMenuItems);
                setError('Using fallback data. Failed to connect to menu API. Check backend routes.');
                setLoading(false);
            }
        };
        fetchMenu();
    }, [apiBaseUrl, selectedHotel]);

    // --- Cart Management Functions ---
    const handleQuantityChange = (item, action) => {
        setCart(prevCart => {
            const existingItem = prevCart.find(i => i._id === item._id);
            let newQuantity;

            if (action === 'ADD') {
                newQuantity = existingItem ? existingItem.quantity + 1 : 1;
            } else if (action === 'REMOVE') {
                newQuantity = existingItem ? existingItem.quantity - 1 : 0;
            } else if (action === 'SET_TO_ONE') {
                newQuantity = 1;
            } else {
                return prevCart;
            }

            newQuantity = Math.max(0, newQuantity);

            if (existingItem) {
                if (newQuantity === 0) {
                    return prevCart.filter(i => i._id !== item._id);
                }
                return prevCart.map(i =>
                    i._id === item._id ? { ...i, quantity: newQuantity } : i
                );
            } else if (newQuantity > 0) {
                return [...prevCart, {
                    _id: item._id,
                    name: item.name,
                    price: item.price,
                    quantity: newQuantity,
                    menuItemId: item._id
                }];
            }
            return prevCart;
        });
    };

    const getItemQuantity = (itemId) => {
        const item = cart.find(i => i._id === itemId);
        return item ? item.quantity : 0;
    };

    const calculateTotal = () => {
        return cart.reduce((total, item) => total + item.price * item.quantity, 0);
    };

    // --- Order Submission ---

    const handlePlaceOrder = async () => {
        if (cart.length === 0) {
            setSubmitError('Your cart is empty. Please add items before ordering.');
            return;
        }

        const totalPrice = calculateTotal();

        const itemsPayload = cart.map(item => ({
            menuItemId: item._id,
            quantity: item.quantity,
            name: item.name, // Required for Mongoose validation in your backend
        }));

        setIsSubmitting(true);
        setSubmitError(null);

        try {
            const response = await axios.post(`${apiBaseUrl}/api/orders`, {
                hotelId: selectedHotel.id,
                items: itemsPayload,
                seatsBooked: seatsToReserve,
                totalPrice: totalPrice,
            });

            // Pass the details to the parent App component to switch views
            handlePlaceOrderSuccess(response.data);

        } catch (err) {
            console.error("Order submission failed:", err);
            const message = err.response?.data?.message || 'Order failed. Please check backend server status.';
            setSubmitError(message);
            setIsSubmitting(false);
        }
    };

    if (loading) return (
        <div className="flex flex-col items-center justify-center min-h-[60vh] animate-fade-in">
            <div className="w-16 h-16 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin mb-4"></div>
            <p className="text-2xl font-bold text-indigo-700 animate-pulse">Loading delicious menu...</p>
        </div>
    );

    const groupedItems = menuItems.reduce((acc, item) => {
        const category = item.category || 'Other';
        if (!acc[category]) {
            acc[category] = [];
        }
        acc[category].push(item);
        return acc;
    }, {});

    const totalAmount = calculateTotal();
    const isCartEmpty = cart.length === 0;

    return (
        <div className="max-w-7xl mx-auto px-4 py-8 animate-fade-in">

            {/* Header Section */}
            <div className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <button
                        onClick={handleBackToHome}
                        className="flex items-center text-gray-600 hover:text-orange-600 transition-colors mb-3 group font-semibold"
                    >
                        <ArrowLeft className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform" />
                        Back to Hotels
                    </button>
                    <h2 className="text-4xl font-black gradient-text-food flex items-center mb-2">
                        <Utensils className="w-10 h-10 mr-3 text-orange-600" />
                        Menu for {selectedHotel?.name || '...'} 🍽️
                    </h2>
                    <p className="text-gray-600 mt-1 font-medium">Order your favorite college canteen food!</p>
                </div>
            </div>

            {/* Error Messages */}
            {error && (
                <div className="mb-8 glass-effect bg-gradient-to-r from-yellow-50/80 to-orange-50/80 border border-yellow-200/50 text-yellow-800 px-6 py-4 rounded-xl text-sm font-semibold shadow-modern animate-fade-in flex items-center">
                    <AlertTriangle className="w-5 h-5 mr-3 flex-shrink-0 text-yellow-600" />
                    <span>{error}</span>
                </div>
            )}
            {submitError && (
                <div className="mb-8 glass-effect bg-gradient-to-r from-red-50/80 to-pink-50/80 border border-red-200/50 text-red-700 px-6 py-4 rounded-xl font-semibold shadow-modern animate-fade-in flex items-center">
                    <AlertTriangle className="w-5 h-5 mr-3 flex-shrink-0 text-red-500" />
                    <span>{submitError}</span>
                </div>
            )}

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                {/* Menu Items Column */}
                <div className="lg:col-span-2 space-y-8">
                    {Object.keys(groupedItems).map(category => (
                        <div key={category} className="glass-effect rounded-2xl shadow-modern border border-white/30 overflow-hidden card-modern">
                            <div className="bg-gradient-to-r from-orange-50/80 to-amber-50/80 backdrop-blur-sm px-6 py-4 border-b border-gray-200/50">
                                <h3 className="text-lg font-black text-gray-800 uppercase tracking-wider flex items-center gap-2">
                                    <span>{category === 'Breakfast' ? '🌅' : category === 'Snacks' ? '🍟' : category === 'Indian' ? '🍛' : category === 'Drinks' ? '🥤' : category === 'Dessert' ? '🍰' : '🍽️'}</span>
                                    {category}
                                </h3>
                            </div>
                            <div className="divide-y divide-gray-100/50 bg-white/40 backdrop-blur-sm">
                                {groupedItems[category].map(item => {
                                    const currentQuantity = getItemQuantity(item._id);

                                    return (
                                        <div key={item._id} className="p-6 flex items-center justify-between hover:bg-white/60 transition-all duration-300 group">
                                            <div className="flex-grow pr-4">
                                                <h4 className="font-black text-gray-900 text-lg mb-1 group-hover:gradient-text transition-all duration-300">{item.name}</h4>
                                                <p className="text-green-600 font-black text-lg">₹{item.price.toFixed(2)}</p>
                                            </div>

                                            {/* Quantity Controls */}
                                            <div className="flex items-center bg-white/80 backdrop-blur-sm rounded-xl border border-gray-200/50 shadow-sm">
                                                {currentQuantity > 0 ? (
                                                    <>
                                                        <button
                                                            onClick={() => handleQuantityChange(item, 'REMOVE')}
                                                            className="p-2.5 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-l-xl transition-all duration-300"
                                                        >
                                                            <Minus className="w-4 h-4" />
                                                        </button>
                                                        <span className="w-10 text-center font-black text-gray-900">{currentQuantity}</span>
                                                        <button
                                                            onClick={() => handleQuantityChange(item, 'ADD')}
                                                            className="p-2.5 text-gray-500 hover:text-green-600 hover:bg-green-50 rounded-r-xl transition-all duration-300"
                                                        >
                                                            <Plus className="w-4 h-4" />
                                                        </button>
                                                    </>
                                                ) : (
                                                    <button
                                                        onClick={() => handleQuantityChange(item, 'SET_TO_ONE')}
                                                        className="px-3 py-1.5 text-sm font-semibold text-orange-600 hover:bg-orange-50 rounded-lg transition-all duration-300 flex items-center shadow-sm hover:shadow-md"
                                                    >
                                                        Add <Plus className="w-3 h-3 ml-1" />
                                                    </button>
                                                )}
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Order Summary Sidebar */}
                <div className="lg:col-span-1">
                    <div className="sticky top-24 glass-effect rounded-2xl shadow-modern border border-white/30 overflow-hidden card-modern">
                        <div className="bg-gradient-to-r from-orange-600 via-red-600 to-amber-600 px-6 py-5 text-white relative overflow-hidden">
                            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNGRkYiIGZpbGwtb3BhY2l0eT0iMC4xIj48Y2lyY2xlIGN4PSIzMCIgY3k9IjMwIiByPSIyMCIvPjwvZz48L2c+PC9zdmc+')] opacity-20"></div>
                            <div className="relative z-10 flex items-center space-x-2">
                                <ShoppingCart className="w-6 h-6" />
                                <h3 className="text-lg font-black uppercase tracking-wide">Your Order</h3>
                            </div>
                        </div>

                        <div className="p-6 bg-white/40 backdrop-blur-sm">
                            {/* Cart Items List */}
                            <div className="space-y-4 mb-6 max-h-[40vh] overflow-y-auto pr-2 custom-scrollbar">
                                {cart.length === 0 ? (
                                    <div className="text-center py-8 text-gray-400">
                                        <div className="bg-white/60 backdrop-blur-sm w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3 shadow-sm">
                                            <ShoppingCart className="w-8 h-8 text-gray-300" />
                                        </div>
                                        <p className="text-sm font-semibold">Your cart is empty.</p>
                                        <p className="text-xs mt-1 font-medium">Add some delicious food!</p>
                                    </div>
                                ) : (
                                    cart.map(item => (
                                        <div key={item._id} className="flex justify-between items-center glass-effect bg-white/60 backdrop-blur-sm p-4 rounded-xl border border-white/30 shadow-sm hover:shadow-md transition-all duration-300">
                                            <div className="flex-1">
                                                <p className="font-black text-gray-900 text-sm mb-1">{item.name}</p>
                                                <div className="flex items-center text-xs text-gray-600 mt-1">
                                                    <span className="bg-white/80 backdrop-blur-sm px-3 py-1 rounded-full border border-gray-200/50 font-bold">Qty: {item.quantity}</span>
                                                </div>
                                            </div>
                                            <p className="font-black text-indigo-600 text-base">₹{(item.price * item.quantity).toFixed(2)}</p>
                                        </div>
                                    ))
                                )}
                            </div>

                            {/* Seats Reservation */}
                            <div className="mb-6 pt-6 border-t border-gray-200/50">
                                <label htmlFor="seats" className="block text-gray-700 font-black mb-2 text-sm flex items-center">
                                    <Clock className="w-4 h-4 mr-2 text-indigo-600" />
                                    Seats to Reserve
                                </label>
                                <div className="relative">
                                    <input
                                        id="seats"
                                        type="number"
                                        min="1"
                                        value={seatsToReserve}
                                        onChange={(e) => setSeatsToReserve(Math.max(1, parseInt(e.target.value) || 1))}
                                        className="block w-full pl-4 pr-4 py-2 border border-gray-200 rounded-lg leading-5 bg-white/80 backdrop-blur-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500/50 focus:border-orange-500 sm:text-sm transition-all duration-200 font-semibold text-center shadow-sm hover:shadow-md"
                                        required
                                    />
                                </div>
                            </div>

                            {/* Total Price */}
                            <div className="flex justify-between items-center mb-6 glass-effect bg-gradient-to-r from-orange-50/80 to-amber-50/80 backdrop-blur-sm p-5 rounded-xl border border-white/30 shadow-modern">
                                <span className="text-gray-700 font-bold">Total Amount</span>
                                <span className="text-3xl font-black gradient-text-food">₹{totalAmount.toFixed(2)}</span>
                            </div>

                            {/* Place Order Button */}
                            <button
                                onClick={handlePlaceOrder}
                                disabled={isCartEmpty || isSubmitting}
                                className={`w-full py-2.5 px-4 rounded-lg font-semibold text-white shadow-md transition-all duration-300 transform hover:-translate-y-0.5 active:scale-[0.98] flex items-center justify-center space-x-2 btn-modern text-sm ${isCartEmpty || isSubmitting
                                        ? 'bg-gray-400 cursor-not-allowed shadow-none'
                                        : 'bg-gradient-to-r from-green-600 via-emerald-600 to-teal-600 hover:from-green-700 hover:via-emerald-700 hover:to-teal-700 hover:shadow-lg'
                                    }`}
                            >
                                {isSubmitting ? (
                                    <>
                                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                        <span>Placing Order...</span>
                                    </>
                                ) : (
                                    <>
                                        <span>Confirm Order</span>
                                        <CheckCircle className="w-5 h-5" />
                                    </>
                                )}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MenuPage;
