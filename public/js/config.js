// Rate-Limit Safe Firebase Configuration
console.log('🔥 Loading rate-limit safe Firebase configuration...');

// Firebase Configuration with rate limiting protection
const firebaseConfig = {
    apiKey: "AIzaSyBmSNzMaZby5RG7gjBAZzF8mER5e_iuRjk",
    authDomain: "cruise-ship-management-271eb.firebaseapp.com",
    projectId: "cruise-ship-management-271eb",
    storageBucket: "cruise-ship-management-271eb.firebasestorage.app",
    messagingSenderId: "831290892943",
    appId: "1:831290892943:web:edc66a280beadffa6106fa",
    measurementId: "G-WWH0R7KXVX"
};

// Rate limiting protection
let firebaseInitAttempts = 0;
const maxFirebaseAttempts = 3;
let firebaseRateLimited = false;
let lastFirebaseError = null;

// Initialize Firebase with rate limit protection
let auth, db, firebase;

async function initializeFirebaseWithRetry() {
    if (firebaseRateLimited || firebaseInitAttempts >= maxFirebaseAttempts) {
        console.warn('🚫 Firebase rate limited or max attempts reached, using offline mode');
        return false;
    }

    try {
        firebaseInitAttempts++;
        
        // Check if Firebase SDK is loaded
        if (typeof window.firebase === 'undefined') {
            throw new Error('Firebase SDK not loaded');
        }

        // Initialize Firebase with timeout
        const initPromise = new Promise((resolve, reject) => {
            try {
                firebase = window.firebase;
                firebase.initializeApp(firebaseConfig);
                
                auth = firebase.auth();
                db = firebase.firestore();
                
                // Test connection with a simple operation
                auth.onAuthStateChanged(() => {
                    resolve(true);
                });
                
                // Timeout after 5 seconds
                setTimeout(() => {
                    reject(new Error('Firebase initialization timeout'));
                }, 5000);
                
            } catch (error) {
                reject(error);
            }
        });

        await initPromise;
        
        console.log('✅ Firebase initialized successfully');
        console.log('🔥 Using real Firebase with project:', firebaseConfig.projectId);
        return true;
        
    } catch (error) {
        console.error('❌ Firebase initialization failed:', error.message);
        lastFirebaseError = error;
        
        // Check for rate limiting
        if (error.message.includes('too many requests') || 
            error.message.includes('rate limit') ||
            error.message.includes('quota exceeded')) {
            firebaseRateLimited = true;
            console.warn('🚫 Firebase rate limited - switching to offline mode permanently for this session');
        }
        
        return false;
    }
}

// Initialize Firebase or fall back to offline mode
let firebaseReady = false;

(async () => {
    firebaseReady = await initializeFirebaseWithRetry();
    
    if (!firebaseReady) {
        console.log('🔄 Falling back to offline mode...');
        auth = createOfflineAuth();
        db = createOfflineDb();
        firebase = createOfflineFirebase();
    }
})();

// Offline fallback functions with rate limit awareness
function createOfflineAuth() {
    return {
        onAuthStateChanged: (callback) => {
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
                    const validCredentials = [
                        { email: 'admin@cruzera.com', password: 'Admin@1234' },
                        { email: 'admin', password: 'admin' },
                        { email: 'demo@cruzera.com', password: 'demo123' }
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
                }, 300); // Reduced delay for better UX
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
                }, 300);
            });
        },
        
        signOut: () => {
            return new Promise((resolve) => {
                localStorage.removeItem('currentUser');
                resolve();
            });
        }
    };
}

