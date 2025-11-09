// Offline Configuration (No Firebase Required)
console.log('🚀 Loading offline configuration for maximum compatibility...');

// Mock Firebase objects for offline use
const auth = {
    onAuthStateChanged: (callback) => {
        // Check localStorage for current user
        const currentUser = localStorage.getItem('currentUser');
        if (currentUser) {
            setTimeout(() => callback(JSON.parse(currentUser)), 100);
        } else {
            setTimeout(() => callback(null), 100);
        }
    },
    
    signInWithEmailAndPassword: (email, password) => {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                // Simple credential check
                const validCredentials = [
                    { email: 'admin@cruisemanager.com', password: 'admin123' },
                    { email: 'admin', password: 'admin' },
                    { email: 'demo@user.com', password: 'demo123' }
                ];
                
                const user = validCredentials.find(cred => 
                    cred.email === email && cred.password === password
                );
                
                if (user) {
                    const userData = {
                        email: user.email,
                        displayName: user.email.split('@')[0],
                        uid: Date.now().toString(),
                        metadata: {
                            creationTime: new Date().toISOString(),
                            lastSignInTime: new Date().toISOString()
                        }
                    };
                    localStorage.setItem('currentUser', JSON.stringify(userData));
                    resolve({ user: userData });
                } else {
                    reject({ code: 'auth/wrong-password', message: 'Invalid email or password' });
                }
            }, 500); // Simulate network delay
        });
    },
    
    createUserWithEmailAndPassword: (email, password) => {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                if (email && password && password.length >= 6) {
                    const userData = {
                        email: email,
                        displayName: email.split('@')[0],
                        uid: Date.now().toString(),
                        metadata: {
                            creationTime: new Date().toISOString(),
                            lastSignInTime: new Date().toISOString()
                        }
                    };
                    localStorage.setItem('currentUser', JSON.stringify(userData));
                    resolve({ user: userData });
                } else {
                    reject({ code: 'auth/weak-password', message: 'Password should be at least 6 characters' });
                }
            }, 500);
        });
    },
    
    signOut: () => {
        return new Promise((resolve) => {
            localStorage.removeItem('currentUser');
            resolve();
        });
    }
};

const db = {
    collection: function(collectionName) {
        return {
            add: function(data) {
                return new Promise((resolve) => {
                    const id = Date.now().toString();
                    const items = JSON.parse(localStorage.getItem(collectionName) || '[]');
                    const newItem = { 
                        id: id, 
                        ...data, 
                        createdAt: { 
                            toDate: () => new Date(),
                            seconds: Math.floor(Date.now() / 1000)
                        }
                    };
                    items.push(newItem);
                    localStorage.setItem(collectionName, JSON.stringify(items));
                    resolve({ id: id });
                });
            },
            
            get: function() {
                return new Promise((resolve) => {
                    const items = JSON.parse(localStorage.getItem(collectionName) || '[]');
                    resolve({
                        empty: items.length === 0,
                        forEach: function(callback) {
                            items.forEach((item, index) => {
                                callback({ id: item.id, data: () => item });
                            });
                        }
                    });
                });
            },
            
            doc: function(docId) {
                return {
                    delete: function() {
                        return new Promise((resolve) => {
                            const items = JSON.parse(localStorage.getItem(collectionName) || '[]');
                            const filtered = items.filter(item => item.id !== docId);
                            localStorage.setItem(collectionName, JSON.stringify(filtered));
                            resolve();
                        });
                    }
                };
            },
            
            orderBy: function(field, direction) {
                return {
                    get: function() {
                        return new Promise((resolve) => {
                            const items = JSON.parse(localStorage.getItem(collectionName) || '[]');
                            resolve({
                                empty: items.length === 0,
                                forEach: function(callback) {
                                    items.forEach((item) => {
                                        callback({ id: item.id, data: () => item });
                                    });
                                }
                            });
                        });
                    },
                    
                    limit: function(count) {
                        return {
                            get: function() {
                                return new Promise((resolve) => {
                                    const items = JSON.parse(localStorage.getItem(collectionName) || '[]');
                                    const limited = items.slice(0, count);
                                    resolve({
                                        empty: limited.length === 0,
                                        forEach: function(callback) {
                                            limited.forEach((item) => {
                                                callback({ id: item.id, data: () => item });
                                            });
                                        }
                                    });
                                });
                            }
                        };
                    }
                };
            }
        };
    }
};

