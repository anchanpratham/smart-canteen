// smart-canteen-backend/models/MenuItem.js (UPDATED)

const mongoose = require('mongoose');

const menuItemSchema = new mongoose.Schema({
    // NEW FIELD: Link to the specific hotel
    hotelId: { 
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'Hotel' // This links to the new Hotel model
    },
    
    name: {
        type: String,
        required: true,
        trim: true,
        unique: false // Removed unique constraint as multiple hotels can have the same item name
    },
    price: {
        type: Number,
        required: true,
        min: 0
    },
    category: {
        // e.g., 'North Indian', 'Drinks', 'Snacks'
        type: String,
        required: true
    },
    isAvailable: {
        type: Boolean,
        default: true
    }
});

module.exports = mongoose.model('MenuItem', menuItemSchema);