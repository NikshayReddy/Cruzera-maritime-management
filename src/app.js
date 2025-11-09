const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const path = require('path');
const winston = require('winston');
const { default: open } = require('open');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3001;

// Configure Winston Logger
const logger = winston.createLogger({
    level: 'info',
    format: winston.format.combine(
        winston.format.timestamp(),
        winston.format.errors({ stack: true }),
        winston.format.json()
    ),
    defaultMeta: { service: 'cruise-management' },
    transports: [
        new winston.transports.File({ filename: 'logs/error.log', level: 'error' }),
        new winston.transports.File({ filename: 'logs/combined.log' }),
        new winston.transports.Console({
            format: winston.format.simple()
        })
    ]
});

// Security middleware
app.use(helmet({
    contentSecurityPolicy: {
        directives: {
            defaultSrc: ["'self'"],
            styleSrc: ["'self'", "'unsafe-inline'", "https://cdnjs.cloudflare.com", "https://fonts.googleapis.com"],
            scriptSrc: ["'self'", "'unsafe-inline'", "https://www.gstatic.com", "https://cdnjs.cloudflare.com"],
            fontSrc: ["'self'", "https://fonts.gstatic.com", "https://cdnjs.cloudflare.com"],
            imgSrc: ["'self'", "data:", "https:", "blob:"],
            connectSrc: ["'self'", "https:", "wss:"]
        }
    }
}));

// Rate limiting
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100, // limit each IP to 100 requests per windowMs
    message: 'Too many requests from this IP, please try again later.'
});
app.use(limiter);

// CORS configuration
app.use(cors({
    origin: process.env.NODE_ENV === 'production' ? 
        ['https://your-domain.com'] : 
        ['http://localhost:3001', 'http://127.0.0.1:3001'],
    credentials: true
}));

// Body parsing middleware
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Static files
app.use(express.static(path.join(__dirname, '../public')));

// Request logging
app.use((req, res, next) => {
    logger.info(`${req.method} ${req.url} - ${req.ip}`);
    next();
});

// Admin protection middleware
const adminProtection = (req, res, next) => {
    // Check if requesting admin.html
    if (req.path === '/admin.html' || req.path.startsWith('/admin')) {
        // In a real app, you'd verify the JWT token here
        // For now, we'll let the frontend handle it but log the attempt
        logger.info(`Admin page access attempt from IP: ${req.ip}`, {
            path: req.path,
            userAgent: req.get('User-Agent'),
            timestamp: new Date().toISOString()
        });
    }
    next();
};

// Apply admin protection
app.use(adminProtection);

// Import routes
const authRoutes = require('./routes/auth');
const bookingRoutes = require('./routes/bookings');
const shipRoutes = require('./routes/ships');
const passengerRoutes = require('./routes/passengers');
const crewRoutes = require('./routes/crew');
const adminRoutes = require('./routes/admin');
const cruiseRoutes = require('./routes/cruises');

// API routes
app.use('/api/auth', authRoutes);
app.use('/api/bookings', bookingRoutes);
app.use('/api/ships', shipRoutes);
app.use('/api/passengers', passengerRoutes);
app.use('/api/crew', crewRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/cruises', cruiseRoutes);

// Health check endpoint
app.get('/api/health', (req, res) => {
    res.json({ 
        status: 'OK', 
        timestamp: new Date().toISOString(),
        service: 'cruise-management',
        version: '1.0.0'
    });
});

// Serve main pages
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '../public/index.html'));
});

app.get('/admin', (req, res) => {
    res.sendFile(path.join(__dirname, '../public/admin.html'));
});

app.get('/booking', (req, res) => {
    res.sendFile(path.join(__dirname, '../public/booking.html'));
});

app.get('/dashboard', (req, res) => {
    res.sendFile(path.join(__dirname, '../public/dashboard.html'));
});

// 404 handler
app.use((req, res) => {
    res.status(404).sendFile(path.join(__dirname, '../public/404.html'));
});

// Error handling middleware
app.use((err, req, res, next) => {
    logger.error(err.stack);
    res.status(500).json({ 
        error: 'Something went wrong!',
        message: process.env.NODE_ENV === 'development' ? err.message : 'Internal server error'
    });
});

// Graceful shutdown
process.on('SIGTERM', () => {
    logger.info('SIGTERM received, shutting down gracefully');
    server.close(() => {
        logger.info('Process terminated');
    });
});

const server = app.listen(PORT, () => {
    logger.info(`🚢 Cruzera - Maritime Management System running on port ${PORT}`);
    console.log(`🚢 Cruzera - Maritime Management System`);
    console.log(`📍 Server: http://localhost:${PORT}`);
    console.log(`🎛️  Admin Panel: http://localhost:${PORT}/admin`);
    console.log(`📋 Booking System: http://localhost:${PORT}/booking`);
    console.log(`📊 Dashboard: http://localhost:${PORT}/dashboard`);
    
    // Auto-open browser in development
    if (process.env.NODE_ENV !== 'production') {
        setTimeout(() => {
            open(`http://localhost:${PORT}`);
        }, 1000);
    }
});

module.exports = app;