// Firebase compatibility object
const firebase = {
    firestore: {
        FieldValue: {
            serverTimestamp: () => ({
                seconds: Math.floor(Date.now() / 1000),
                toDate: () => new Date()
            })
        }
    }
};

// App Configuration
const APP_CONFIG = {
    apiUrl: window.location.origin + '/api',
    version: '1.0.0',
    environment: 'offline',
    features: {
        booking: true,
        admin: true,
        notifications: true,
        analytics: false
    },
    pagination: {
        defaultPageSize: 10,
        maxPageSize: 100
    },
    validation: {
        minPasswordLength: 6,
        maxFileSize: 5 * 1024 * 1024, // 5MB
        allowedImageTypes: ['image/jpeg', 'image/png', 'image/gif']
    }
};

// API Service Class
class ApiService {
    constructor() {
        this.baseUrl = APP_CONFIG.apiUrl;
    }

    async request(endpoint, options = {}) {
        // Simulate API responses with localStorage
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                try {
                    if (endpoint.includes('/auth/login')) {
                        resolve({ success: true, user: { email: 'demo@user.com' } });
                    } else if (endpoint.includes('/bookings')) {
                        const bookings = JSON.parse(localStorage.getItem('userBookings') || '[]');
                        resolve({ success: true, bookings });
                    } else {
                        resolve({ success: true, data: [] });
                    }
                } catch (error) {
                    reject(error);
                }
            }, 200);
        });
    }

    async login(email, password) {
        return auth.signInWithEmailAndPassword(email, password);
    }

    async register(userData) {
        return auth.createUserWithEmailAndPassword(userData.email, userData.password);
    }

    async logout() {
        return auth.signOut();
    }

    async getCruises(filters = {}) {
        const cruises = JSON.parse(localStorage.getItem('cruises') || '[]');
        return { success: true, cruises };
    }

    async getBookings() {
        const bookings = JSON.parse(localStorage.getItem('userBookings') || '[]');
        return { success: true, bookings };
    }
}

// Initialize API service
const apiService = new ApiService();

// Utility functions
const utils = {
    formatCurrency: (amount, currency = 'USD') => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: currency
        }).format(amount);
    },

    formatDate: (date, options = {}) => {
        const defaultOptions = {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        };
        return new Intl.DateTimeFormat('en-US', { ...defaultOptions, ...options }).format(new Date(date));
    },

    formatDateTime: (date) => {
        return new Intl.DateTimeFormat('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        }).format(new Date(date));
    },

    generateId: () => {
        return Date.now().toString(36) + Math.random().toString(36).substr(2);
    },

    validateEmail: (email) => {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    },

    validatePhone: (phone) => {
        const re = /^[\+]?[1-9][\d]{0,15}$/;
        return re.test(phone.replace(/\s/g, ''));
    },

    debounce: (func, wait) => {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    },

    throttle: (func, limit) => {
        let inThrottle;
        return function() {
            const args = arguments;
            const context = this;
            if (!inThrottle) {
                func.apply(context, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    }
};

// Export for use in other files
window.firebaseConfig = null; // No Firebase
window.auth = auth;
window.db = db;
window.APP_CONFIG = APP_CONFIG;
window.apiService = apiService;
window.utils = utils;

console.log('✅ Offline configuration loaded successfully');
console.log('📱 App will work without Firebase using localStorage');
console.log('🔑 Admin credentials: admin@cruisemanager.com / admin123');