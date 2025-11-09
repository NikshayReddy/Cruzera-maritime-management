const express = require('express');
const router = express.Router();

// Crew routes for cruise management system

// GET /api/crew - Get all crew members (Admin only)
router.get('/', async (req, res) => {
    try {
        const crew = [
            {
                id: 'crew_001',
                firstName: 'Captain',
                lastName: 'Anderson',
                position: 'Captain',
                department: 'Bridge',
                shipId: '1',
                shipName: 'Ocean Majesty',
                email: 'captain.anderson@cruiseline.com',
                phone: '+1-555-1001',
                nationality: 'US',
                yearsExperience: 25,
                certifications: ['Master Mariner', 'STCW', 'Maritime Security'],
                status: 'active',
                hiredDate: '2018-03-01'
            },
            {
                id: 'crew_002',
                firstName: 'Maria',
                lastName: 'Rodriguez',
                position: 'Cruise Director',
                department: 'Entertainment',
                shipId: '1',
                shipName: 'Ocean Majesty',
                email: 'maria.rodriguez@cruiseline.com',
                phone: '+1-555-1002',
                nationality: 'Spain',
                yearsExperience: 8,
                certifications: ['Entertainment Management', 'Safety Training'],
                status: 'active',
                hiredDate: '2020-01-15'
            },
            {
                id: 'crew_003',
                firstName: 'Chef',
                lastName: 'Williams',
                position: 'Executive Chef',
                department: 'Culinary',
                shipId: '2',
                shipName: 'Sea Explorer',
                email: 'chef.williams@cruiseline.com',
                phone: '+1-555-1003',
                nationality: 'UK',
                yearsExperience: 15,
                certifications: ['Culinary Arts', 'Food Safety', 'HACCP'],
                status: 'active',
                hiredDate: '2019-06-01'
            }
        ];

        res.json({
            success: true,
            crew,
            total: crew.length
        });

    } catch (error) {
        console.error('Error fetching crew:', error);
        res.status(500).json({
            error: 'Failed to fetch crew'
        });
    }
});

module.exports = router;