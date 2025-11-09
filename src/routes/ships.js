const express = require('express');
const router = express.Router();

// Ship routes for cruise management system

// GET /api/ships - Get all ships
router.get('/', async (req, res) => {
    try {
        const ships = [
            {
                id: '1',
                name: 'Ocean Majesty',
                capacity: 3000,
                crew: 1200,
                length: 330,
                width: 38,
                decks: 15,
                yearBuilt: 2018,
                amenities: ['Pool', 'Spa', 'Casino', 'Theater', 'Restaurants', 'Gym', 'Library'],
                cabins: {
                    interior: 800,
                    oceanview: 600,
                    balcony: 400,
                    suite: 200
                },
                status: 'active',
                currentLocation: 'Miami, FL',
                image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800'
            },
            {
                id: '2',
                name: 'Sea Explorer',
                capacity: 2500,
                crew: 1000,
                length: 295,
                width: 35,
                decks: 12,
                yearBuilt: 2020,
                amenities: ['Pool', 'Spa', 'Library', 'Art Gallery', 'Wine Bar', 'Observatory'],
                cabins: {
                    interior: 600,
                    oceanview: 500,
                    balcony: 350,
                    suite: 150
                },
                status: 'active',
                currentLocation: 'Barcelona, Spain',
                image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800'
            }
        ];

        res.json({
            success: true,
            ships,
            total: ships.length
        });

    } catch (error) {
        console.error('Error fetching ships:', error);
        res.status(500).json({
            error: 'Failed to fetch ships'
        });
    }
});

module.exports = router;