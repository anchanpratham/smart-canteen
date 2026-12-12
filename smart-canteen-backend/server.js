// smart-canteen-backend/server.js

// 1. Load environment variables & Imports
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

// 2. Initialize App
const app = express();

// --- Import Models ---
// Ensure these lines are present and NOT duplicated (fixing the previous error)
const MenuItem = require('./models/MenuItem');
const Order = require('./models/Order');
const Hotel = require('./models/Hotel'); // New Hotel Model
const User = require('./models/User'); // New User Model

// 3. Middleware
app.use(cors()); // Allows frontend (Vite/React) to communicate
app.use(express.json()); // Allows parsing of JSON request bodies

// 4. Database Connection Logic
const cached = global.mongoose || (global.mongoose = { conn: null, promise: null });

const connectDB = async () => {
    if (cached.conn) {
        return cached.conn;
    }

    if (!cached.promise) {
        cached.promise = mongoose.connect(process.env.MONGODB_URI)
            .then((connection) => {
                cached.conn = connection;
                console.log('MongoDB Connected Successfully! ✅');
                return connection;
            })
            .catch((error) => {
                cached.promise = null;
                throw error;
            });
    }

    return cached.promise;
};

app.use(async (_req, res, next) => {
    try {
        await connectDB();
        next();
    } catch (error) {
        console.error('MongoDB connection error:', error.message);
        res.status(503).send({ message: 'Database connection unavailable.' });
    }
});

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

// 5a.1. NEW Route: Update an existing Hotel/Vendor (PUT /api/hotels/:id)
app.put('/api/hotels/:id', async (req, res) => {
    if (req.headers['role'] !== ADMIN_ROLE) {
        return res.status(403).send('Access Denied. Admin role required.');
    }
    try {
        // Find the hotel by ID and update the fields provided in req.body
        const updatedHotel = await Hotel.findByIdAndUpdate(
            req.params.id, 
            req.body, 
            { new: true, runValidators: true } // {new: true} returns the updated doc; runValidators enforces schema rules
        );

        if (!updatedHotel) {
            return res.status(404).send({ message: "Hotel not found for update." });
        }
        res.status(200).send(updatedHotel);
    } catch (error) {
        res.status(400).send({ message: "Error updating hotel", details: error.message });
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

// 5c. Route: Get all Orders (GET /api/admin/orders) - For Admin Dashboard
app.get('/api/admin/orders', async (req, res) => {
    if (req.headers['role'] !== ADMIN_ROLE) {
        return res.status(403).send('Access Denied. Admin role required.');
    }
    try {
        // Fetches all orders and populates item/hotel details for the dashboard view
        const orders = await Order.find({})
            .populate('items.menuItemId', 'name price')
            .sort({ orderDate: -1 }) // Sort by newest first
            .lean(); // Use .lean() for faster read

        // OPTIONAL: Manually fetch hotel name for display
        // Note: For simplicity, this MVP currently displays hotel name via frontend logic

        res.status(200).send(orders);
    } catch (error) {
        res.status(500).send({ message: "Error fetching orders", details: error.message });
    }
});

// 5c.1. NEW Route: Update Order Status (PUT /api/admin/orders/:id/status) - For Admin Dashboard
app.put('/api/admin/orders/:id/status', async (req, res) => {
    if (req.headers['role'] !== ADMIN_ROLE) {
        return res.status(403).send('Access Denied. Admin role required.');
    }
    try {
        const { status } = req.body;
        if (!['Pending', 'Ready', 'Completed'].includes(status)) {
            return res.status(400).send({ message: "Invalid status. Must be 'Pending', 'Ready', or 'Completed'." });
        }

        const updatedOrder = await Order.findByIdAndUpdate(
            req.params.id,
            { status },
            { new: true, runValidators: true }
        );

        if (!updatedOrder) {
            return res.status(404).send({ message: "Order not found." });
        }

        res.status(200).send(updatedOrder);
    } catch (error) {
        res.status(400).send({ message: "Error updating order status", details: error.message });
    }
});


// --- C. AUTHENTICATION ROUTES ---

// TEMPORARY DEV ROUTE: Create admin user (GET /api/create-admin-dev) - REMOVE AFTER USE
app.get('/api/create-admin-dev', async (req, res) => {
    try {
        const existingAdmin = await User.findOne({ email: 'admin@nmamit.in' });
        if (existingAdmin) {
            return res.status(200).send({
                message: "Admin user already exists.",
                user: {
                    email: existingAdmin.email,
                    name: existingAdmin.name,
                    role: existingAdmin.role
                }
            });
        }

        const newAdmin = new User({
            email: 'admin@nmamit.in',
            password: await bcrypt.hash('test1234', 10),
            name: 'Admin User',
            role: 'admin'
        });

        await newAdmin.save();
        res.status(201).send({
            message: "Admin user created successfully. REMOVE THIS ROUTE NOW!",
            user: {
                email: newAdmin.email,
                name: newAdmin.name,
                role: newAdmin.role
            }
        });
    } catch (error) {
        res.status(500).send({ message: "Error creating admin user", details: error.message });
    }
});

// 5d. Route: User Registration (POST /api/auth/register)
app.post('/api/auth/register', async (req, res) => {
    try {
        const { email, password, name, role } = req.body;

        // Validate email domain
        if (!email.endsWith('@nmamit.in')) {
            return res.status(400).send({ message: "Invalid email domain. Please use an email ending in @nmamit.in." });
        }

        // Validate password
        const passwordHasLetter = /[a-zA-Z]/.test(password);
        const passwordHasDigit = /\d/.test(password);
        const passwordMinLength = password.length >= 8;
        if (!passwordHasLetter || !passwordHasDigit || !passwordMinLength) {
            return res.status(400).send({ message: "Password must be at least 8 characters long and contain both letters and numbers." });
        }

        // Check if user already exists
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).send({ message: "User with this email already exists." });
        }

        // Hash the password
        const saltRounds = 10;
        const hashedPassword = await bcrypt.hash(password, saltRounds);

        // Determine role: if explicitly set to 'admin', use it; otherwise default based on email
        const userRole = role === 'admin' ? 'admin' : (email === 'admin@nmamit.in' ? 'admin' : 'student');

        // Create new user
        const newUser = new User({
            email,
            password: hashedPassword,
            name,
            role: userRole
        });

        await newUser.save();
        res.status(201).send({
            message: "User registered successfully!",
            user: {
                id: newUser._id,
                email: newUser.email,
                name: newUser.name,
                role: newUser.role
            }
        });
    } catch (error) {
        res.status(400).send({ message: "Registration failed", details: error.message });
    }
});

// 5d.1. Route: User Login (POST /api/auth/login)
app.post('/api/auth/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        // Find user by email
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(401).send({ message: "Invalid credentials." });
        }

        // Check password by comparing with hashed password
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            return res.status(401).send({ message: "Invalid credentials." });
        }

        res.status(200).send({
            message: "Login successful!",
            user: {
                id: user._id,
                email: user.email,
                name: user.name,
                role: user.role
            }
        });
    } catch (error) {
        res.status(500).send({ message: "Login failed", details: error.message });
    }
});

// --- B. STUDENT ROUTES (Public Access) ---

// 5e. Route: Get all Hotels (GET /api/hotels) - Student chooses a hotel first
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

if (!process.env.VERCEL) {
    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
    });
}

module.exports = app;
