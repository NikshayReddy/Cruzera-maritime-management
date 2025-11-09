const express = require('express');
const router = express.Router();

// Passenger routes for cruise management system

// GET /api/passengers - Get all passengers (Admin only)
router.get('/', async (req, res) => {
    try {
        const passengers = [
            {
                id: 'pass_001',
                firstName: 'John',
                lastName: 'Smith',
                email: 'john.smith@example.com',
                phone: '+1-555-0123',
                dateOfBirth: '1985-05-15',
                nationality: 'US',
                passportNumber: 'US123456789',
                emergencyContact: {
                    name: 'Jane Smith',
                    relationship: 'Spouse',
                    phone: '+1-555-0124'
                },
                bookings: ['CRM-1234567890-ABC123'],
                status: 'active',
                createdAt: '2024-01-15T10:30:00.000Z'
            },
            {
                id: 'pass_002',
                firstName: 'Sarah',
                lastName: 'Johnson',
                email: 'sarah.johnson@example.com',
                phone: '+1-555-0125',
                dateOfBirth: '1990-08-22',
                nationality: 'US',
                passportNumber: 'US987654321',
                emergencyContact: {
                    name: 'Mike Johnson',
                    relationship: 'Brother',
                    phone: '+1-555-0126'
                },
                bookings: ['CRM-1234567891-DEF456'],
                status: 'active',
                createdAt: '2024-02-01T14:20:00.000Z'
            }
        ];

        res.json({
            success: true,
            passengers,
            total: passengers.length
        });

    } catch (error) {
        console.error('Error fetching passengers:', error);
        res.status(500).json({
            error: 'Failed to fetch passengers'
        });
    }
});

module.exports = router;