const express = require('express');
const router = express.Router();

// Cruise routes for cruise management system

// GET /api/cruises - Get all cruises
router.get('/', async (req, res) => {
    try {
        const { destination, duration, priceMin, priceMax, ship } = req.query;
        
        // Sample cruise data
        let cruises = [
            {
                id: '1',
                name: 'Caribbean Paradise',
                destination: 'Caribbean Islands',
                duration: 7,
                ship: {
                    name: 'Ocean Majesty',
                    capacity: 3000,
                    amenities: ['Pool', 'Spa', 'Casino', 'Theater', 'Restaurants']
                },
                itinerary: [
                    { day: 1, port: 'Miami, FL', arrival: null, departure: '16:00' },
                    { day: 2, port: 'At Sea', arrival: null, departure: null },
                    { day: 3, port: 'Cozumel, Mexico', arrival: '08:00', departure: '17:00' },
                    { day: 4, port: 'Jamaica', arrival: '07:00', departure: '16:00' },
                    { day: 5, port: 'Grand Cayman', arrival: '08:00', departure: '17:00' },
                    { day: 6, port: 'At Sea', arrival: null, departure: null },
                    { day: 7, port: 'Miami, FL', arrival: '09:00', departure: null }
                ],
                pricing: {
                    interior: { from: 899, available: 45 },
                    oceanview: { from: 1199, available: 32 },
                    balcony: { from: 1599, available: 18 },
                    suite: { from: 2499, available: 8 }
                },
                dates: [
                    { departure: '2024-06-15', return: '2024-06-22', available: true },
                    { departure: '2024-07-13', return: '2024-07-20', available: true },
                    { departure: '2024-08-10', return: '2024-08-17', available: false }
                ],
                image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800',
                description: 'Experience the ultimate Caribbean adventure with pristine beaches, crystal-clear waters, and vibrant island culture.',
                highlights: ['Snorkeling in Cozumel', 'Dunn\'s River Falls', 'Seven Mile Beach'],
                rating: 4.8,
                reviews: 1247
            },
            {
                id: '2',
                name: 'Mediterranean Odyssey',
                destination: 'Mediterranean Sea',
                duration: 10,
                ship: {
                    name: 'Sea Explorer',
                    capacity: 2500,
                    amenities: ['Pool', 'Spa', 'Library', 'Art Gallery', 'Wine Bar']
                },
                itinerary: [
                    { day: 1, port: 'Barcelona, Spain', arrival: null, departure: '18:00' },
                    { day: 2, port: 'Marseille, France', arrival: '08:00', departure: '18:00' },
                    { day: 3, port: 'Genoa, Italy', arrival: '07:00', departure: '19:00' },
                    { day: 4, port: 'Rome (Civitavecchia), Italy', arrival: '07:00', departure: '19:00' },
                    { day: 5, port: 'Naples, Italy', arrival: '08:00', departure: '18:00' },
                    { day: 6, port: 'At Sea', arrival: null, departure: null },
                    { day: 7, port: 'Santorini, Greece', arrival: '08:00', departure: '18:00' },
                    { day: 8, port: 'Mykonos, Greece', arrival: '08:00', departure: '18:00' },
                    { day: 9, port: 'At Sea', arrival: null, departure: null },
                    { day: 10, port: 'Barcelona, Spain', arrival: '08:00', departure: null }
                ],
                pricing: {
                    interior: { from: 1299, available: 28 },
                    oceanview: { from: 1699, available: 22 },
                    balcony: { from: 2199, available: 15 },
                    suite: { from: 3499, available: 5 }
                },
                dates: [
                    { departure: '2024-07-10', return: '2024-07-20', available: true },
                    { departure: '2024-08-14', return: '2024-08-24', available: true },
                    { departure: '2024-09-11', return: '2024-09-21', available: true }
                ],
                image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800',
                description: 'Discover ancient civilizations, stunning architecture, and world-class cuisine across the Mediterranean.',
                highlights: ['Colosseum Tour', 'Santorini Sunset', 'Barcelona Gothic Quarter'],
                rating: 4.9,
                reviews: 892
            },
            {
                id: '3',
                name: 'Alaska Wilderness',
                destination: 'Alaska',
                duration: 8,
                ship: {
                    name: 'Arctic Pioneer',
                    capacity: 2000,
                    amenities: ['Observatory', 'Spa', 'Library', 'Naturalist Programs']
                },
                itinerary: [
                    { day: 1, port: 'Seattle, WA', arrival: null, departure: '16:00' },
                    { day: 2, port: 'At Sea', arrival: null, departure: null },
                    { day: 3, port: 'Juneau, Alaska', arrival: '08:00', departure: '21:00' },
                    { day: 4, port: 'Skagway, Alaska', arrival: '07:00', departure: '20:00' },
                    { day: 5, port: 'Glacier Bay National Park', arrival: '06:00', departure: '15:00' },
                    { day: 6, port: 'Ketchikan, Alaska', arrival: '08:00', departure: '18:00' },
                    { day: 7, port: 'At Sea', arrival: null, departure: null },
                    { day: 8, port: 'Seattle, WA', arrival: '07:00', departure: null }
                ],
                pricing: {
                    interior: { from: 1599, available: 35 },
                    oceanview: { from: 1999, available: 28 },
                    balcony: { from: 2599, available: 20 },
                    suite: { from: 3999, available: 7 }
                },
                dates: [
                    { departure: '2024-06-20', return: '2024-06-28', available: true },
                    { departure: '2024-07-18', return: '2024-07-26', available: true },
                    { departure: '2024-08-15', return: '2024-08-23', available: true }
                ],
                image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800',
                description: 'Witness breathtaking glaciers, abundant wildlife, and pristine wilderness in America\'s last frontier.',
                highlights: ['Glacier Bay Wildlife', 'White Pass Railway', 'Whale Watching'],
                rating: 4.7,
                reviews: 654
            },
            {
                id: '4',
                name: 'Norwegian Fjords',
                destination: 'Norway',
                duration: 12,
                ship: {
                    name: 'Nordic Star',
                    capacity: 1800,
                    amenities: ['Spa', 'Observatory', 'Nordic Cuisine', 'Cultural Center']
                },
                itinerary: [
                    { day: 1, port: 'Copenhagen, Denmark', arrival: null, departure: '17:00' },
                    { day: 2, port: 'At Sea', arrival: null, departure: null },
                    { day: 3, port: 'Bergen, Norway', arrival: '08:00', departure: '17:00' },
                    { day: 4, port: 'Geiranger, Norway', arrival: '08:00', departure: '18:00' },
                    { day: 5, port: 'Alesund, Norway', arrival: '08:00', departure: '18:00' },
                    { day: 6, port: 'Trondheim, Norway', arrival: '08:00', departure: '17:00' },
                    { day: 7, port: 'Lofoten Islands, Norway', arrival: '08:00', departure: '18:00' },
                    { day: 8, port: 'Tromso, Norway', arrival: '08:00', departure: '18:00' },
                    { day: 9, port: 'Honningsvag, Norway', arrival: '08:00', departure: '18:00' },
                    { day: 10, port: 'At Sea', arrival: null, departure: null },
                    { day: 11, port: 'Stavanger, Norway', arrival: '08:00', departure: '18:00' },
                    { day: 12, port: 'Copenhagen, Denmark', arrival: '08:00', departure: null }
                ],
                pricing: {
                    interior: { from: 1899, available: 25 },
                    oceanview: { from: 2399, available: 18 },
                    balcony: { from: 2999, available: 12 },
                    suite: { from: 4599, available: 4 }
                },
                dates: [
                    { departure: '2024-06-25', return: '2024-07-07', available: true },
                    { departure: '2024-07-23', return: '2024-08-04', available: true },
                    { departure: '2024-08-20', return: '2024-09-01', available: false }
                ],
                image: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800',
                description: 'Journey through dramatic fjords, midnight sun, and charming Nordic villages.',
                highlights: ['Geiranger Fjord', 'Northern Lights', 'Viking Heritage Sites'],
                rating: 4.9,
                reviews: 423
            }
        ];

        // Apply filters
        if (destination) {
            cruises = cruises.filter(cruise => 
                cruise.destination.toLowerCase().includes(destination.toLowerCase())
            );
        }

        if (duration) {
            cruises = cruises.filter(cruise => cruise.duration == duration);
        }

        if (priceMin || priceMax) {
            cruises = cruises.filter(cruise => {
                const minPrice = Math.min(...Object.values(cruise.pricing).map(p => p.from));
                if (priceMin && minPrice < parseInt(priceMin)) return false;
                if (priceMax && minPrice > parseInt(priceMax)) return false;
                return true;
            });
        }

        if (ship) {
            cruises = cruises.filter(cruise => 
                cruise.ship.name.toLowerCase().includes(ship.toLowerCase())
            );
        }

        res.json({
            success: true,
            cruises,
            total: cruises.length
        });

    } catch (error) {
        console.error('Error fetching cruises:', error);
        res.status(500).json({
            error: 'Failed to fetch cruises'
        });
    }
});

