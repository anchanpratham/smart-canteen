import React from 'react';
import { Users, Clock, Target, Award, User } from 'lucide-react';

const AboutUs = () => {
    return (
        <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">

                {/* Header Section */}
                <div className="text-center mb-16 animate-fade-in">
                    <h1 className="text-4xl md:text-5xl font-black text-gray-900 mb-4 tracking-tight">
                        About <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">TIFFIN ON TIME</span>
                    </h1>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto font-light">
                        Revolutionizing campus dining, one meal at a time.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">

                    {/* Origin Story Column */}
                    <div className="space-y-8 animate-slide-up" style={{ animationDelay: '0.1s' }}>
                        <div className="bg-white rounded-3xl shadow-elegant p-8 border border-gray-100 relative overflow-hidden group hover:shadow-2xl transition-all duration-300">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-50 rounded-bl-full -mr-8 -mt-8 transition-transform group-hover:scale-110"></div>
                            <div className="relative z-10">
                                <div className="flex items-center mb-6">
                                    <div className="p-3 bg-indigo-100 rounded-2xl text-indigo-600 mr-4">
                                        <Clock className="w-8 h-8" />
                                    </div>
                                    <h3 className="text-2xl font-bold text-gray-900">Origin Story</h3>
                                </div>
                                <p className="text-gray-600 leading-relaxed mb-6 text-lg">
                                    <span className="font-semibold text-indigo-700">TIFFIN ON TIME</span> was born from a simple yet frustrating problem faced by three engineering friends at <span className="font-medium text-gray-900">NMAM Institute of Technology, Nitte</span>.
                                </p>
                                <p className="text-gray-600 leading-relaxed">
                                    As busy students juggling classes, projects, and extracurricular activities, they often found themselves wasting precious time standing in long queues at the college canteen. The frustration of waiting for food when they could be studying or resting led them to brainstorm a solution.
                                </p>
                            </div>
                        </div>

                        {/* Founders Card */}
                        <div className="bg-gradient-to-br from-indigo-600 to-purple-700 rounded-3xl shadow-lg p-8 text-white relative overflow-hidden animate-slide-up" style={{ animationDelay: '0.2s' }}>
                            <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full -mr-16 -mt-16 blur-3xl"></div>
                            <div className="absolute bottom-0 left-0 w-48 h-48 bg-black opacity-10 rounded-full -ml-12 -mb-12 blur-2xl"></div>

                            <div className="relative z-10">
                                <div className="flex items-center mb-8">
                                    <div className="p-3 bg-white/20 backdrop-blur-sm rounded-2xl mr-4">
                                        <Users className="w-6 h-6 text-white" />
                                    </div>
                                    <h3 className="text-2xl font-bold">Meet the Founders</h3>
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                                    {[
                                        { name: "Pratham Anchan", role: "Co-Founder" },
                                        { name: "Abhiram Bhat", role: "Co-Founder" },
                                        { name: "Adithya R. Shetty", role: "Co-Founder" }
                                    ].map((founder, index) => (
                                        <div key={index} className="bg-white/10 backdrop-blur-md rounded-xl p-4 text-center hover:bg-white/20 transition-colors duration-300">
                                            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-3">
                                                <User className="w-6 h-6 text-white" />
                                            </div>
                                            <h4 className="font-bold text-sm mb-1">{founder.name}</h4>
                                            <p className="text-xs text-indigo-200">{founder.role}</p>
                                        </div>
                                    ))}
                                </div>

                                <p className="mt-8 text-indigo-100 text-sm italic border-t border-white/20 pt-4">
                                    "Together, they developed the SFW (Smart Food Web) project, transforming their idea into a reality that would benefit their entire college community."
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Mission Column */}
                    <div className="space-y-8 animate-slide-up" style={{ animationDelay: '0.3s' }}>
                        <div className="bg-white rounded-3xl shadow-elegant p-8 border border-gray-100 relative overflow-hidden group hover:shadow-2xl transition-all duration-300 h-full">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-green-50 rounded-bl-full -mr-8 -mt-8 transition-transform group-hover:scale-110"></div>
                            <div className="relative z-10">
                                <div className="flex items-center mb-6">
                                    <div className="p-3 bg-green-100 rounded-2xl text-green-600 mr-4">
                                        <Target className="w-8 h-8" />
                                    </div>
                                    <h3 className="text-2xl font-bold text-gray-900">Mission & Impact</h3>
                                </div>

                                <div className="space-y-6">
                                    <p className="text-gray-600 leading-relaxed text-lg">
                                        Our mission is to <span className="font-semibold text-green-700">revolutionize campus dining</span> by providing a seamless pre-ordering platform that ensures timely, convenient meals for students.
                                    </p>

                                    <div className="flex items-start">
                                        <div className="flex-shrink-0 mt-1">
                                            <div className="w-2 h-2 rounded-full bg-green-500"></div>
                                        </div>
                                        <p className="ml-4 text-gray-600">
                                            We understand that college life is demanding. Every minute saved from queues can be redirected towards academic success, personal growth, or simply enjoying student life.
                                        </p>
                                    </div>

                                    <div className="flex items-start">
                                        <div className="flex-shrink-0 mt-1">
                                            <div className="w-2 h-2 rounded-full bg-green-500"></div>
                                        </div>
                                        <p className="ml-4 text-gray-600">
                                            <span className="font-semibold text-gray-900">TIFFIN ON TIME</span> empowers students to take control of their dining experience. Whether you're preparing for exams or attending lectures, your favorite meals are ready when you are.
                                        </p>
                                    </div>

                                    <div className="bg-green-50 rounded-2xl p-6 mt-6 border border-green-100">
                                        <div className="flex items-center mb-3">
                                            <Award className="w-5 h-5 text-green-600 mr-2" />
                                            <h4 className="font-bold text-green-800">Our Promise</h4>
                                        </div>
                                        <p className="text-green-700 text-sm italic">
                                            "With TIFFIN ON TIME, good food is not just a meal—it's a promise of convenience, quality, and timely delivery that supports your academic journey."
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AboutUs;
