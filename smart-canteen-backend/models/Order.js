// smart-canteen-backend/models/Order.js

const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
    userId: { 
        type: String,
        default: 'guest_user' 
    },
    
    items: [{
        menuItemId: {
            type: mongoose.Schema.Types.ObjectId,
            required: true,
            ref: 'MenuItem' // Links the order item back to the menu item
        },
        name: String,
        quantity: {
            type: Number,
            required: true,
            min: 1
        }
    }],
    
    seatsBooked: {
        type: Number,
        required: true,
        min: 1
    },

    totalPrice: {
        type: Number,
        required: true,
        min: 0
    },
    status: {
        type: String, // 'Pending', 'Ready', 'Completed'
        default: 'Pending'
    },
    orderDate: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Order', orderSchema);