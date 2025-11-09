// Admin Panel JavaScript - Fixed Version
class AdminPanel {
    constructor() {
        this.currentUser = null;
        this.cruises = [];
        this.bookings = [];
        this.ships = [];
        this.init();
    }

    async init() {
        try {
            // Immediate check - hide page content until verified
            document.body.style.display = 'none';
            
            // Check for admin access token first
            const adminAccess = localStorage.getItem('adminAccess');
            if (!adminAccess) {
                this.denyAccess('Please login through admin portal first.');
                return;
            }
            
            const accessData = JSON.parse(adminAccess);
            // Check if access is recent (within 8 hours)
            if (Date.now() - accessData.timestamp > 28800000) {
                localStorage.removeItem('adminAccess');
                this.denyAccess('Admin session expired. Please login again.');
                return;
            }
            
            // Check for existing admin session
            if (!this.checkExistingAdminSession()) {
                return; // Access denied due to existing session
            }
            
            // Admin verified - show page and load data
            document.body.style.display = 'block';
            const adminGreeting = document.getElementById('adminGreeting');
            if (adminGreeting) {
                adminGreeting.textContent = `Admin: ${accessData.email}`;
            }
            this.loadDashboardData();

            // Initialize event listeners
            this.initEventListeners();
            
            console.log('Admin panel initialized');
        } catch (error) {
            console.error('Error initializing admin panel:', error);
        }
    }

