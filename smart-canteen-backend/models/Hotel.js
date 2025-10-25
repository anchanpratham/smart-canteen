// smart-canteen-backend/models/Hotel.js

const mongoose = require('mongoose');

const hotelSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        unique: true
    },
    location: {
        type: String,
        required: true
    },
    isOpen: {
        type: Boolean,
        default: true
    }
});

module.exports = mongoose.model('Hotel', hotelSchema);