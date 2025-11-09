const express = require('express');
const router = express.Router();

// Admin routes for cruise management system

// GET /api/admin/dashboard - Get dashboard statistics
router.get('/dashboard', async (req, res) => {
    try {
        const stats = {
            totalBookings: 1247,
            totalRevenue: 2847650,
            activeShips: 4,
            totalPassengers: 8934,
            upcomingDepartures: 12,
            occupancyRate: 87.5,
            recentBookings: [
                {
                    id: 'CRM-1234567890-ABC123',
                    passenger: 'John Smith',
                    cruise: 'Caribbean Paradise',
                    amount: 2351,
                    date: '2024-03-01T10:30:00.000Z'
                },
                {
                    id: 'CRM-1234567891-DEF456',
                    passenger: 'Sarah Johnson',
                    cruise: 'Mediterranean Odyssey',
                    amount: 2094,
                    date: '2024-03-02T14:15:00.000Z'
                }
            ],
            monthlyRevenue: [
                { month: 'Jan', revenue: 245000 },
                { month: 'Feb', revenue: 289000 },
                { month: 'Mar', revenue: 312000 },
                { month: 'Apr', revenue: 298000 },
                { month: 'May', revenue: 356000 },
                { month: 'Jun', revenue: 423000 }
            ],
            popularDestinations: [
                { destination: 'Caribbean', bookings: 456 },
                { destination: 'Mediterranean', bookings: 342 },
                { destination: 'Alaska', bookings: 234 },
                { destination: 'Norway', bookings: 215 }
            ]
        };

        res.json({
            success: true,
            stats
        });

    } catch (error) {
        console.error('Error fetching dashboard stats:', error);
        res.status(500).json({
            error: 'Failed to fetch dashboard statistics'
        });
    }
});

// GET /api/admin/reports - Generate reports
router.get('/reports', async (req, res) => {
    try {
        const { type, startDate, endDate } = req.query;
        
        const reports = {
            bookings: {
                total: 1247,
                confirmed: 1156,
                pending: 67,
                cancelled: 24,
                revenue: 2847650
            },
            ships: {
                active: 4,
                maintenance: 1,
                totalCapacity: 10800,
                averageOccupancy: 87.5
            },
            passengers: {
                total: 8934,
                returning: 3421,
                new: 5513,
                satisfaction: 4.7
            }
        };

        res.json({
            success: true,
            reportType: type || 'summary',
            period: { startDate, endDate },
            data: reports
        });

    } catch (error) {
        console.error('Error generating reports:', error);
        res.status(500).json({
            error: 'Failed to generate reports'
        });
    }
});

module.exports = router;