    initEventListeners() {
        // Tab switching
        document.querySelectorAll('.tab-link').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                
                // Remove active class from all tabs and content
                document.querySelectorAll('.tab-link').forEach(l => l.classList.remove('active'));
                document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
                
                // Add active class to clicked tab
                e.target.closest('.tab-link').classList.add('active');
                
                // Show corresponding content
                const tabId = e.target.closest('.tab-link').getAttribute('data-tab');
                const tabContent = document.getElementById(tabId);
                if (tabContent) {
                    tabContent.classList.add('active');
                    this.loadTabData(tabId);
                }
            });
        });

        // Logout functionality
        const logoutBtn = document.getElementById('logoutBtn');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', () => this.logout());
        }
    }

    async loadDashboardData() {
        try {
            console.log('Loading admin dashboard data...');
            // Load data for all tabs
            await this.loadCruises();
            await this.loadBookings();
            await this.loadShips();
            
            // Update dashboard stats
            this.updateDashboardStats();
            
            console.log('Admin dashboard data loaded');
        } catch (error) {
            console.error('Error loading dashboard data:', error);
        }
    }

    updateDashboardStats() {
        // Update the statistics on dashboard
        try {
            const totalShipsEl = document.getElementById('totalShips');
            const totalCruisesEl = document.getElementById('totalCruises');
            const totalBookingsEl = document.getElementById('totalBookings');
            
            if (totalShipsEl) totalShipsEl.textContent = this.ships.length || '0';
            if (totalCruisesEl) totalCruisesEl.textContent = this.cruises.length || '0';
            if (totalBookingsEl) totalBookingsEl.textContent = this.bookings.length || '0';
        } catch (error) {
            console.error('Error updating dashboard stats:', error);
        }
    }

    async loadTabData(tabId) {
        switch (tabId) {
            case 'cruises':
                loadCruises();
                break;
            case 'bookings':
                loadBookings();
                break;
            case 'ships':
                loadShips();
                break;
            case 'passengers':
                this.loadPassengers();
                break;
            case 'crew':
                this.loadCrew();
                break;
            case 'reports':
                this.loadReports();
                break;
        }
    }

    async loadCruises() {
        // Sample cruise data
        this.cruises = JSON.parse(localStorage.getItem('cruises') || '[]');
        if (this.cruises.length === 0) {
            // Add default cruises
            this.cruises = [
                {
                    id: '1',
                    name: 'Caribbean Paradise',
                    destination: 'Caribbean Islands',
                    duration: 7,
                    description: 'Beautiful Caribbean cruise',
                    pricing: { interior: { from: 899 }, oceanview: { from: 1199 } },
                    status: 'active',
                    createdAt: new Date().toISOString()
                },
                {
                    id: '2',
                    name: 'Mediterranean Odyssey',
                    destination: 'Mediterranean Sea',
                    duration: 10,
                    description: 'Explore ancient Mediterranean ports',
                    pricing: { interior: { from: 1299 }, oceanview: { from: 1699 } },
                    status: 'active',
                    createdAt: new Date().toISOString()
                }
            ];
            localStorage.setItem('cruises', JSON.stringify(this.cruises));
        }
    }

    async loadBookings() {
        // Sample booking data
        this.bookings = JSON.parse(localStorage.getItem('bookings') || '[]');
        if (this.bookings.length === 0) {
            this.bookings = [
                {
                    id: 'CRM-1234567890-ABC123',
                    guestName: 'John Smith',
                    cruise: 'Caribbean Paradise',
                    cabinType: 'Balcony Suite',
                    totalAmount: 2599,
                    status: 'confirmed',
                    bookingDate: new Date('2024-03-01').toISOString(),
                    departureDate: new Date('2024-06-15').toISOString()
                },
                {
                    id: 'CRM-1234567891-DEF456',
                    guestName: 'Sarah Johnson',
                    cruise: 'Mediterranean Odyssey',
                    cabinType: 'Ocean View',
                    totalAmount: 3299,
                    status: 'confirmed',
                    bookingDate: new Date('2024-03-02').toISOString(),
                    departureDate: new Date('2024-07-10').toISOString()
                }
            ];
            localStorage.setItem('bookings', JSON.stringify(this.bookings));
        }
    }

    async loadShips() {
        // Sample ship data
        this.ships = JSON.parse(localStorage.getItem('ships') || '[]');
        if (this.ships.length === 0) {
            this.ships = [
                {
                    id: '1',
                    name: 'Ocean Majesty',
                    capacity: 3500,
                    status: 'active',
                    nextMaintenance: new Date('2024-07-15').toISOString()
                },
                {
                    id: '2',
                    name: 'Sea Explorer',
                    capacity: 2800,
                    status: 'active',
                    nextMaintenance: new Date('2024-08-20').toISOString()
                }
            ];
            localStorage.setItem('ships', JSON.stringify(this.ships));
        }
    }

    loadPassengers() {
        console.log('Loading passengers...');
    }

    loadCrew() {
        console.log('Loading crew...');
    }

    loadReports() {
        console.log('Loading reports...');
    }

    // Security method to deny access
    denyAccess(message) {
        // Clear any sensitive data
        document.body.innerHTML = `
            <div style="display: flex; justify-content: center; align-items: center; height: 100vh; background: #f8f9fa;">
                <div style="text-align: center; padding: 40px; background: white; border-radius: 10px; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">
                    <i class="fas fa-shield-alt" style="font-size: 4rem; color: #dc3545; margin-bottom: 20px;"></i>
                    <h2 style="color: #dc3545; margin-bottom: 15px;">Access Denied</h2>
                    <p style="color: #666; margin-bottom: 20px;">${message}</p>
                    <button onclick="window.location.href='admin-login.html'" style="background: #007bff; color: white; padding: 10px 20px; border: none; border-radius: 5px; cursor: pointer;">
                        Go to Login
                    </button>
                </div>
            </div>
        `;
        
        // Redirect after showing message
        setTimeout(() => {
            window.location.href = 'admin-login.html';
        }, 3000);
    }

    // Check for existing admin session
    checkExistingAdminSession() {
        const adminSessionKey = 'cruise_admin_session';
        const existingSession = localStorage.getItem(adminSessionKey);
        const currentTime = Date.now();
        
        if (existingSession) {
            const sessionData = JSON.parse(existingSession);
            // Check if session is still valid (within 1 hour)
            if (currentTime - sessionData.timestamp < 3600000) {
                // Session exists and is valid
                if (sessionData.tabId !== this.tabId) {
                    this.denyAccess('Admin panel is already open in another tab/window.');
                    return false;
                }
            } else {
                // Session expired, remove it
                localStorage.removeItem(adminSessionKey);
            }
        }
        
        // Create new session
        this.tabId = Date.now().toString();
        localStorage.setItem(adminSessionKey, JSON.stringify({
            timestamp: currentTime,
            tabId: this.tabId,
            email: 'admin@cruisemanager.com'
        }));
        
        // Listen for storage changes (other tabs)
        window.addEventListener('storage', (e) => {
            if (e.key === adminSessionKey) {
                const newSession = JSON.parse(e.newValue || '{}');
                if (newSession.tabId !== this.tabId) {
                    this.denyAccess('Admin panel opened in another tab.');
                }
            }
        });
        
        // Clean up session on page unload
        window.addEventListener('beforeunload', () => {
            const currentSession = localStorage.getItem(adminSessionKey);
            if (currentSession) {
                const sessionData = JSON.parse(currentSession);
                if (sessionData.tabId === this.tabId) {
                    localStorage.removeItem(adminSessionKey);
                }
            }
        });
        
        return true;
    }

    // Logout function for admin
    async logout() {
        try {
            // Clear admin session
            localStorage.removeItem('adminAccess');
            localStorage.removeItem('cruise_admin_session');
            
            showNotification('Logged out successfully!', 'success');
            
            // Redirect to home page
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 1000);
            
        } catch (error) {
            console.error('Logout error:', error);
            showNotification('Error logging out.', 'error');
        }
    }
}