// GET /api/cruises/:id - Get specific cruise details
router.get('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        
        // This would normally fetch from database
        const cruises = [
            // Same cruise data as above - in production this would be a database query
        ];
        
        const cruise = cruises.find(c => c.id === id);
        
        if (!cruise) {
            return res.status(404).json({
                error: 'Cruise not found'
            });
        }

        res.json({
            success: true,
            cruise
        });

    } catch (error) {
        console.error('Error fetching cruise:', error);
        res.status(500).json({
            error: 'Failed to fetch cruise details'
        });
    }
});

// GET /api/cruises/:id/availability - Check cruise availability
router.get('/:id/availability', async (req, res) => {
    try {
        const { id } = req.params;
        const { date, cabinType } = req.query;
        
        // Sample availability data
        const availability = {
            cruiseId: id,
            date: date || '2024-06-15',
            cabinTypes: {
                interior: { available: 45, price: 899 },
                oceanview: { available: 32, price: 1199 },
                balcony: { available: 18, price: 1599 },
                suite: { available: 8, price: 2499 }
            },
            totalAvailable: 103,
            lastUpdated: new Date().toISOString()
        };

        if (cabinType) {
            const specific = availability.cabinTypes[cabinType];
            if (!specific) {
                return res.status(400).json({
                    error: 'Invalid cabin type'
                });
            }
            
            res.json({
                success: true,
                availability: {
                    cruiseId: id,
                    date: availability.date,
                    cabinType,
                    available: specific.available,
                    price: specific.price,
                    lastUpdated: availability.lastUpdated
                }
            });
        } else {
            res.json({
                success: true,
                availability
            });
        }

    } catch (error) {
        console.error('Error checking availability:', error);
        res.status(500).json({
            error: 'Failed to check availability'
        });
    }
});

