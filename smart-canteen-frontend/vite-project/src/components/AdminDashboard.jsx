// smart-canteen-frontend/src/components/AdminDashboard.jsx

import React, { useState, useEffect } from 'react';
import axios from 'axios';

const AdminDashboard = ({ apiBaseUrl }) => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                // IMPORTANT: We include the 'role: admin' header for mock authentication
                const response = await axios.get(`${apiBaseUrl}/api/admin/orders`, {
                    headers: {
                        'Role': 'admin' // Mock Admin login check
                    }
                });
                setOrders(response.data);
                setLoading(false);
            } catch (err) {
                setError('Failed to fetch orders. Ensure backend is running and correct headers are sent.');
                setLoading(false);
            }
        };
        fetchOrders();
    }, [apiBaseUrl]);

    if (loading) return <p className="text-center mt-8">Loading pending orders...</p>;
    if (error) return <p className="text-center text-red-500 mt-8">ERROR: {error}</p>;

    return (
        <div className="p-6 bg-white shadow-xl rounded-lg">
            <h1 className="text-3xl font-bold text-red-700 mb-6 border-b pb-3">Canteen Admin Dashboard</h1>
            
            {orders.length === 0 ? (
                <p className="text-xl text-gray-500">No pending orders or reservations at this time.</p>
            ) : (
                <>
                    <h2 className="text-2xl font-semibold mb-4">Pending Orders ({orders.length})</h2>
                    {orders.map((order) => (
                        <div key={order._id} className="bg-gray-100 p-4 rounded-md mb-4 border border-gray-200">
                            <p className="font-bold text-lg text-blue-800">Order ID: {order._id.slice(-6)}</p>
                            <p>Seats Reserved: <span className="font-semibold">{order.seatsBooked}</span></p>
                            <p>Total: <span className="font-semibold">₹{order.totalPrice.toFixed(2)}</span></p>
                            <p className="mt-2 font-medium">Items:</p>
                            <ul className="list-disc ml-6 text-sm">
                                {order.items.map((item, index) => (
                                    <li key={index}>{item.name || item.menuItemId?.name} (x{item.quantity})</li>
                                ))}
                            </ul>
                            <p className="text-xs text-gray-500 mt-2">Time: {new Date(order.orderDate).toLocaleTimeString()}</p>
                            {/* In a real app, you would add a button here to update status (e.g., "Mark Ready") */}
                        </div>
                    ))}
                </>
            )}
        </div>
    );
};

export default AdminDashboard;