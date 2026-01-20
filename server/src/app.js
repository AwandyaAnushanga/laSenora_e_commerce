const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');
// const globalErrorHandler = require('./middleware/errorMiddleware'); // Will implement later

const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// CORS Config
const corsOptions = {
    origin: process.env.CLIENT_URL || 'http://localhost:5173',
    credentials: true,
};
app.use(cors(corsOptions));

// Routes
app.get('/', (req, res) => {
    res.send('La Senora API is running...');
});

app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/users', require('./routes/userRoutes'));
app.use('/api/products', require('./routes/productRoutes'));
app.use('/api/payment', require('./routes/paymentRoutes'));
app.use('/api/orders', require('./routes/orderRoutes'));

// Error Handling
// app.use(globalErrorHandler);

module.exports = app;
