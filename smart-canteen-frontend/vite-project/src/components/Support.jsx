import React, { useState } from 'react';
import { HelpCircle, ChevronDown, ChevronUp, MessageCircle, FileText, AlertCircle } from 'lucide-react';

const FaqItem = ({ question, answer, isOpen, onClick }) => {
    return (
        <div className="border border-gray-200 rounded-xl overflow-hidden mb-4 transition-all duration-300 hover:shadow-md bg-white">
            <button
                className="w-full px-6 py-4 text-left flex justify-between items-center focus:outline-none bg-white hover:bg-gray-50 transition-colors"
                onClick={onClick}
            >
                <span className="font-bold text-gray-800 text-lg">{question}</span>
                {isOpen ? (
                    <ChevronUp className="w-5 h-5 text-indigo-600" />
                ) : (
                    <ChevronDown className="w-5 h-5 text-gray-400" />
                )}
            </button>
            <div
                className={`transition-all duration-300 ease-in-out overflow-hidden ${isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                    }`}
            >
                <div className="px-6 py-4 bg-gray-50 text-gray-600 leading-relaxed border-t border-gray-100">
                    {answer}
                </div>
            </div>
        </div>
    );
};

const Support = () => {
    const [openIndex, setOpenIndex] = useState(0);

    const faqs = [
        {
            question: "How do I place an order?",
            answer: "Simply browse the menu, add items to your cart, and proceed to checkout. You can review your order before confirming payment."
        },
        {
            question: "Can I cancel my order?",
            answer: "Orders can be cancelled within 5 minutes of placing them. After that, preparation begins and cancellation is no longer possible."
        },
        {
            question: "What payment methods are accepted?",
            answer: "We accept all major credit/debit cards, UPI, and net banking through our secure Razorpay integration."
        },
        {
            question: "How do I track my order status?",
            answer: "You can track your order in real-time from the 'My Orders' section. We'll also notify you when your food is ready for pickup."
        },
        {
            question: "Is there a refund policy?",
            answer: "Refunds are processed for cancelled orders (within the time limit) or if the canteen is unable to fulfill your order. Refunds typically take 3-5 business days."
        }
    ];

    return (
        <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">

                {/* Header Section */}
                <div className="text-center mb-16 animate-fade-in">
                    <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-indigo-100 text-indigo-600 mb-6 animate-bounce-subtle">
                        <HelpCircle className="w-10 h-10" />
                    </div>
                    <h1 className="text-4xl md:text-5xl font-black text-gray-900 mb-4 tracking-tight">
                        Help & <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">Support</span>
                    </h1>
                    <p className="text-xl text-gray-600 max-w-2xl mx-auto font-light">
                        Find answers to common questions or get in touch with our support team.
                    </p>
                </div>

                {/* Quick Actions Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow text-center group cursor-pointer">
                        <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                            <FileText className="w-6 h-6" />
                        </div>
                        <h3 className="font-bold text-gray-900 mb-2">User Guide</h3>
                        <p className="text-sm text-gray-500">Learn how to use the platform effectively.</p>
                    </div>

                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow text-center group cursor-pointer">
                        <div className="w-12 h-12 bg-purple-50 text-purple-600 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                            <AlertCircle className="w-6 h-6" />
                        </div>
                        <h3 className="font-bold text-gray-900 mb-2">Report Issue</h3>
                        <p className="text-sm text-gray-500">Facing a technical problem? Let us know.</p>
                    </div>

                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow text-center group cursor-pointer">
                        <div className="w-12 h-12 bg-green-50 text-green-600 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                            <MessageCircle className="w-6 h-6" />
                        </div>
                        <h3 className="font-bold text-gray-900 mb-2">Live Chat</h3>
                        <p className="text-sm text-gray-500">Chat with our support team instantly.</p>
                    </div>
                </div>

                {/* FAQ Section */}
                <div className="bg-white rounded-3xl shadow-elegant p-8 md:p-10 border border-gray-100 animate-slide-up">
                    <h2 className="text-2xl font-bold text-gray-900 mb-8 flex items-center">
                        <span className="w-2 h-8 bg-indigo-600 rounded-full mr-3"></span>
                        Frequently Asked Questions
                    </h2>

                    <div className="space-y-2">
                        {faqs.map((faq, index) => (
                            <FaqItem
                                key={index}
                                question={faq.question}
                                answer={faq.answer}
                                isOpen={openIndex === index}
                                onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
                            />
                        ))}
                    </div>
                </div>

                {/* Contact Footer */}
                <div className="mt-12 text-center bg-indigo-900 rounded-3xl p-8 md:p-12 text-white relative overflow-hidden shadow-xl">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full -mr-16 -mt-16 blur-3xl"></div>
                    <div className="absolute bottom-0 left-0 w-40 h-40 bg-white opacity-5 rounded-full -ml-10 -mb-10 blur-2xl"></div>

                    <div className="relative z-10">
                        <h3 className="text-2xl font-bold mb-4">Still need help?</h3>
                        <p className="text-indigo-200 mb-8 max-w-xl mx-auto">
                            Can't find the answer you're looking for? Please chat to our friendly team.
                        </p>
                        <a
                            href="mailto:tiffinontime@support.com"
                            className="inline-flex items-center justify-center px-8 py-3 border border-transparent text-base font-bold rounded-xl text-indigo-900 bg-white hover:bg-gray-50 transition-colors shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                        >
                            Contact Support
                        </a>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default Support;
