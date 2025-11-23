import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { LayoutDashboard, ShoppingBag, DollarSign, Clock, CheckCircle, Package, X, Eye, RefreshCw } from 'lucide-react';

const AdminDashboard = ({ apiBaseUrl, userRole, onLogout }) => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [updatingOrderId, setUpdatingOrderId] = useState(null);
    const [selectedOrderItems, setSelectedOrderItems] = useState(null);
    const [showModal, setShowModal] = useState(false);

    const fetchOrders = async () => {
        try {
            const response = await axios.get(`${apiBaseUrl}/api/admin/orders`, {
                headers: {
                    'Role': 'admin'
                }
            });
            setOrders(response.data);
            setLoading(false);
        } catch (err) {
            setError('Failed to fetch orders. Ensure backend is running and correct headers are sent.');
            setLoading(false);
        }
    };

    useEffect(() => {
        // Check if user is admin
        if (userRole !== 'admin') {
            onLogout(); // Redirect to login if not admin
            return;
        }

        fetchOrders();

        // Set up real-time polling every 30 seconds
        const interval = setInterval(fetchOrders, 30000);

        return () => clearInterval(interval);
    }, [apiBaseUrl, userRole, onLogout]);

    const updateOrderStatus = async (orderId, newStatus) => {
        setUpdatingOrderId(orderId);
        try {
            await axios.put(`${apiBaseUrl}/api/admin/orders/${orderId}/status`, {
                status: newStatus
            }, {
                headers: {
                    'Role': 'admin'
                }
            });
            // Refresh orders after update
            await fetchOrders();
        } catch (err) {
            setError('Failed to update order status. Please try again.');
        } finally {
            setUpdatingOrderId(null);
        }
    };

    const totalOrders = orders.length;
    const totalRevenue = orders.reduce((sum, order) => sum + order.totalPrice, 0);

    const getStatusBadgeClass = (status) => {
        switch (status) {
            case 'Pending':
                return 'bg-yellow-100 text-yellow-800 border-yellow-200';
            case 'Ready':
                return 'bg-green-100 text-green-800 border-green-200';
            case 'Completed':
                return 'bg-blue-100 text-blue-800 border-blue-200';
            default:
                return 'bg-gray-100 text-gray-800 border-gray-200';
        }
    };

    const handleViewDetails = (order) => {
        setSelectedOrderItems(order.items);
        setShowModal(true);
    };

    const closeModal = () => {
        setShowModal(false);
        setSelectedOrderItems(null);
    };

    if (loading) return (
        <div className="flex flex-col items-center justify-center min-h-[60vh] animate-fade-in">
            <div className="w-16 h-16 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin mb-4"></div>
            <p className="text-xl font-semibold text-gray-600">Loading Dashboard...</p>
        </div>
    );

    if (error) return (
        <div className="max-w-4xl mx-auto mt-8 px-4">
            <div className="bg-red-50 border border-red-200 text-red-700 px-6 py-4 rounded-xl flex items-center shadow-sm">
                <X className="w-6 h-6 mr-3" />
                <span>{error}</span>
            </div>
        </div>
    );

    return (
        <div className="max-w-7xl mx-auto px-4 py-8 animate-fade-in">

            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900 flex items-center">
                        <LayoutDashboard className="w-8 h-8 mr-3 text-indigo-600" />
                        Admin Dashboard
                    </h1>
                    <p className="text-gray-500 mt-1">Manage orders and view revenue statistics</p>
                </div>
                <button
                    onClick={fetchOrders}
                    className="flex items-center justify-center px-4 py-2 bg-white border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors shadow-sm"
                >
                    <RefreshCw className="w-4 h-4 mr-2" />
                    Refresh Data
                </button>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl p-6 text-white shadow-lg transform hover:-translate-y-1 transition-transform duration-300">
                    <div className="flex justify-between items-start">
                        <div>
                            <p className="text-indigo-100 font-medium mb-1">Total Orders</p>
                            <h3 className="text-4xl font-bold">{totalOrders}</h3>
                        </div>
                        <div className="bg-white/20 p-3 rounded-xl">
                            <ShoppingBag className="w-8 h-8 text-white" />
                        </div>
                    </div>
                </div>

                <div className="bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl p-6 text-white shadow-lg transform hover:-translate-y-1 transition-transform duration-300">
                    <div className="flex justify-between items-start">
                        <div>
                            <p className="text-emerald-100 font-medium mb-1">Total Revenue</p>
                            <h3 className="text-4xl font-bold">₹{totalRevenue.toFixed(2)}</h3>
                        </div>
                        <div className="bg-white/20 p-3 rounded-xl">
                            <DollarSign className="w-8 h-8 text-white" />
                        </div>
                    </div>
                </div>
            </div>

            {/* Order Management Table */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="px-6 py-4 border-b border-gray-100 bg-gray-50 flex justify-between items-center">
                    <h2 className="text-lg font-bold text-gray-800">Recent Orders</h2>
                </div>

                {orders.length === 0 ? (
                    <div className="text-center py-12">
                        <div className="bg-gray-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3">
                            <Package className="w-8 h-8 text-gray-300" />
                        </div>
                        <p className="text-gray-500">No orders found.</p>
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-gray-50 text-gray-600 text-sm uppercase tracking-wider">
                                    <th className="px-6 py-4 font-semibold">Order ID</th>
                                    <th className="px-6 py-4 font-semibold">Customer</th>
                                    <th className="px-6 py-4 font-semibold">Items</th>
                                    <th className="px-6 py-4 font-semibold">Amount</th>
                                    <th className="px-6 py-4 font-semibold">Status</th>
                                    <th className="px-6 py-4 font-semibold">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {orders.map((order) => (
                                    <tr key={order._id} className="hover:bg-gray-50 transition-colors">
                                        <td className="px-6 py-4 text-sm font-mono text-gray-500">#{order._id.slice(-6)}</td>
                                        <td className="px-6 py-4 text-sm font-medium text-gray-900">{order.userId}</td>
                                        <td className="px-6 py-4">
                                            <button
                                                onClick={() => handleViewDetails(order)}
                                                className="flex items-center text-indigo-600 hover:text-indigo-800 text-sm font-medium transition-colors"
                                            >
                                                <Eye className="w-4 h-4 mr-1" />
                                                View Items
                                            </button>
                                        </td>
                                        <td className="px-6 py-4 text-sm font-bold text-gray-900">₹{order.totalPrice.toFixed(2)}</td>
                                        <td className="px-6 py-4">
                                            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getStatusBadgeClass(order.status)}`}>
                                                {order.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center space-x-2">
                                                {order.status === 'Pending' && (
                                                    <button
                                                        onClick={() => updateOrderStatus(order._id, 'Ready')}
                                                        disabled={updatingOrderId === order._id}
                                                        className="inline-flex items-center px-3 py-1.5 bg-yellow-100 text-yellow-700 hover:bg-yellow-200 rounded-lg text-xs font-bold transition-colors disabled:opacity-50"
                                                    >
                                                        {updatingOrderId === order._id ? (
                                                            <div className="w-3 h-3 border-2 border-current border-t-transparent rounded-full animate-spin mr-1"></div>
                                                        ) : (
                                                            <Clock className="w-3 h-3 mr-1" />
                                                        )}
                                                        Mark Ready
                                                    </button>
                                                )}
                                                {order.status === 'Ready' && (
                                                    <button
                                                        onClick={() => updateOrderStatus(order._id, 'Completed')}
                                                        disabled={updatingOrderId === order._id}
                                                        className="inline-flex items-center px-3 py-1.5 bg-green-100 text-green-700 hover:bg-green-200 rounded-lg text-xs font-bold transition-colors disabled:opacity-50"
                                                    >
                                                        {updatingOrderId === order._id ? (
                                                            <div className="w-3 h-3 border-2 border-current border-t-transparent rounded-full animate-spin mr-1"></div>
                                                        ) : (
                                                            <CheckCircle className="w-3 h-3 mr-1" />
                                                        )}
                                                        Mark Done
                                                    </button>
                                                )}
                                                {order.status === 'Completed' && (
                                                    <span className="text-gray-400 text-xs italic">No actions</span>
                                                )}
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>

            {/* Custom Modal for Order Items */}
            {showModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in">
                    <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden animate-scale-up">
                        <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-gray-50">
                            <h3 className="text-lg font-bold text-gray-900">Order Items</h3>
                            <button
                                onClick={closeModal}
                                className="text-gray-400 hover:text-gray-600 transition-colors p-1 rounded-full hover:bg-gray-200"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>
                        <div className="p-6 max-h-[60vh] overflow-y-auto">
                            {selectedOrderItems && selectedOrderItems.length > 0 ? (
                                <ul className="space-y-3">
                                    {selectedOrderItems.map((item, index) => (
                                        <li key={index} className="flex justify-between items-center bg-gray-50 p-3 rounded-xl border border-gray-100">
                                            <span className="font-medium text-gray-800">{item.name || item.menuItemId?.name}</span>
                                            <span className="bg-white px-2 py-1 rounded border border-gray-200 text-xs font-bold text-gray-600">x{item.quantity}</span>
                                        </li>
                                    ))}
                                </ul>
                            ) : (
                                <p className="text-gray-500 text-center italic">No items found.</p>
                            )}
                        </div>
                        <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex justify-end">
                            <button
                                onClick={closeModal}
                                className="px-4 py-2 bg-white border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-50 transition-colors shadow-sm"
                            >
                                Close
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminDashboard;
