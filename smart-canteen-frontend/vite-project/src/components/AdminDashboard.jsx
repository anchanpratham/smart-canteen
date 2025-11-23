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
                    <h1 className="text-4xl font-black gradient-text flex items-center mb-2">
                        <LayoutDashboard className="w-10 h-10 mr-3 text-indigo-600" />
                        Admin Dashboard
                    </h1>
                    <p className="text-gray-600 mt-1 font-medium">Manage orders and view revenue statistics</p>
                </div>
                <button
                    onClick={fetchOrders}
                    className="flex items-center justify-center px-5 py-2.5 glass-effect bg-white/80 backdrop-blur-sm border border-white/30 rounded-xl text-gray-700 hover:bg-white/90 transition-all duration-300 shadow-sm hover:shadow-md font-semibold"
                >
                    <RefreshCw className="w-4 h-4 mr-2" />
                    Refresh Data
                </button>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div className="glass-effect bg-gradient-to-br from-indigo-500 via-purple-600 to-pink-600 rounded-2xl p-6 text-white shadow-modern transform hover:-translate-y-2 transition-all duration-500 card-modern border border-white/20 relative overflow-hidden">
                    <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNGRkYiIGZpbGwtb3BhY2l0eT0iMC4xIj48Y2lyY2xlIGN4PSIzMCIgY3k9IjMwIiByPSIyMCIvPjwvZz48L2c+PC9zdmc+')] opacity-20"></div>
                    <div className="relative z-10 flex justify-between items-start">
                        <div>
                            <p className="text-indigo-100 font-semibold mb-2 text-sm uppercase tracking-wide">Total Orders</p>
                            <h3 className="text-5xl font-black">{totalOrders}</h3>
                        </div>
                        <div className="bg-white/20 backdrop-blur-sm p-4 rounded-xl border border-white/30 shadow-lg">
                            <ShoppingBag className="w-8 h-8 text-white" />
                        </div>
                    </div>
                </div>

                <div className="glass-effect bg-gradient-to-br from-emerald-500 via-teal-600 to-cyan-600 rounded-2xl p-6 text-white shadow-modern transform hover:-translate-y-2 transition-all duration-500 card-modern border border-white/20 relative overflow-hidden">
                    <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNGRkYiIGZpbGwtb3BhY2l0eT0iMC4xIj48Y2lyY2xlIGN4PSIzMCIgY3k9IjMwIiByPSIyMCIvPjwvZz48L2c+PC9zdmc+')] opacity-20"></div>
                    <div className="relative z-10 flex justify-between items-start">
                        <div>
                            <p className="text-emerald-100 font-semibold mb-2 text-sm uppercase tracking-wide">Total Revenue</p>
                            <h3 className="text-5xl font-black">₹{totalRevenue.toFixed(2)}</h3>
                        </div>
                        <div className="bg-white/20 backdrop-blur-sm p-4 rounded-xl border border-white/30 shadow-lg">
                            <DollarSign className="w-8 h-8 text-white" />
                        </div>
                    </div>
                </div>
            </div>

            {/* Order Management Table */}
            <div className="glass-effect rounded-2xl shadow-modern border border-white/30 overflow-hidden card-modern">
                <div className="px-6 py-5 border-b border-gray-200/50 bg-gradient-to-r from-orange-50/80 to-amber-50/80 backdrop-blur-sm flex justify-between items-center">
                    <h2 className="text-lg font-black text-gray-800 uppercase tracking-wide">Recent Orders</h2>
                </div>

                {orders.length === 0 ? (
                    <div className="text-center py-12 bg-white/40 backdrop-blur-sm">
                        <div className="glass-effect bg-white/60 backdrop-blur-sm w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm">
                            <Package className="w-10 h-10 text-gray-300" />
                        </div>
                        <p className="text-gray-600 font-semibold">No orders found.</p>
                    </div>
                ) : (
                    <div className="overflow-x-auto bg-white/40 backdrop-blur-sm">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-gradient-to-r from-orange-50/50 to-amber-50/50 backdrop-blur-sm text-gray-700 text-sm uppercase tracking-wider border-b border-gray-200/50">
                                    <th className="px-6 py-4 font-black">Order ID</th>
                                    <th className="px-6 py-4 font-black">Customer</th>
                                    <th className="px-6 py-4 font-black">Items</th>
                                    <th className="px-6 py-4 font-black">Amount</th>
                                    <th className="px-6 py-4 font-black">Status</th>
                                    <th className="px-6 py-4 font-black">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100/50">
                                {orders.map((order) => (
                                    <tr key={order._id} className="hover:bg-white/60 transition-all duration-300">
                                        <td className="px-6 py-4 text-sm font-mono text-gray-600 font-bold">#{order._id.slice(-6)}</td>
                                        <td className="px-6 py-4 text-sm font-black text-gray-900">{order.userId}</td>
                                        <td className="px-6 py-4">
                                            <button
                                                onClick={() => handleViewDetails(order)}
                                                className="flex items-center text-orange-600 hover:text-orange-800 text-sm font-bold transition-all duration-300 hover:translate-x-1"
                                            >
                                                <Eye className="w-4 h-4 mr-1" />
                                                View Items
                                            </button>
                                        </td>
                                        <td className="px-6 py-4 text-sm font-black text-gray-900">₹{order.totalPrice.toFixed(2)}</td>
                                        <td className="px-6 py-4">
                                            <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-black border shadow-sm ${getStatusBadgeClass(order.status)}`}>
                                                {order.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center space-x-2">
                                                {order.status === 'Pending' && (
                                                    <button
                                                        onClick={() => updateOrderStatus(order._id, 'Ready')}
                                                        disabled={updatingOrderId === order._id}
                                                        className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-yellow-100 to-orange-100 text-yellow-700 hover:from-yellow-200 hover:to-orange-200 rounded-xl text-xs font-black transition-all duration-300 disabled:opacity-50 shadow-sm hover:shadow-md transform hover:-translate-y-0.5"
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
                                                        className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-green-100 to-emerald-100 text-green-700 hover:from-green-200 hover:to-emerald-200 rounded-xl text-xs font-black transition-all duration-300 disabled:opacity-50 shadow-sm hover:shadow-md transform hover:-translate-y-0.5"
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
                                                    <span className="text-gray-400 text-xs italic font-medium">No actions</span>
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
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md animate-fade-in">
                    <div className="glass-effect rounded-2xl shadow-modern w-full max-w-md overflow-hidden animate-slide-up border border-white/30">
                        <div className="px-6 py-5 border-b border-gray-200/50 flex justify-between items-center bg-gradient-to-r from-orange-50/80 to-amber-50/80 backdrop-blur-sm">
                            <h3 className="text-lg font-black text-gray-900">Order Items</h3>
                            <button
                                onClick={closeModal}
                                className="text-gray-400 hover:text-gray-600 transition-all duration-300 p-2 rounded-full hover:bg-white/60 shadow-sm hover:shadow-md"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>
                        <div className="p-6 max-h-[60vh] overflow-y-auto custom-scrollbar bg-white/40 backdrop-blur-sm">
                            {selectedOrderItems && selectedOrderItems.length > 0 ? (
                                <ul className="space-y-3">
                                    {selectedOrderItems.map((item, index) => (
                                        <li key={index} className="flex justify-between items-center glass-effect bg-white/60 backdrop-blur-sm p-4 rounded-xl border border-white/30 shadow-sm hover:shadow-md transition-all duration-300">
                                            <span className="font-black text-gray-800">{item.name || item.menuItemId?.name}</span>
                                            <span className="bg-white/80 backdrop-blur-sm px-3 py-1.5 rounded-full border border-gray-200/50 text-xs font-black text-gray-700 shadow-sm">x{item.quantity}</span>
                                        </li>
                                    ))}
                                </ul>
                            ) : (
                                <p className="text-gray-500 text-center italic font-medium">No items found.</p>
                            )}
                        </div>
                        <div className="px-6 py-4 bg-gradient-to-r from-orange-50/50 to-amber-50/50 backdrop-blur-sm border-t border-gray-200/50 flex justify-end">
                            <button
                                onClick={closeModal}
                                className="px-5 py-2.5 glass-effect bg-white/80 backdrop-blur-sm border border-white/30 rounded-xl text-gray-700 font-bold hover:bg-white/90 transition-all duration-300 shadow-sm hover:shadow-md"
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