// POST /api/cruises - Create new cruise (Admin only)
router.post('/', async (req, res) => {
    try {
        const cruiseData = req.body;
        
        // Validate required fields
        const requiredFields = ['name', 'destination', 'duration', 'ship', 'itinerary', 'pricing'];
        for (const field of requiredFields) {
            if (!cruiseData[field]) {
                return res.status(400).json({
                    error: `Missing required field: ${field}`
                });
            }
        }

        // Generate cruise ID
        const cruiseId = `cruise_${Date.now()}`;
        
        const newCruise = {
            id: cruiseId,
            ...cruiseData,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };

        res.status(201).json({
            success: true,
            message: 'Cruise created successfully',
            cruise: newCruise
        });

    } catch (error) {
        console.error('Error creating cruise:', error);
        res.status(500).json({
            error: 'Failed to create cruise'
        });
    }
});

// PUT /api/cruises/:id - Update cruise (Admin only)
router.put('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const updateData = req.body;
        
        const updatedCruise = {
            id,
            ...updateData,
            updatedAt: new Date().toISOString()
        };

        res.json({
            success: true,
            message: 'Cruise updated successfully',
            cruise: updatedCruise
        });

    } catch (error) {
        console.error('Error updating cruise:', error);
        res.status(500).json({
            error: 'Failed to update cruise'
        });
    }
});

// DELETE /api/cruises/:id - Delete cruise (Admin only)
router.delete('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        
        res.json({
            success: true,
            message: 'Cruise deleted successfully',
            cruiseId: id
        });

    } catch (error) {
        console.error('Error deleting cruise:', error);
        res.status(500).json({
            error: 'Failed to delete cruise'
        });
    }
});

module.exports = router;
 