// Global functions for admin buttons
function showAddCruiseForm() {
    console.log('showAddCruiseForm called');
    const formHtml = `
        <div class="modal-overlay" id="cruiseModal">
            <div class="modal-content">
                <div class="modal-header">
                    <h3>Add New Cruise</h3>
                    <button class="close-btn" onclick="closeModal('cruiseModal')">&times;</button>
                </div>
                <form id="addCruiseForm" onsubmit="addNewCruise(event)">
                    <div class="form-group">
                        <label>Cruise Name</label>
                        <input type="text" id="cruiseName" required>
                    </div>
                    <div class="form-group">
                        <label>Destination</label>
                        <input type="text" id="cruiseDestination" required>
                    </div>
                    <div class="form-group">
                        <label>Duration (days)</label>
                        <input type="number" id="cruiseDuration" min="1" required>
                    </div>
                    <div class="form-group">
                        <label>Description</label>
                        <textarea id="cruiseDescription" required></textarea>
                    </div>
                    <div class="form-group">
                        <label>Interior Price</label>
                        <input type="number" id="interiorPrice" min="0" required>
                    </div>
                    <div class="form-group">
                        <label>Ocean View Price</label>
                        <input type="number" id="oceanViewPrice" min="0" required>
                    </div>
                    <div class="form-group">
                        <label>Departure Date</label>
                        <input type="date" id="departureDate" required>
                    </div>
                    <div class="form-actions">
                        <button type="button" class="btn btn-secondary" onclick="closeModal('cruiseModal')">Cancel</button>
                        <button type="submit" class="btn btn-primary">Add Cruise</button>
                    </div>
                </form>
            </div>
        </div>
    `;
    
    document.body.insertAdjacentHTML('beforeend', formHtml);
}

