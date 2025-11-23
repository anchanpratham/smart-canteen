import React, { useState, useEffect } from 'react';
import axios from 'axios';

const AdminDashboard = ({ apiBaseUrl, userRole, onLogout }) => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [updatingOrderId, setUpdatingOrderId] = useState(null);
    const [selectedOrderItems, setSelectedOrderItems] = useState(null);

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
                return 'badge bg-warning text-dark';
            case 'Ready':
                return 'badge bg-success';
            case 'Completed':
                return 'badge bg-primary';
            default:
                return 'badge bg-secondary';
        }
    };

    const handleViewDetails = (order) => {
        setSelectedOrderItems(order.items);
    };

    if (loading) return <div className="container mt-5"><div className="text-center"><div className="spinner-border text-primary" role="status"><span className="visually-hidden">Loading...</span></div></div></div>;
    if (error) return <div className="container mt-5"><div className="alert alert-danger text-center" role="alert">{error}</div></div>;

    return (
        <div className="container mt-5">
            <div className="row justify-content-center">
                <div className="col-12 col-lg-10">
                    <h1 className="text-center mb-4">Admin Dashboard</h1>

                    {/* Summary Cards */}
                    <div className="row mb-5">
                        <div className="col-md-4 mb-3">
                            <div className="card bg-primary text-white text-center">
                                <div className="card-body">
                                    <h5 className="card-title">Total Orders</h5>
                                    <p className="display-4">{totalOrders}</p>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-4 mb-3">
                            <div className="card bg-success text-white text-center">
                                <div className="card-body">
                                    <h5 className="card-title">Total Revenue</h5>
                                    <p className="display-4">₹{totalRevenue.toFixed(2)}</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Order Details Table */}
                    <div className="card">
                        <div className="card-header">
                            <h5 className="card-title mb-0">Order Management</h5>
                        </div>
                        <div className="card-body">
                            {orders.length === 0 ? (
                                <p className="text-muted text-center">No orders at this time.</p>
                            ) : (
                                <div className="table-responsive">
                                    <table className="table table-striped table-hover">
                                        <thead>
                                            <tr>
                                                <th>Order ID</th>
                                                <th>Customer</th>
                                                <th>Restaurant</th>
                                                <th>Order Items</th>
                                                <th>Total Amount</th>
                                                <th>Status</th>
                                                <th>Actions</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {orders.map((order) => (
                                                <tr key={order._id}>
                                                    <td>{order._id.slice(-6)}</td>
                                                    <td>{order.userId}</td>
                                                    <td>Smart Canteen</td>
                                                    <td>
                                                        <button
                                                            className="btn btn-outline-primary btn-sm"
                                                            onClick={() => handleViewDetails(order)}
                                                            data-bs-toggle="modal"
                                                            data-bs-target="#orderDetailsModal"
                                                        >
                                                            View Details
                                                        </button>
                                                    </td>
                                                    <td>₹{order.totalPrice.toFixed(2)}</td>
                                                    <td>
                                                        <span className={getStatusBadgeClass(order.status)}>
                                                            {order.status}
                                                        </span>
                                                    </td>
                                                    <td>
                                                        {order.status === 'Pending' && (
                                                            <button
                                                                onClick={() => updateOrderStatus(order._id, 'Ready')}
                                                                disabled={updatingOrderId === order._id}
                                                                className="btn btn-success btn-sm me-2"
                                                            >
                                                                {updatingOrderId === order._id ? 'Updating...' : 'Mark Ready'}
                                                            </button>
                                                        )}
                                                        {order.status === 'Ready' && (
                                                            <button
                                                                onClick={() => updateOrderStatus(order._id, 'Completed')}
                                                                disabled={updatingOrderId === order._id}
                                                                className="btn btn-primary btn-sm"
                                                            >
                                                                {updatingOrderId === order._id ? 'Updating...' : 'Mark Completed'}
                                                            </button>
                                                        )}
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Modal for Order Items */}
                    <div className="modal fade" id="orderDetailsModal" tabIndex="-1" aria-labelledby="orderDetailsModalLabel" aria-hidden="true">
                        <div className="modal-dialog">
                            <div className="modal-content">
                                <div className="modal-header">
                                    <h5 className="modal-title" id="orderDetailsModalLabel">Order Items</h5>
                                    <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                                </div>
                                <div className="modal-body">
                                    {selectedOrderItems ? (
                                        <ul className="list-group">
                                            {selectedOrderItems.map((item, index) => (
                                                <li key={index} className="list-group-item">
                                                    {item.name || item.menuItemId?.name} (x{item.quantity})
                                                </li>
                                            ))}
                                        </ul>
                                    ) : (
                                        <p>No items selected.</p>
                                    )}
                                </div>
                                <div className="modal-footer">
                                    <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
