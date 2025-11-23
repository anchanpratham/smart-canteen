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
                <div className="max-w-xl w-full bg-white rounded-3xl shadow-elegant p-8 text-center border border-red-100">
                    <div className="w-20 h-20 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-6">
                        <Receipt className="w-10 h-10 text-red-500" />
                    </div>
                    <h3 className="text-3xl font-extrabold text-gray-900 mb-4">Order Status Unknown</h3>
                    <p className="text-gray-600 mb-8 text-lg">There was an issue retrieving the order details. Please check your backend logs.</p>
                    <button
                        onClick={handleBackToHome}
                        className="w-full bg-indigo-600 text-white py-4 rounded-xl font-bold hover:bg-indigo-700 transition-all duration-300 transform active:scale-95 shadow-lg hover:shadow-xl flex items-center justify-center space-x-2"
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
                <div className="bg-white rounded-3xl shadow-elegant overflow-hidden border border-gray-100">
                    {/* Success Header */}
                    <div className="bg-gradient-to-br from-green-500 to-emerald-600 p-8 text-center text-white relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
                        <div className="relative z-10">
                            <div className="w-24 h-24 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center mx-auto mb-6 animate-bounce-subtle">
                                <CheckCircle className="w-12 h-12 text-white" />
                            </div>
                            <h2 className="text-4xl font-black mb-2 tracking-tight">Order Confirmed!</h2>
                            <p className="text-green-50 text-lg font-medium">Get ready for a delicious meal!</p>
                        </div>
                    </div>

                    <div className="p-8">
                        <p className="text-gray-600 text-center mb-8 text-lg">
                            Your tiffin pre-order and seat reservation have been successfully placed with <span className="font-bold text-indigo-600">{selectedHotel?.name}</span>.
                        </p>

                        {/* Order Details Card */}
                        <div className="bg-gray-50 rounded-2xl p-6 mb-8 border border-gray-100">
                            <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4 flex items-center">
                                <Receipt className="w-4 h-4 mr-2" />
                                Confirmation Details
                            </h3>

                            <div className="space-y-3">
                                <div className="flex justify-between items-center bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                                    <span className="text-gray-600 font-medium">Order ID</span>
                                    <span className="font-mono font-bold text-indigo-600 bg-indigo-50 px-3 py-1 rounded-lg">{details.orderId}</span>
                                </div>
                                <div className="flex justify-between items-center bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                                    <span className="text-gray-600 font-medium flex items-center">
                                        <CreditCard className="w-4 h-4 mr-2 text-gray-400" />
                                        Total Amount
                                    </span>
                                    <span className="font-bold text-green-600 text-lg">₹{details.totalPrice?.toFixed(2) || 'N/A'}</span>
                                </div>
                                <div className="flex justify-between items-center bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                                    <span className="text-gray-600 font-medium flex items-center">
                                        <Utensils className="w-4 h-4 mr-2 text-gray-400" />
                                        Seats Reserved
                                    </span>
                                    <span className="font-bold text-gray-900 bg-gray-100 px-3 py-1 rounded-lg">{details.seatsBooked || 'N/A'}</span>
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
                            className="w-full bg-gray-900 text-white py-4 rounded-xl font-bold hover:bg-gray-800 transition-all duration-300 transform active:scale-[0.98] shadow-lg flex items-center justify-center space-x-2"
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
