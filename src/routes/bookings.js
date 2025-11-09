const express = require('express');
const router = express.Router();

// Booking routes for cruise management system

// GET /api/bookings - Get all bookings (admin) or user bookings
router.get('/', async (req, res) => {
    try {
        // Sample booking data
        const bookings = [
            {
                id: 'CRM-1234567890-ABC123',
                userId: 'user_123',
                cruiseId: '1',
                cruise: {
                    name: 'Caribbean Paradise',
                    destination: 'Caribbean Islands',
                    duration: 7,
                    ship: 'Ocean Majesty'
                },
                guest: {
                    firstName: 'John',
                    lastName: 'Smith',
                    email: 'john.smith@example.com',
                    phone: '+1-555-0123'
                },
                cabin: {
                    type: 'balcony',
                    name: 'Balcony Suite',
                    deck: 8,
                    number: '8024'
                },
                passengers: {
                    adults: 2,
                    children: 0
                },
                pricing: {
                    basePrice: 1599,
                    cabinUpgrade: 500,
                    taxes: 252,
                    total: 2351
                },
                status: 'confirmed',
                paymentStatus: 'paid',
                bookingDate: '2024-03-01T10:30:00.000Z',
                departureDate: '2024-06-15T16:00:00.000Z',
                returnDate: '2024-06-22T09:00:00.000Z'
            },
            {
                id: 'CRM-1234567891-DEF456',
                userId: 'user_124',
                cruiseId: '2',
                cruise: {
                    name: 'Mediterranean Odyssey',
                    destination: 'Mediterranean Sea',
                    duration: 10,
                    ship: 'Sea Explorer'
                },
                guest: {
                    firstName: 'Sarah',
                    lastName: 'Johnson',
                    email: 'sarah.johnson@example.com',
                    phone: '+1-555-0124'
                },
                cabin: {
                    type: 'oceanview',
                    name: 'Ocean View',
                    deck: 6,
                    number: '6012'
                },
                passengers: {
                    adults: 2,
                    children: 1
                },
                pricing: {
                    basePrice: 1899,
                    cabinUpgrade: 300,
                    childDiscount: -379,
                    taxes: 274,
                    total: 2094
                },
                status: 'confirmed',
                paymentStatus: 'paid',
                bookingDate: '2024-03-02T14:15:00.000Z',
                departureDate: '2024-07-10T17:00:00.000Z',
                returnDate: '2024-07-20T08:00:00.000Z'
            }
        ];

        res.json({
            success: true,
            bookings,
            total: bookings.length
        });

    } catch (error) {
        console.error('Error fetching bookings:', error);
        res.status(500).json({
            error: 'Failed to fetch bookings'
        });
    }
});

// GET /api/bookings/:id - Get specific booking
router.get('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        
        // Sample booking data
        const booking = {
            id: id,
            userId: 'user_123',
            cruiseId: '1',
            cruise: {
                name: 'Caribbean Paradise',
                destination: 'Caribbean Islands',
                duration: 7,
                ship: 'Ocean Majesty',
                itinerary: [
                    { day: 1, port: 'Miami, FL', arrival: null, departure: '16:00' },
                    { day: 2, port: 'At Sea', arrival: null, departure: null },
                    { day: 3, port: 'Cozumel, Mexico', arrival: '08:00', departure: '17:00' },
                    { day: 4, port: 'Jamaica', arrival: '07:00', departure: '16:00' },
                    { day: 5, port: 'Grand Cayman', arrival: '08:00', departure: '17:00' },
                    { day: 6, port: 'At Sea', arrival: null, departure: null },
                    { day: 7, port: 'Miami, FL', arrival: '09:00', departure: null }
                ]
            },
            guest: {
                firstName: 'John',
                lastName: 'Smith',
                email: 'john.smith@example.com',
                phone: '+1-555-0123',
                dateOfBirth: '1985-05-15',
                nationality: 'US'
            },
            cabin: {
                type: 'balcony',
                name: 'Balcony Suite',
                deck: 8,
                number: '8024',
                amenities: ['Private balcony', 'Ocean view', 'Mini-bar', 'Room service']
            },
            passengers: {
                adults: 2,
                children: 0,
                details: [
                    {
                        firstName: 'John',
                        lastName: 'Smith',
                        dateOfBirth: '1985-05-15',
                        nationality: 'US'
                    },
                    {
                        firstName: 'Jane',
                        lastName: 'Smith',
                        dateOfBirth: '1987-08-22',
                        nationality: 'US'
                    }
                ]
            },
            pricing: {
                basePrice: 1599,
                cabinUpgrade: 500,
                taxes: 252,
                gratuities: 168,
                total: 2519
            },
            status: 'confirmed',
            paymentStatus: 'paid',
            bookingDate: '2024-03-01T10:30:00.000Z',
            departureDate: '2024-06-15T16:00:00.000Z',
            returnDate: '2024-06-22T09:00:00.000Z',
            checkInStatus: 'pending',
            specialRequests: 'Anniversary celebration, vegetarian meals'
        };

        res.json({
            success: true,
            booking
        });

    } catch (error) {
        console.error('Error fetching booking:', error);
        res.status(500).json({
            error: 'Failed to fetch booking details'
        });
    }
});

