import React, { useRef, useEffect } from 'react';
import { CheckCircle, Home, Receipt, CreditCard, Clock, Utensils } from 'lucide-react';

const ConfirmationPage = ({ details, selectedHotel, handleBackToHome }) => {
    const formRef = useRef();

    useEffect(() => {
        const script = document.createElement('script');
        script.src = 'https://checkout.razorpay.com/v1/payment-button.js';
        script.setAttribute('data-payment_button_id', 'pl_Pm8h0YqsfiU6CB');
        script.async = true;
        formRef.current.appendChild(script);
    }, []);

    if (!details || !details.orderId) {
        return (
            <div className="min-h-[60vh] flex items-center justify-center p-4 animate-fade-in">
                <div className="max-w-xl w-full glass-effect rounded-3xl shadow-modern p-8 text-center border border-red-200/50">
                    <div className="w-20 h-20 bg-gradient-to-br from-red-50 to-rose-50 rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm border border-red-200/50">
                        <Receipt className="w-10 h-10 text-red-500" />
                    </div>
                    <h3 className="text-3xl font-black text-gray-900 mb-4">Order Status Unknown</h3>
                    <p className="text-gray-600 mb-8 text-lg font-medium">There was an issue retrieving the order details. Please check your backend logs.</p>
                    <button
                        onClick={handleBackToHome}
                        className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-4 rounded-xl font-black hover:from-indigo-700 hover:to-purple-700 transition-all duration-300 transform hover:-translate-y-0.5 active:scale-95 shadow-lg hover:shadow-xl flex items-center justify-center space-x-2 btn-modern"
                    >
                        <Home className="w-5 h-5" />
                        <span>Return to Home</span>
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-[80vh] flex items-center justify-center p-4 animate-fade-in">
            <div className="max-w-2xl w-full">
                <div className="glass-effect rounded-3xl shadow-modern overflow-hidden border border-white/30 card-modern">
                    {/* Success Header */}
                    <div className="bg-gradient-to-br from-green-500 via-emerald-600 to-teal-600 p-8 text-center text-white relative overflow-hidden">
                        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNGRkYiIGZpbGwtb3BhY2l0eT0iMC4xIj48Y2lyY2xlIGN4PSIzMCIgY3k9IjMwIiByPSIyMCIvPjwvZz48L2c+PC9zdmc+')] opacity-20"></div>
                        <div className="relative z-10">
                            <div className="w-24 h-24 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center mx-auto mb-6 animate-bounce-subtle border-2 border-white/30 shadow-lg">
                                <CheckCircle className="w-12 h-12 text-white" />
                            </div>
                            <h2 className="text-4xl font-black mb-2 tracking-tight">Order Confirmed!</h2>
                            <p className="text-green-50 text-lg font-semibold">Get ready for a delicious meal!</p>
                        </div>
                    </div>

                    <div className="p-8 bg-white/40 backdrop-blur-sm">
                        <p className="text-gray-700 text-center mb-8 text-lg font-semibold">
                            Your tiffin pre-order and seat reservation have been successfully placed with <span className="font-black gradient-text">{selectedHotel?.name}</span>.
                        </p>

                        {/* Order Details Card */}
                        <div className="glass-effect bg-gradient-to-r from-indigo-50/80 to-purple-50/80 backdrop-blur-sm rounded-2xl p-6 mb-8 border border-white/30 shadow-modern">
                            <h3 className="text-sm font-black text-gray-600 uppercase tracking-wider mb-4 flex items-center">
                                <Receipt className="w-4 h-4 mr-2 text-indigo-600" />
                                Confirmation Details
                            </h3>

                            <div className="space-y-3">
                                <div className="flex justify-between items-center glass-effect bg-white/60 backdrop-blur-sm p-4 rounded-xl shadow-sm border border-white/30">
                                    <span className="text-gray-700 font-bold">Order ID</span>
                                    <span className="font-mono font-black text-indigo-600 bg-indigo-50/80 backdrop-blur-sm px-4 py-2 rounded-lg border border-indigo-200/50">{details.orderId}</span>
                                </div>
                                <div className="flex justify-between items-center glass-effect bg-white/60 backdrop-blur-sm p-4 rounded-xl shadow-sm border border-white/30">
                                    <span className="text-gray-700 font-bold flex items-center">
                                        <CreditCard className="w-4 h-4 mr-2 text-gray-500" />
                                        Total Amount
                                    </span>
                                    <span className="font-black text-green-600 text-xl">₹{details.totalPrice?.toFixed(2) || 'N/A'}</span>
                                </div>
                                <div className="flex justify-between items-center glass-effect bg-white/60 backdrop-blur-sm p-4 rounded-xl shadow-sm border border-white/30">
                                    <span className="text-gray-700 font-bold flex items-center">
                                        <Utensils className="w-4 h-4 mr-2 text-gray-500" />
                                        Seats Reserved
                                    </span>
                                    <span className="font-black text-gray-900 bg-gray-100/80 backdrop-blur-sm px-4 py-2 rounded-lg border border-gray-200/50">{details.seatsBooked || 'N/A'}</span>
                                </div>
                            </div>
                        </div>

                        {/* Payment Section */}
                        <div className="text-center mb-8">
                            <p className="text-sm text-gray-500 mb-4">Complete your payment securely with Razorpay</p>
                            <div className="flex justify-center">
                                <form ref={formRef} className="transform hover:scale-105 transition-transform duration-300"></form>
                            </div>
                        </div>

                        <button
                            onClick={handleBackToHome}
                            className="w-full bg-gradient-to-r from-gray-900 to-gray-800 text-white py-2.5 px-4 rounded-lg font-semibold hover:from-gray-800 hover:to-gray-700 transition-all duration-300 transform hover:-translate-y-0.5 active:scale-[0.98] shadow-md hover:shadow-lg flex items-center justify-center space-x-2 btn-modern text-sm"
                        >
                            <Home className="w-5 h-5" />
                            <span>Return to Home</span>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ConfirmationPage;
