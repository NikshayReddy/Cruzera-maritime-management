// Main Application JavaScript
class CruiseApp {
    constructor() {
        this.currentUser = null;
        this.cruises = [];
        this.ships = [];
        this.init();
    }

    async init() {
        try {
            // Initialize authentication state listener
            auth.onAuthStateChanged((user) => {
                this.currentUser = user;
                this.updateAuthUI();
            });

            // Load initial data
            await this.loadCruises();
            await this.loadShips();
            
            // Initialize event listeners
            this.initEventListeners();
            
            console.log('CruiseApp initialized successfully');
        } catch (error) {
            console.error('Error initializing app:', error);
        }
    }

    initEventListeners() {
        // Search functionality
        const searchBtn = document.getElementById('searchBtn');
        const searchInput = document.getElementById('searchInput');
        
        if (searchBtn && searchInput) {
            searchBtn.addEventListener('click', () => this.handleSearch());
            searchInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') this.handleSearch();
            });
        }

        // Smooth scrolling for navigation links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });

        // Mobile menu toggle (if needed)
        this.initMobileMenu();
    }

    initMobileMenu() {
        // Add mobile menu functionality if needed
        const navbar = document.querySelector('.navbar');
        if (window.innerWidth <= 768) {
            // Mobile-specific functionality
        }
    }

    updateAuthUI() {
        const authButtons = document.querySelector('.nav-auth');
        if (!authButtons) return;

        if (this.currentUser) {
            // User is logged in
            authButtons.innerHTML = `
                <span class="user-greeting">Welcome, ${this.currentUser.displayName || this.currentUser.email}</span>
                <a href="dashboard.html" class="btn btn-outline">Dashboard</a>
                <button id="logoutBtn" class="btn btn-primary">Logout</button>
            `;
            
            const logoutBtn = document.getElementById('logoutBtn');
            if (logoutBtn) {
                logoutBtn.addEventListener('click', () => this.logout());
            }
        } else {
            // User is not logged in - keep original buttons
            authButtons.innerHTML = `
                <a href="admin.html" class="btn btn-outline" style="margin-right: 0.5rem;">
                    <i class="fas fa-cog"></i> Admin
                </a>
                <a href="booking.html" class="btn btn-primary" style="margin-right: 0.5rem;">
                    <i class="fas fa-ticket-alt"></i> Book Now
                </a>
                <a href="login.html" class="btn btn-outline">Login</a>
                <a href="signup.html" class="btn btn-primary">Sign Up</a>
            `;
        }
    }

    async logout() {
        try {
            await auth.signOut();
            window.location.href = '/';
        } catch (error) {
            console.error('Logout error:', error);
            this.showNotification('Error logging out', 'error');
        }
    }

    handleSearch() {
        const searchInput = document.getElementById('searchInput');
        if (!searchInput) return;

        const query = searchInput.value.trim().toLowerCase();
        if (!query) return;

        // Filter cruises and ships based on search query
        const filteredCruises = this.cruises.filter(cruise => 
            cruise.name.toLowerCase().includes(query) ||
            cruise.destination.toLowerCase().includes(query) ||
            cruise.description.toLowerCase().includes(query)
        );

        const filteredShips = this.ships.filter(ship => 
            ship.name.toLowerCase().includes(query) ||
            ship.description.toLowerCase().includes(query)
        );

        // Update displays
        this.displayCruises(filteredCruises);
        this.displayShips(filteredShips);

        // Scroll to results
        const cruisesSection = document.getElementById('cruises');
        if (cruisesSection) {
            cruisesSection.scrollIntoView({ behavior: 'smooth' });
        }

        this.showNotification(`Found ${filteredCruises.length + filteredShips.length} results for "${query}"`, 'info');
    }

    async loadCruises() {
        try {
            // Sample cruise data - in production, this would come from Firebase
            this.cruises = [
                {
                    id: '1',
                    name: 'Caribbean Paradise',
                    destination: 'Caribbean Islands',
                    description: 'Explore the beautiful Caribbean islands with crystal clear waters and pristine beaches.',
                    duration: '7 days',
                    price: '$1,299',
                    image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
                    ship: 'Ocean Majesty'
                },
                {
                    id: '2',
                    name: 'Mediterranean Odyssey',
                    destination: 'Mediterranean Sea',
                    description: 'Discover ancient civilizations and stunning coastlines across the Mediterranean.',
                    duration: '10 days',
                    price: '$1,899',
                    image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
                    ship: 'Sea Explorer'
                },
                {
                    id: '3',
                    name: 'Alaska Adventure',
                    destination: 'Alaska',
                    description: 'Experience the breathtaking wilderness and wildlife of Alaska.',
                    duration: '8 days',
                    price: '$1,599',
                    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
                    ship: 'Arctic Voyager'
                },
                {
                    id: '4',
                    name: 'Norwegian Fjords',
                    destination: 'Norway',
                    description: 'Sail through dramatic fjords and witness the Northern Lights.',
                    duration: '12 days',
                    price: '$2,299',
                    image: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
                    ship: 'Nordic Star'
                },
                {
                    id: '5',
                    name: 'Pacific Island Hopping',
                    destination: 'Pacific Islands',
                    description: 'Visit exotic Pacific islands with unique cultures and stunning landscapes.',
                    duration: '14 days',
                    price: '$2,799',
                    image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
                    ship: 'Pacific Dream'
                },
                {
                    id: '6',
                    name: 'Transatlantic Crossing',
                    destination: 'Atlantic Ocean',
                    description: 'Classic ocean crossing from New York to Southampton with luxury amenities.',
                    duration: '7 days',
                    price: '$1,199',
                    image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
                    ship: 'Atlantic Majesty'
                }
            ];

            this.displayCruises(this.cruises);
        } catch (error) {
            console.error('Error loading cruises:', error);
            this.showNotification('Error loading cruises', 'error');
        }
    }

    async loadShips() {
        try {
            // Sample ship data
            this.ships = [
                {
                    id: '1',
                    name: 'Ocean Majesty',
                    description: 'Our flagship vessel featuring world-class amenities and spacious accommodations.',
                    capacity: '3,500 guests',
                    image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
                    amenities: ['Multiple restaurants', 'Spa & wellness center', 'Theater', 'Casino', 'Pool deck']
                },
                {
                    id: '2',
                    name: 'Sea Explorer',
                    description: 'Perfect for Mediterranean adventures with elegant design and modern facilities.',
                    capacity: '2,800 guests',
                    image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
                    amenities: ['Fine dining', 'Observatory deck', 'Library', 'Fitness center', 'Kids club']
                },
                {
                    id: '3',
                    name: 'Arctic Voyager',
                    description: 'Specially designed for polar expeditions with ice-class hull and expedition facilities.',
                    capacity: '1,200 guests',
                    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
                    amenities: ['Expedition center', 'Zodiac boats', 'Heated pools', 'Observation lounge', 'Expert guides']
                }
            ];

            this.displayShips(this.ships);
        } catch (error) {
            console.error('Error loading ships:', error);
            this.showNotification('Error loading ships', 'error');
        }
    }

    displayCruises(cruises) {
        const cruisesGrid = document.getElementById('cruisesGrid');
        if (!cruisesGrid) return;

        if (cruises.length === 0) {
            cruisesGrid.innerHTML = '<p class="text-center">No cruises found matching your search.</p>';
            return;
        }

        cruisesGrid.innerHTML = cruises.map(cruise => `
            <div class="cruise-card" data-cruise-id="${cruise.id}">
                <div class="cruise-image">
                    <img src="${cruise.image}" alt="${cruise.name}" loading="lazy">
                </div>
                <div class="cruise-content">
                    <h3 class="cruise-title">${cruise.name}</h3>
                    <p class="cruise-description">${cruise.description}</p>
                    <div class="cruise-meta">
                        <span class="cruise-price">${cruise.price}</span>
                        <span class="cruise-duration">${cruise.duration}</span>
                    </div>
                </div>
            </div>
        `).join('');

        // Add click event listeners to cruise cards
        cruisesGrid.querySelectorAll('.cruise-card').forEach(card => {
            card.addEventListener('click', () => {
                const cruiseId = card.dataset.cruiseId;
                this.viewCruiseDetails(cruiseId);
            });
        });
    }

    displayShips(ships) {
        const shipsGrid = document.getElementById('shipsGrid');
        if (!shipsGrid) return;

        if (ships.length === 0) {
            shipsGrid.innerHTML = '<p class="text-center">No ships found matching your search.</p>';
            return;
        }

        shipsGrid.innerHTML = ships.map(ship => `
            <div class="ship-card" data-ship-id="${ship.id}">
                <div class="ship-image">
                    <img src="${ship.image}" alt="${ship.name}" loading="lazy">
                </div>
                <div class="ship-content">
                    <h3 class="ship-title">${ship.name}</h3>
                    <p class="ship-description">${ship.description}</p>
                    <div class="ship-meta">
                        <span class="ship-capacity">${ship.capacity}</span>
                    </div>
                </div>
            </div>
        `).join('');

        // Add click event listeners to ship cards
        shipsGrid.querySelectorAll('.ship-card').forEach(card => {
            card.addEventListener('click', () => {
                const shipId = card.dataset.shipId;
                this.viewShipDetails(shipId);
            });
        });
    }

    viewCruiseDetails(cruiseId) {
        const cruise = this.cruises.find(c => c.id === cruiseId);
        if (cruise) {
            // Redirect to booking page with cruise details
            window.location.href = `booking.html?cruise=${cruiseId}`;
        }
    }

    viewShipDetails(shipId) {
        const ship = this.ships.find(s => s.id === shipId);
        if (ship) {
            // Show ship details modal or redirect to ship details page
            this.showNotification(`Viewing details for ${ship.name}`, 'info');
        }
    }

    showNotification(message, type = 'info') {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <span>${message}</span>
            <button class="notification-close">&times;</button>
        `;

        // Add to page
        document.body.appendChild(notification);

        // Add close functionality
        const closeBtn = notification.querySelector('.notification-close');
        closeBtn.addEventListener('click', () => {
            notification.remove();
        });

        // Auto remove after 5 seconds
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 5000);
    }

    // Utility methods
    formatPrice(price) {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD'
        }).format(price);
    }

    formatDate(date) {
        return new Intl.DateTimeFormat('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        }).format(new Date(date));
    }
}

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.cruiseApp = new CruiseApp();
});

// Add notification styles
const notificationStyles = `
    .notification {
        position: fixed;
        top: 100px;
        right: 20px;
        padding: 1rem 1.5rem;
        border-radius: 5px;
        color: white;
        z-index: 3000;
        display: flex;
        align-items: center;
        gap: 1rem;
        max-width: 400px;
        animation: slideIn 0.3s ease;
    }
    
    .notification-info {
        background-color: #17a2b8;
    }
    
    .notification-success {
        background-color: #28a745;
    }
    
    .notification-error {
        background-color: #dc3545;
    }
    
    .notification-warning {
        background-color: #ffc107;
        color: #333;
    }
    
    .notification-close {
        background: none;
        border: none;
        color: inherit;
        font-size: 1.5rem;
        cursor: pointer;
        padding: 0;
        margin-left: auto;
    }
    
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
`;

// Add styles to head
const styleSheet = document.createElement('style');
styleSheet.textContent = notificationStyles;
document.head.appendChild(styleSheet);