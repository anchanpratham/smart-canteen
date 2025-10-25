// smart-canteen-backend/server.js

// 1. Load environment variables & Imports
require('dotenv').config(); 
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

// 2. Initialize App
const app = express();

// --- Import Models ---
// Ensure these lines are present and NOT duplicated (fixing the previous error)
const MenuItem = require('./models/MenuItem');
const Order = require('./models/Order');      
const Hotel = require('./models/Hotel'); // New Hotel Model

// 3. Middleware
app.use(cors()); // Allows frontend (Vite/React) to communicate
app.use(express.json()); // Allows parsing of JSON request bodies

// 4. Database Connection Logic
const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('MongoDB Connected Successfully! ✅'); 
    } catch (err) {
        console.error('MongoDB connection error:', err.message);
        process.exit(1); 
    }
};

// CRITICAL: Call the connection function to start the database connection
connectDB(); 

// =============================================================
// 5. API ROUTES
// =============================================================

// --- A. ADMIN ROUTES (Canteen Staff Management) ---
const ADMIN_ROLE = 'admin';

// 5a. Route: Add a new Hotel/Vendor (POST /api/hotels)
app.post('/api/hotels', async (req, res) => {
    if (req.headers['role'] !== ADMIN_ROLE) {
        return res.status(403).send('Access Denied. Admin role required.');
    }
    try {
        const newHotel = new Hotel(req.body);
        await newHotel.save();
        res.status(201).send(newHotel);
    } catch (error) {
        res.status(400).send({ message: "Error adding hotel", details: error.message });
    }
});

// 5b. Route: Add a new Menu Item (POST /api/menu) - Requires hotelId in body
app.post('/api/menu', async (req, res) => {
    if (req.headers['role'] !== ADMIN_ROLE) {
        return res.status(403).send('Access Denied. Admin role required.');
    }
    try {
        // Ensures the request body contains the hotelId
        if (!req.body.hotelId) {
            return res.status(400).send({ message: "Hotel ID is required to add a menu item." });
        }
        const newItem = new MenuItem(req.body);
        await newItem.save();
        res.status(201).send(newItem);
    } catch (error) {
        res.status(400).send({ message: "Error adding item", details: error.message });
    }
});

// 5c. Route: Get all Pending Orders (GET /api/admin/orders) - For Admin Dashboard
app.get('/api/admin/orders', async (req, res) => {
    if (req.headers['role'] !== ADMIN_ROLE) {
        return res.status(403).send('Access Denied. Admin role required.');
    }
    try {
        // Fetches orders and populates item/hotel details for the dashboard view
        const orders = await Order.find({ status: 'Pending' })
            .populate('items.menuItemId', 'name price')
            .lean(); // Use .lean() for faster read

        // OPTIONAL: Manually fetch hotel name for display
        // Note: For simplicity, this MVP currently displays hotel name via frontend logic
        
        res.status(200).send(orders);
    } catch (error) {
        res.status(500).send({ message: "Error fetching orders", details: error.message });
    }
});


// --- B. STUDENT ROUTES (Public Access) ---

// 5d. Route: Get all Hotels (GET /api/hotels) - Student chooses a hotel first
app.get('/api/hotels', async (req, res) => {
    try {
        const hotels = await Hotel.find({ isOpen: true }).select('name location _id');
        res.status(200).send(hotels);
    } catch (error) {
        res.status(500).send({ message: "Error fetching hotels", details: error.message });
    }
});


// 5e. Route: Get Menu for a specific hotel (GET /api/menu/:hotelId)
app.get('/api/menu/:hotelId', async (req, res) => { 
    try {
        // Filters menu items using the ID from the URL parameter
        const menu = await MenuItem.find({ 
            hotelId: req.params.hotelId, 
            isAvailable: true 
        }).select('name price category _id');

        res.status(200).send(menu);
    } catch (error) {
        res.status(500).send({ message: "Error fetching menu", details: error.message });
    }
});


// 5f. Route: Place a new Order/Reservation (POST /api/orders)
app.post('/api/orders', async (req, res) => {
    try {
        // Note: Assumes items, seatsBooked, and totalPrice are in the body
        const newOrder = new Order(req.body);
        await newOrder.save();
        
        res.status(201).send({
            message: "Order placed and seats reserved successfully!",
            orderId: newOrder._id,
            seatsBooked: newOrder.seatsBooked,
            totalPrice: newOrder.totalPrice
        });
    } catch (error) {
        res.status(400).send({ message: "Failed to place order", details: error.message });
    }
});


// 6. Root Route and Server Startup
app.get('/', (req, res) => {
    res.send('Smart Canteen Backend API is Running and connected to DB!');
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});