// POST /api/bookings - Create new booking
router.post('/', async (req, res) => {
    try {
        const bookingData = req.body;
        
        // Validate required fields
        const requiredFields = ['cruiseId', 'guest', 'cabin', 'passengers'];
        for (const field of requiredFields) {
            if (!bookingData[field]) {
                return res.status(400).json({
                    error: `Missing required field: ${field}`
                });
            }
        }

        // Generate booking ID
        const bookingId = `CRM-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
        
        // Create booking object
        const newBooking = {
            id: bookingId,
            userId: bookingData.userId || 'guest_user',
            ...bookingData,
            status: 'pending',
            paymentStatus: 'pending',
            bookingDate: new Date().toISOString(),
            checkInStatus: 'pending'
        };

        // In production, this would save to database
        console.log('New booking created:', newBooking);

        res.status(201).json({
            success: true,
            message: 'Booking created successfully',
            booking: newBooking
        });

    } catch (error) {
        console.error('Error creating booking:', error);
        res.status(500).json({
            error: 'Failed to create booking'
        });
    }
});

// PUT /api/bookings/:id - Update booking
router.put('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const updateData = req.body;
        
        // In production, this would update the booking in database
        const updatedBooking = {
            id,
            ...updateData,
            updatedAt: new Date().toISOString()
        };

        res.json({
            success: true,
            message: 'Booking updated successfully',
            booking: updatedBooking
        });

    } catch (error) {
        console.error('Error updating booking:', error);
        res.status(500).json({
            error: 'Failed to update booking'
        });
    }
});

// DELETE /api/bookings/:id - Cancel booking
router.delete('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        
        // In production, this would update booking status to cancelled
        res.json({
            success: true,
            message: 'Booking cancelled successfully',
            bookingId: id
        });

    } catch (error) {
        console.error('Error cancelling booking:', error);
        res.status(500).json({
            error: 'Failed to cancel booking'
        });
    }
});

// POST /api/bookings/:id/check-in - Check in for cruise
router.post('/:id/check-in', async (req, res) => {
    try {
        const { id } = req.params;
        const checkInData = req.body;
        
        // In production, this would update check-in status
        res.json({
            success: true,
            message: 'Check-in completed successfully',
            bookingId: id,
            checkInTime: new Date().toISOString()
        });

    } catch (error) {
        console.error('Error during check-in:', error);
        res.status(500).json({
            error: 'Check-in failed'
        });
    }
});

// GET /api/bookings/:id/documents - Get booking documents
router.get('/:id/documents', async (req, res) => {
    try {
        const { id } = req.params;
        
        const documents = [
            {
                type: 'booking_confirmation',
                name: 'Booking Confirmation',
                url: `/documents/${id}/confirmation.pdf`,
                createdAt: '2024-03-01T10:30:00.000Z'
            },
            {
                type: 'boarding_pass',
                name: 'Boarding Pass',
                url: `/documents/${id}/boarding_pass.pdf`,
                createdAt: '2024-06-14T12:00:00.000Z'
            },
            {
                type: 'itinerary',
                name: 'Cruise Itinerary',
                url: `/documents/${id}/itinerary.pdf`,
                createdAt: '2024-03-01T10:30:00.000Z'
            }
        ];

        res.json({
            success: true,
            documents
        });

    } catch (error) {
        console.error('Error fetching documents:', error);
        res.status(500).json({
            error: 'Failed to fetch documents'
        });
    }
});

module.exports = router;