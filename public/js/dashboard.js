// Dashboard JavaScript - Fixed Version
class Dashboard {
    constructor() {
        this.currentUser = null;
        this.userBookings = [];
        this.upcomingCruises = [];
        this.init();
    }

    async init() {
        try {
            // Check if user is logged in (simple check)
            const user = localStorage.getItem('currentUser');
            if (user) {
                this.currentUser = JSON.parse(user);
                this.updateUserGreeting();
                this.loadDashboardData();
            } else {
                // For demo purposes, create a demo user
                this.currentUser = {
                    email: 'demo@user.com',
                    displayName: 'Demo User'
                };
                localStorage.setItem('currentUser', JSON.stringify(this.currentUser));
                this.updateUserGreeting();
                this.loadDashboardData();
            }

            this.initEventListeners();
            console.log('Dashboard initialized');
        } catch (error) {
            console.error('Error initializing dashboard:', error);
        }
    }

    initEventListeners() {
        // Logout button
        const logoutBtn = document.getElementById('logoutBtn');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', () => this.logout());
        }
    }

    updateUserGreeting() {
        const userGreeting = document.getElementById('userGreeting');
        if (userGreeting && this.currentUser) {
            userGreeting.textContent = `Welcome, ${this.currentUser.displayName || this.currentUser.email}!`;
        }
    }

    async loadDashboardData() {
        try {
            // Show loading states
            this.showLoadingStates();
            
            await Promise.all([
                this.loadUserBookings(),
                this.loadUpcomingCruises(),
                this.loadProfileInfo(),
                this.loadRecentActivity()
            ]);
            
            this.updateDashboardStats();
        } catch (error) {
            console.error('Error loading dashboard data:', error);
        }
    }

    showLoadingStates() {
        const loadingElements = [
            'userBookings',
            'upcomingCruisesList', 
            'profileInfo',
            'recentActivity'
        ];
        
        loadingElements.forEach(elementId => {
            const element = document.getElementById(elementId);
            if (element) {
                element.innerHTML = '<div class="loading">Loading...</div>';
            }
        });
    }

    async loadUserBookings() {
        try {
            const bookingsContainer = document.getElementById('userBookings');
            if (!bookingsContainer) return;

            // Try to get from localStorage first
            let bookings = JSON.parse(localStorage.getItem('userBookings') || '[]');
            
            // If no bookings, create some sample data
            if (bookings.length === 0) {
                bookings = [
                    {
                        id: 'CRM-' + Date.now(),
                        cruiseName: 'Caribbean Paradise',
                        departureDate: '2024-03-15',
                        status: 'confirmed',
                        totalAmount: 1299,
                        cabinType: 'Ocean View'
                    },
                    {
                        id: 'CRM-' + (Date.now() + 1000),
                        cruiseName: 'Mediterranean Odyssey', 
                        departureDate: '2024-06-20',
                        status: 'pending',
                        totalAmount: 1899,
                        cabinType: 'Balcony Suite'
                    }
                ];
                localStorage.setItem('userBookings', JSON.stringify(bookings));
            }

            this.userBookings = bookings;

            let bookingsHtml = '';
            bookings.forEach(booking => {
                bookingsHtml += `
                    <div class="booking-item">
                        <div class="booking-info">
                            <h4>${booking.cruiseName}</h4>
                            <p>Departure: ${new Date(booking.departureDate).toLocaleDateString()}</p>
                            <p>Cabin: ${booking.cabinType}</p>
                            <p>Amount: ${booking.totalAmount ? '$' + booking.totalAmount : 'N/A'}</p>
                        </div>
                        <div class="booking-status status-${booking.status}">${booking.status}</div>
                    </div>
                `;
            });

            if (bookingsHtml === '') {
                bookingsHtml = '<div class="empty-state"><p>No bookings found</p></div>';
            }

            bookingsContainer.innerHTML = bookingsHtml;
        } catch (error) {
            console.error('Error loading user bookings:', error);
        }
    }

    async loadUpcomingCruises() {
        try {
            const cruisesContainer = document.getElementById('upcomingCruisesList');
            if (!cruisesContainer) return;

            // Sample cruise data
            const cruises = [
                {
                    id: '1',
                    name: 'Caribbean Paradise',
                    destination: 'Caribbean Islands',
                    departureDate: '2024-03-15',
                    duration: 7,
                    priceFrom: 899
                },
                {
                    id: '2', 
                    name: 'Mediterranean Odyssey',
                    destination: 'Mediterranean Sea',
                    departureDate: '2024-06-20',
                    duration: 10,
                    priceFrom: 1299
                },
                {
                    id: '3',
                    name: 'Alaska Adventure',
                    destination: 'Alaska',
                    departureDate: '2024-08-10',
                    duration: 14,
                    priceFrom: 1899
                }
            ];

            this.upcomingCruises = cruises;

            let cruisesHtml = '';
            cruises.forEach(cruise => {
                cruisesHtml += `
                    <div class="cruise-item">
                        <div class="cruise-image">
                            <i class="fas fa-ship"></i>
                        </div>
                        <div class="cruise-details">
                            <h4>${cruise.name}</h4>
                            <p>${cruise.destination} • ${cruise.duration} days</p>
                            <p>From $${cruise.priceFrom}</p>
                        </div>
                        <div class="cruise-price">
                            <a href="booking.html?cruise=${cruise.id}" class="btn btn-primary btn-small">Book Now</a>
                        </div>
                    </div>
                `;
            });

            cruisesContainer.innerHTML = cruisesHtml;
        } catch (error) {
            console.error('Error loading upcoming cruises:', error);
        }
    }

    async loadProfileInfo() {
        try {
            const profileContainer = document.getElementById('profileInfo');
            if (!profileContainer || !this.currentUser) return;

            const profileHtml = `
                <div class="profile-item">
                    <span class="profile-label">Email:</span>
                    <span class="profile-value">${this.currentUser.email}</span>
                </div>
                <div class="profile-item">
                    <span class="profile-label">Name:</span>
                    <span class="profile-value">${this.currentUser.displayName || 'Not set'}</span>
                </div>
                <div class="profile-item">
                    <span class="profile-label">Member Since:</span>
                    <span class="profile-value">January 2024</span>
                </div>
                <div class="profile-item">
                    <span class="profile-label">Last Login:</span>
                    <span class="profile-value">Today</span>
                </div>
            `;
            
            profileContainer.innerHTML = profileHtml;
        } catch (error) {
            console.error('Error loading profile info:', error);
            const profileContainer = document.getElementById('profileInfo');
            if (profileContainer) {
                profileContainer.innerHTML = '<p class="text-muted">Error loading profile information.</p>';
            }
        }
    }

    async loadRecentActivity() {
        try {
            const activityContainer = document.getElementById('recentActivity');
            if (!activityContainer) return;

            // Sample activity data
            const activities = [
                {
                    icon: 'fas fa-ticket-alt',
                    title: 'Booking Confirmed',
                    time: '2 hours ago',
                    color: '#28a745'
                },
                {
                    icon: 'fas fa-user-edit',
                    title: 'Profile Updated',
                    time: '1 day ago',
                    color: '#007bff'
                },
                {
                    icon: 'fas fa-sign-in-alt',
                    title: 'Account Login',
                    time: '2 days ago',
                    color: '#17a2b8'
                }
            ];

            let activityHtml = '';
            activities.forEach(activity => {
                activityHtml += `
                    <div class="activity-item">
                        <div class="activity-icon" style="background-color: ${activity.color}">
                            <i class="${activity.icon}"></i>
                        </div>
                        <div class="activity-content">
                            <h4 class="activity-title">${activity.title}</h4>
                            <p class="activity-time">${activity.time}</p>
                        </div>
                    </div>
                `;
            });

            activityContainer.innerHTML = activityHtml || '<p class="text-muted text-center">No recent activity.</p>';
        } catch (error) {
            console.error('Error loading recent activity:', error);
            const activityContainer = document.getElementById('recentActivity');
            if (activityContainer) {
                activityContainer.innerHTML = '<p class="text-muted">Error loading activity.</p>';
            }
        }
    }

    updateDashboardStats() {
        try {
            // Update stat numbers based on loaded data
            const totalBookingsEl = document.getElementById('totalBookings');
            const upcomingCruisesEl = document.getElementById('upcomingCruises');
            const totalSpentEl = document.getElementById('totalSpent');
            const loyaltyPointsEl = document.getElementById('loyaltyPoints');

            if (totalBookingsEl) {
                totalBookingsEl.textContent = this.userBookings.length;
            }
            
            if (upcomingCruisesEl) {
                upcomingCruisesEl.textContent = this.upcomingCruises.length;
            }
            
            if (totalSpentEl) {
                const totalSpent = this.userBookings.reduce((sum, booking) => sum + (booking.totalAmount || 0), 0);
                totalSpentEl.textContent = '$' + totalSpent;
            }
            
            if (loyaltyPointsEl) {
                const points = Math.floor(this.userBookings.length * 100);
                loyaltyPointsEl.textContent = points;
            }
        } catch (error) {
            console.error('Error updating dashboard stats:', error);
        }
    }

    async logout() {
        try {
            localStorage.removeItem('currentUser');
            localStorage.removeItem('userSession');
            showNotification('Logged out successfully!', 'success');
            
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 1000);
        } catch (error) {
            console.error('Logout error:', error);
            showNotification('Error logging out', 'error');
        }
    }
}

// Global functions for dashboard buttons
function editProfile() {
    console.log('editProfile called');
    showNotification('Profile editing feature coming soon!', 'info');
}

function viewAllBookings() {
    console.log('viewAllBookings called');
    const bookingsContainer = document.getElementById('userBookings');
    if (bookingsContainer) {
        bookingsContainer.scrollIntoView({ behavior: 'smooth' });
        showNotification('Showing all your bookings below', 'info');
    }
}

function downloadDocuments() {
    console.log('downloadDocuments called');
    showNotification('Document download feature coming soon!', 'info');
}

function contactSupport() {
    console.log('contactSupport called');
    showNotification('Support contact feature coming soon!', 'info');
}

function showNotification(message, type = 'info') {
    console.log('Dashboard Notification:', message, type);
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

// Initialize Dashboard when page loads
document.addEventListener('DOMContentLoaded', function() {
    console.log('Initializing Dashboard...');
    window.dashboard = new Dashboard();
});