function showAddShipForm() {
    console.log('showAddShipForm called');
    const formHtml = `
        <div class="modal-overlay" id="shipModal">
            <div class="modal-content">
                <div class="modal-header">
                    <h3>Add New Ship</h3>
                    <button class="close-btn" onclick="closeModal('shipModal')">&times;</button>
                </div>
                <form id="addShipForm" onsubmit="addNewShip(event)">
                    <div class="form-group">
                        <label>Ship Name</label>
                        <input type="text" id="shipName" required>
                    </div>
                    <div class="form-group">
                        <label>Capacity</label>
                        <input type="number" id="shipCapacity" min="1" required>
                    </div>
                    <div class="form-group">
                        <label>Ship Type</label>
                        <select id="shipType" required>
                            <option value="">Select Type</option>
                            <option value="luxury">Luxury</option>
                            <option value="standard">Standard</option>
                            <option value="expedition">Expedition</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label>Year Built</label>
                        <input type="number" id="yearBuilt" min="1900" max="2024" required>
                    </div>
                    <div class="form-group">
                        <label>Description</label>
                        <textarea id="shipDescription" required></textarea>
                    </div>
                    <div class="form-actions">
                        <button type="button" class="btn btn-secondary" onclick="closeModal('shipModal')">Cancel</button>
                        <button type="submit" class="btn btn-primary">Add Ship</button>
                    </div>
                </form>
            </div>
        </div>
    `;
    
    document.body.insertAdjacentHTML('beforeend', formHtml);
}

function viewRecentBookings() {
    console.log('viewRecentBookings called');
    // Switch to bookings tab
    document.querySelectorAll('.tab-link').forEach(link => link.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));
    
    const bookingsTab = document.querySelector('[data-tab="bookings"]');
    const bookingsContent = document.getElementById('bookings');
    
    if (bookingsTab) bookingsTab.classList.add('active');
    if (bookingsContent) bookingsContent.classList.add('active');
    
    // Load bookings data
    loadBookings();
}

function closeModal(modalId) {
    console.log('closeModal called for:', modalId);
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.remove();
    }
}

async function addNewCruise(event) {
    event.preventDefault();
    console.log('addNewCruise called');
    
    try {
        const cruiseData = {
            id: Date.now().toString(),
            name: document.getElementById('cruiseName').value,
            destination: document.getElementById('cruiseDestination').value,
            duration: parseInt(document.getElementById('cruiseDuration').value),
            description: document.getElementById('cruiseDescription').value,
            pricing: {
                interior: {
                    from: parseInt(document.getElementById('interiorPrice').value),
                    available: 50
                },
                oceanview: {
                    from: parseInt(document.getElementById('oceanViewPrice').value),
                    available: 30
                }
            },
            departureDate: document.getElementById('departureDate').value,
            status: 'active',
            createdAt: new Date().toISOString()
        };

        // Add to localStorage
        const existingCruises = JSON.parse(localStorage.getItem('cruises') || '[]');
        existingCruises.push(cruiseData);
        localStorage.setItem('cruises', JSON.stringify(existingCruises));
        
        showNotification('Cruise added successfully!', 'success');
        closeModal('cruiseModal');
        
        // Refresh the cruises list if on cruises tab
        const cruisesTab = document.getElementById('cruises');
        if (cruisesTab && cruisesTab.classList.contains('active')) {
            loadCruises();
        }
        
    } catch (error) {
        console.error('Error adding cruise:', error);
        showNotification('Error adding cruise. Please try again.', 'error');
    }
}

async function addNewShip(event) {
    event.preventDefault();
    console.log('addNewShip called');
    
    try {
        const shipData = {
            id: Date.now().toString(),
            name: document.getElementById('shipName').value,
            capacity: parseInt(document.getElementById('shipCapacity').value),
            type: document.getElementById('shipType').value,
            yearBuilt: parseInt(document.getElementById('yearBuilt').value),
            description: document.getElementById('shipDescription').value,
            status: 'active',
            createdAt: new Date().toISOString()
        };

        // Add to localStorage
        const existingShips = JSON.parse(localStorage.getItem('ships') || '[]');
        existingShips.push(shipData);
        localStorage.setItem('ships', JSON.stringify(existingShips));
        
        showNotification('Ship added successfully!', 'success');
        closeModal('shipModal');
        
        // Refresh the ships list if on ships tab
        const shipsTab = document.getElementById('ships');
        if (shipsTab && shipsTab.classList.contains('active')) {
            loadShips();
        }
        
    } catch (error) {
        console.error('Error adding ship:', error);
        showNotification('Error adding ship. Please try again.', 'error');
    }
}