function createOfflineDb() {
    return {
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
}

function createOfflineFirebase() {
    return {
        firestore: {
            FieldValue: {
                serverTimestamp: () => ({
                    seconds: Math.floor(Date.now() / 1000),
                    toDate: () => new Date()
                })
            }
        }
    };
}

// App Configuration
const APP_CONFIG = {
    apiUrl: window.location.origin + '/api',
    version: '1.0.0',
    environment: firebaseRateLimited ? 'offline-rate-limited' : 'hybrid',
    features: {
        booking: true,
        admin: true,
        notifications: true,
        analytics: !firebaseRateLimited
    },
    pagination: {
        defaultPageSize: 10,
        maxPageSize: 100
    },
    validation: {
        minPasswordLength: 6,
        maxFileSize: 5 * 1024 * 1024, // 5MB
        allowedImageTypes: ['image/jpeg', 'image/png', 'image/gif']
    },
    rateLimiting: {
        enabled: true,
        maxAttempts: maxFirebaseAttempts,
        currentAttempts: firebaseInitAttempts,
        isRateLimited: firebaseRateLimited,
        lastError: lastFirebaseError
    }
};

// API Service Class with rate limit handling
class ApiService {
    constructor() {
        this.baseUrl = APP_CONFIG.apiUrl;
        this.rateLimited = firebaseRateLimited;
    }

    async request(endpoint, options = {}) {
        if (this.rateLimited) {
            return this.handleOfflineRequest(endpoint, options);
        }

        try {
            const response = await fetch(this.baseUrl + endpoint, {
                headers: {
                    'Content-Type': 'application/json',
                    ...options.headers
                },
                ...options
            });
            
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            
            return await response.json();
        } catch (error) {
            console.error('API request failed:', error);
            return this.handleOfflineRequest(endpoint, options);
        }
    }

    handleOfflineRequest(endpoint, options) {
        return new Promise((resolve) => {
            setTimeout(() => {
                if (endpoint.includes('/auth/login')) {
                    resolve({ success: true, user: { email: 'demo@user.com' } });
                } else if (endpoint.includes('/bookings')) {
                    const bookings = JSON.parse(localStorage.getItem('userBookings') || '[]');
                    resolve({ success: true, bookings });
                } else {
                    resolve({ success: true, data: [] });
                }
            }, 100);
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
        if (firebaseReady && !this.rateLimited) {
            try {
                const snapshot = await db.collection('cruises').get();
                const cruises = [];
                snapshot.forEach(doc => {
                    cruises.push({ id: doc.id, ...doc.data() });
                });
                return { success: true, cruises };
            } catch (error) {
                console.warn('Firebase getCruises failed, using localStorage:', error.message);
            }
        }
        
        // Fallback to localStorage
        const cruises = JSON.parse(localStorage.getItem('cruises') || '[]');
        return { success: true, cruises };
    }

    async getBookings() {
        if (firebaseReady && !this.rateLimited) {
            try {
                const snapshot = await db.collection('bookings').get();
                const bookings = [];
                snapshot.forEach(doc => {
                    bookings.push({ id: doc.id, ...doc.data() });
                });
                return { success: true, bookings };
            } catch (error) {
                console.warn('Firebase getBookings failed, using localStorage:', error.message);
            }
        }
        
        // Fallback to localStorage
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

// Rate limit status checker
function checkRateLimitStatus() {
    return {
        isRateLimited: firebaseRateLimited,
        attempts: firebaseInitAttempts,
        maxAttempts: maxFirebaseAttempts,
        lastError: lastFirebaseError,
        canRetry: !firebaseRateLimited && firebaseInitAttempts < maxFirebaseAttempts,
        mode: firebaseReady ? 'firebase' : 'offline'
    };
}

// Export for use in other files
window.firebaseConfig = firebaseConfig;
window.auth = auth;
window.db = db;
window.firebase = firebase;
window.APP_CONFIG = APP_CONFIG;
window.apiService = apiService;
window.utils = utils;
window.checkRateLimitStatus = checkRateLimitStatus;

// Status logging
setTimeout(() => {
    const status = checkRateLimitStatus();
    console.log('✅ Configuration loaded successfully');
    
    if (status.isRateLimited) {
        console.log('🚫 Firebase rate limited - using offline mode');
        console.log('💡 Try again later or use offline features');
    } else if (status.mode === 'firebase') {
        console.log('🔥 Using real Firebase integration');
    } else {
        console.log('📱 Using offline mode with localStorage');
    }
    
    console.log('🔧 Rate limit status:', status);
}, 1000);