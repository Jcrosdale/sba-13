require('dotenv').config();

const express = require('express');
const connect = require('./config/connection');
const productRoutes = require('./routes/productRoutes');

const app = express();
const port = process.env.PORT || 3000;

// Middleware
app.use(express.json());

// Routes
app.use('/api/products', productRoutes);

// Start the server
const startServer = async () => {
    try { 
        await connect();

        app.listen(port, () => {
            console.log('Server running on http://localhost:' + port)
    });
    } catch (err) {
        console.error('Failed to start server:', err.message);
    }
};

startServer();