// Load functions for displaying data
function loadCruises() {
    console.log('loadCruises called');
    const cruisesContainer = document.getElementById('cruisesList');
    if (!cruisesContainer) return;
    
    try {
        // Get cruises from localStorage
        const cruises = JSON.parse(localStorage.getItem('cruises') || '[]');
        
        let cruisesHtml = `
            <div class="section-header">
                <h3>Manage Cruises</h3>
                <button class="btn btn-primary" onclick="showAddCruiseForm()">
                    <i class="fas fa-plus"></i> Add Cruise
                </button>
            </div>
        `;
        
        if (cruises.length === 0) {
            cruisesHtml += `
                <div class="empty-state">
                    <i class="fas fa-compass"></i>
                    <h3>No Cruises Found</h3>
                    <p>Start by adding your first cruise.</p>
                    <button class="btn btn-primary" onclick="showAddCruiseForm()">Add Cruise</button>
                </div>
            `;
        } else {
            cruisesHtml += `
                <table class="data-table">
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Destination</th>
                            <th>Duration</th>
                            <th>Price From</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
            `;
            
            cruises.forEach(cruise => {
                cruisesHtml += `
                    <tr>
                        <td>${cruise.name}</td>
                        <td>${cruise.destination}</td>
                        <td>${cruise.duration} days</td>
                        <td>$${cruise.pricing?.interior?.from || 'N/A'}</td>
                        <td><span class="status-badge status-${cruise.status}">${cruise.status}</span></td>
                        <td>
                            <div class="action-buttons">
                                <button class="btn-small btn-edit" onclick="editCruise('${cruise.id}')">Edit</button>
                                <button class="btn-small btn-delete" onclick="deleteCruise('${cruise.id}')">Delete</button>
                            </div>
                        </td>
                    </tr>
                `;
            });
            
            cruisesHtml += '</tbody></table>';
        }
        
        cruisesContainer.innerHTML = cruisesHtml;
    } catch (error) {
        console.error('Error loading cruises:', error);
        cruisesContainer.innerHTML = '<p>Error loading cruises.</p>';
    }
}

function loadShips() {
    console.log('loadShips called');
    const shipsContainer = document.getElementById('shipsList');
    if (!shipsContainer) return;
    
    try {
        // Get ships from localStorage
        const ships = JSON.parse(localStorage.getItem('ships') || '[]');
        
        let shipsHtml = `
            <div class="section-header">
                <h3>Manage Ships</h3>
                <button class="btn btn-primary" onclick="showAddShipForm()">
                    <i class="fas fa-plus"></i> Add Ship
                </button>
            </div>
        `;
        
        if (ships.length === 0) {
            shipsHtml += `
                <div class="empty-state">
                    <i class="fas fa-ship"></i>
                    <h3>No Ships Found</h3>
                    <p>Start by adding your first ship.</p>
                    <button class="btn btn-primary" onclick="showAddShipForm()">Add Ship</button>
                </div>
            `;
        } else {
            shipsHtml += `
                <table class="data-table">
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Type</th>
                            <th>Capacity</th>
                            <th>Year Built</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
            `;
            
            ships.forEach(ship => {
                shipsHtml += `
                    <tr>
                        <td>${ship.name}</td>
                        <td>${ship.type}</td>
                        <td>${ship.capacity}</td>
                        <td>${ship.yearBuilt}</td>
                        <td><span class="status-badge status-${ship.status}">${ship.status}</span></td>
                        <td>
                            <div class="action-buttons">
                                <button class="btn-small btn-edit" onclick="editShip('${ship.id}')">Edit</button>
                                <button class="btn-small btn-delete" onclick="deleteShip('${ship.id}')">Delete</button>
                            </div>
                        </td>
                    </tr>
                `;
            });
            
            shipsHtml += '</tbody></table>';
        }
        
        shipsContainer.innerHTML = shipsHtml;
    } catch (error) {
        console.error('Error loading ships:', error);
        shipsContainer.innerHTML = '<p>Error loading ships.</p>';
    }
}

