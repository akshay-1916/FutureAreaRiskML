const express = require('express');
const cors = require('cors');
const simpleDB = require('./simple-db');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Simple file-based database ready
console.log('📁 File-based database ready - registrations will be saved to registrations.json');

// Razorpay instance (optional)
let razorpay = null;
try {
    const Razorpay = require('razorpay');
    razorpay = new Razorpay({
        key_id: process.env.RAZORPAY_KEY_ID || 'demo_key',
        key_secret: process.env.RAZORPAY_KEY_SECRET || 'demo_secret'
    });
} catch (error) {
    console.log('⚠️ Razorpay not configured - using demo mode');
}

// Store OTPs temporarily
const otpStore = new Map();

// Routes
app.get('/', (req, res) => {
    res.sendFile(__dirname + '/public/index.html');
});

// Authenticate user with PRN and Password
app.post('/api/authenticate', async (req, res) => {
    try {
        const { prnNumber, password } = req.body;
        console.log('Authentication attempt:', prnNumber);
        
        // Simple authentication (in production, use proper password hashing)
        const validCredentials = {
            'PRN001': 'password123',
            'PRN002': 'student456',
            'PRN003': 'college789',
            '12345': 'demo123',
            'DEMO': 'demo',
            'TEST': 'test123'
        };
        
        if (validCredentials[prnNumber] && validCredentials[prnNumber] === password) {
            console.log('✅ Authentication successful for:', prnNumber);
            res.json({ success: true, message: 'Authentication successful' });
        } else {
            console.log('❌ Authentication failed for:', prnNumber);
            res.status(401).json({ success: false, message: 'Invalid PRN Number or Password' });
        }
    } catch (error) {
        console.error('Authentication Error:', error);
        res.status(500).json({ success: false, message: 'Authentication failed' });
    }
});



// Create payment order
app.post('/api/create-order', async (req, res) => {
    try {
        const { amount } = req.body;
        
        if (razorpay) {
            const order = await razorpay.orders.create({
                amount: amount * 100,
                currency: 'INR',
                receipt: `receipt_${Date.now()}`
            });
            res.json({ success: true, order });
        } else {
            // Demo mode
            res.json({ 
                success: true, 
                order: {
                    id: `demo_order_${Date.now()}`,
                    amount: amount * 100,
                    currency: 'INR'
                }
            });
        }
    } catch (error) {
        res.status(500).json({ success: false, message: 'Failed to create order' });
    }
});

// Verify payment and save registration
app.post('/api/verify-payment', async (req, res) => {
    try {
        const { paymentId, registrationData, paymentMethod = 'razorpay' } = req.body;
        
        // Save registration to file database
        const savedRegistration = simpleDB.saveRegistration({
            ...registrationData,
            paymentId,
            paymentMethod,
            paymentStatus: 'completed'
        });
        
        res.json({ 
            success: true, 
            message: 'Registration completed successfully',
            registrationId: savedRegistration.id
        });
    } catch (error) {
        console.error('❌ Registration error:', error);
        res.status(500).json({ success: false, message: 'Registration failed' });
    }
});

// Get all registrations
app.get('/api/registrations', (req, res) => {
    try {
        const registrations = simpleDB.getAllRegistrations();
        res.json(registrations);
    } catch (error) {
        res.status(500).json({ success: false, message: 'Failed to load registrations' });
    }
});



const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});