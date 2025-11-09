const express = require('express');
const router = express.Router();

// Authentication routes for cruise management system

// POST /api/auth/register
router.post('/register', async (req, res) => {
    try {
        const { email, password, firstName, lastName, phone } = req.body;

        // Validate input
        if (!email || !password || !firstName || !lastName) {
            return res.status(400).json({
                error: 'Missing required fields',
                required: ['email', 'password', 'firstName', 'lastName']
            });
        }

        // In production, this would create user in Firebase Auth
        const userData = {
            uid: `user_${Date.now()}`,
            email,
            firstName,
            lastName,
            phone: phone || '',
            createdAt: new Date().toISOString(),
            role: 'passenger',
            preferences: {
                newsletter: true,
                notifications: true
            }
        };

        res.status(201).json({
            success: true,
            message: 'User registered successfully',
            user: {
                uid: userData.uid,
                email: userData.email,
                firstName: userData.firstName,
                lastName: userData.lastName
            }
        });

    } catch (error) {
        console.error('Registration error:', error);
        res.status(500).json({
            error: 'Registration failed',
            message: 'Internal server error'
        });
    }
});

// POST /api/auth/login
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                error: 'Email and password are required'
            });
        }

        // In production, this would verify credentials with Firebase Auth
        const userData = {
            uid: `user_${Date.now()}`,
            email,
            firstName: 'Demo',
            lastName: 'User',
            role: email.includes('admin') ? 'admin' : 'passenger'
        };

        res.json({
            success: true,
            message: 'Login successful',
            user: userData,
            token: `demo_token_${Date.now()}`
        });

    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({
            error: 'Login failed',
            message: 'Internal server error'
        });
    }
});

// POST /api/auth/logout
router.post('/logout', (req, res) => {
    try {
        // In production, this would invalidate the session/token
        res.json({
            success: true,
            message: 'Logout successful'
        });
    } catch (error) {
        console.error('Logout error:', error);
        res.status(500).json({
            error: 'Logout failed'
        });
    }
});

// POST /api/auth/forgot-password
router.post('/forgot-password', async (req, res) => {
    try {
        const { email } = req.body;

        if (!email) {
            return res.status(400).json({
                error: 'Email is required'
            });
        }

        // In production, this would send password reset email
        res.json({
            success: true,
            message: 'Password reset email sent'
        });

    } catch (error) {
        console.error('Password reset error:', error);
        res.status(500).json({
            error: 'Password reset failed'
        });
    }
});

// GET /api/auth/profile
router.get('/profile', (req, res) => {
    try {
        // In production, this would get user from authenticated session
        const user = {
            uid: 'demo_user',
            email: 'demo@example.com',
            firstName: 'Demo',
            lastName: 'User',
            phone: '+1-555-0123',
            role: 'passenger',
            createdAt: '2024-01-01T00:00:00.000Z',
            preferences: {
                newsletter: true,
                notifications: true
            }
        };

        res.json({
            success: true,
            user
        });

    } catch (error) {
        console.error('Profile fetch error:', error);
        res.status(500).json({
            error: 'Failed to fetch profile'
        });
    }
});

module.exports = router;