function loadBookings() {
    console.log('loadBookings called');
    const bookingsContainer = document.getElementById('bookingsList');
    if (!bookingsContainer) return;
    
    try {
        // Get bookings from localStorage
        const bookings = JSON.parse(localStorage.getItem('bookings') || '[]');
        
        let bookingsHtml = `
            <div class="section-header">
                <h3>Recent Bookings</h3>
            </div>
        `;
        
        if (bookings.length === 0) {
            bookingsHtml += `
                <div class="empty-state">
                    <i class="fas fa-calendar-check"></i>
                    <h3>No Bookings Found</h3>
                    <p>No bookings have been made yet.</p>
                </div>
            `;
        } else {
            bookingsHtml += `
                <table class="data-table">
                    <thead>
                        <tr>
                            <th>Booking ID</th>
                            <th>Passenger</th>
                            <th>Cruise</th>
                            <th>Amount</th>
                            <th>Date</th>
                            <th>Status</th>
                        </tr>
                    </thead>
                    <tbody>
            `;
            
            bookings.forEach(booking => {
                const bookingDate = new Date(booking.bookingDate || booking.createdAt);
                bookingsHtml += `
                    <tr>
                        <td>${booking.id}</td>
                        <td>${booking.guestName || booking.passengerName}</td>
                        <td>${booking.cruise || booking.cruiseName}</td>
                        <td>$${booking.totalAmount}</td>
                        <td>${bookingDate.toLocaleDateString()}</td>
                        <td><span class="status-badge status-${booking.status}">${booking.status}</span></td>
                    </tr>
                `;
            });
            
            bookingsHtml += '</tbody></table>';
        }
        
        bookingsContainer.innerHTML = bookingsHtml;
    } catch (error) {
        console.error('Error loading bookings:', error);
        bookingsContainer.innerHTML = '<p>Error loading bookings.</p>';
    }
}

// Delete functions for admin
async function deleteCruise(cruiseId) {
    if (confirm('Are you sure you want to delete this cruise?')) {
        try {
            const cruises = JSON.parse(localStorage.getItem('cruises') || '[]');
            const updatedCruises = cruises.filter(cruise => cruise.id !== cruiseId);
            localStorage.setItem('cruises', JSON.stringify(updatedCruises));
            
            showNotification('Cruise deleted successfully!', 'success');
            loadCruises(); // Reload the list
        } catch (error) {
            console.error('Error deleting cruise:', error);
            showNotification('Error deleting cruise.', 'error');
        }
    }
}

async function deleteShip(shipId) {
    if (confirm('Are you sure you want to delete this ship?')) {
        try {
            const ships = JSON.parse(localStorage.getItem('ships') || '[]');
            const updatedShips = ships.filter(ship => ship.id !== shipId);
            localStorage.setItem('ships', JSON.stringify(updatedShips));
            
            showNotification('Ship deleted successfully!', 'success');
            loadShips(); // Reload the list
        } catch (error) {
            console.error('Error deleting ship:', error);
            showNotification('Error deleting ship.', 'error');
        }
    }
}

// Placeholder functions for edit
function editCruise(cruiseId) {
    showNotification('Edit cruise feature coming soon!', 'info');
}

function editShip(shipId) {
    showNotification('Edit ship feature coming soon!', 'info');
}

function showNotification(message, type = 'info') {
    console.log('Notification:', message, type);
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        border-radius: 5px;
        color: white;
        font-weight: bold;
        z-index: 1001;
        background: ${type === 'success' ? '#28a745' : type === 'error' ? '#dc3545' : '#17a2b8'};
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        if (notification.parentNode) {
            notification.parentNode.removeChild(notification);
        }
    }, 3000);
}

// Initialize AdminPanel when page loads
document.addEventListener('DOMContentLoaded', function() {
    console.log('Initializing AdminPanel...');
    window.adminPanel = new AdminPanel();
});