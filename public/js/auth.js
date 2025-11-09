// Authentication JavaScript
class AuthManager {
    constructor() {
        this.currentUser = null;
        this.init();
    }

    init() {
        // Check if we're on login or signup page
        const isLoginPage = window.location.pathname.includes('login.html');
        const isSignupPage = window.location.pathname.includes('signup.html');

        if (isLoginPage) {
            this.initLoginForm();
        } else if (isSignupPage) {
            this.initSignupForm();
        }

        // Listen for auth state changes
        auth.onAuthStateChanged((user) => {
            this.currentUser = user;
            this.handleAuthStateChange(user);
        });

        console.log('Auth manager initialized');
    }

    initLoginForm() {
        const loginForm = document.getElementById('loginForm');
        if (loginForm) {
            loginForm.addEventListener('submit', (e) => this.handleLogin(e));
        }
    }

    initSignupForm() {
        const signupForm = document.getElementById('signupForm');
        if (signupForm) {
            signupForm.addEventListener('submit', (e) => this.handleSignup(e));
        }

        // Password strength indicator
        const passwordInput = document.getElementById('password');
        if (passwordInput) {
            passwordInput.addEventListener('input', (e) => this.checkPasswordStrength(e.target.value));
        }

        // Confirm password validation
        const confirmPasswordInput = document.getElementById('confirmPassword');
        if (confirmPasswordInput) {
            confirmPasswordInput.addEventListener('input', (e) => this.validatePasswordMatch());
        }
    }

    async handleLogin(e) {
        e.preventDefault();
        
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        const loginBtn = document.getElementById('loginBtn');
        
        if (!email || !password) {
            this.showNotification('Please fill in all fields', 'error');
            return;
        }

        try {
            // Show loading state
            loginBtn.disabled = true;
            loginBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Signing In...';

            // Try Firebase auth first
            const userCredential = await auth.signInWithEmailAndPassword(email, password);
            
            // Only show success if we get here
            this.showNotification('Login successful!', 'success');
            
            // Redirect based on user role
            setTimeout(() => {
                if (email.includes('admin')) {
                    window.location.href = 'admin.html';
                } else {
                    window.location.href = 'dashboard.html';
                }
            }, 1000);

        } catch (error) {
            console.error('Login error:', error);
            
            // Show specific error messages
            let errorMessage = 'Login failed. Please check your credentials.';
            
            if (error.code === 'auth/user-not-found') {
                errorMessage = 'No account found with this email address.';
            } else if (error.code === 'auth/wrong-password') {
                errorMessage = 'Incorrect password. Please try again.';
            } else if (error.code === 'auth/invalid-email') {
                errorMessage = 'Invalid email address format.';
            } else if (error.code === 'auth/user-disabled') {
                errorMessage = 'This account has been disabled.';
            } else if (error.code === 'auth/too-many-requests') {
                errorMessage = 'Too many failed attempts. Please try again later.';
            }
            
            this.showNotification(errorMessage, 'error');
        } finally {
            // Reset button
            loginBtn.disabled = false;
            loginBtn.innerHTML = '<i class="fas fa-sign-in-alt"></i> Sign In';
        }
    }

    async handleSignup(e) {
        e.preventDefault();
        
        const formData = new FormData(e.target);
        const userData = {
            firstName: formData.get('firstName'),
            lastName: formData.get('lastName'),
            email: formData.get('email'),
            phone: formData.get('phone'),
            password: formData.get('password'),
            confirmPassword: formData.get('confirmPassword'),
            dateOfBirth: formData.get('dateOfBirth'),
            agreeTerms: formData.get('agreeTerms'),
            newsletter: formData.get('newsletter')
        };

        // Validation
        if (!this.validateSignupForm(userData)) {
            return;
        }

        const signupBtn = document.getElementById('signupBtn');

        try {
            // Show loading state
            signupBtn.disabled = true;
            signupBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Creating Account...';

            // Try Firebase auth first
            try {
                const userCredential = await auth.createUserWithEmailAndPassword(userData.email, userData.password);
                
                // Update profile
                await userCredential.user.updateProfile({
                    displayName: `${userData.firstName} ${userData.lastName}`
                });

                // Save additional user data to Firestore
                await db.collection('users').doc(userCredential.user.uid).set({
                    firstName: userData.firstName,
                    lastName: userData.lastName,
                    email: userData.email,
                    phone: userData.phone,
                    dateOfBirth: userData.dateOfBirth,
                    newsletter: userData.newsletter === 'on',
                    createdAt: new Date(),
                    role: 'passenger'
                });

                this.showNotification('Account created successfully!', 'success');
                
                setTimeout(() => {
                    window.location.href = 'dashboard.html';
                }, 1000);

            } catch (firebaseError) {
                // Fallback to API registration
                const response = await apiService.register(userData);
                
                if (response.success) {
                    this.showNotification('Account created successfully!', 'success');
                    
                    setTimeout(() => {
                        window.location.href = 'login.html';
                    }, 1000);
                } else {
                    throw new Error(response.error || 'Registration failed');
                }
            }

        } catch (error) {
            console.error('Signup error:', error);
            this.showNotification(this.getErrorMessage(error), 'error');
        } finally {
            // Reset button
            signupBtn.disabled = false;
            signupBtn.innerHTML = '<i class="fas fa-user-plus"></i> Create Account';
        }
    }

    validateSignupForm(userData) {
        // Check required fields
        const requiredFields = ['firstName', 'lastName', 'email', 'password', 'confirmPassword', 'dateOfBirth'];
        for (const field of requiredFields) {
            if (!userData[field]) {
                this.showNotification(`Please fill in your ${field.replace(/([A-Z])/g, ' $1').toLowerCase()}`, 'error');
                return false;
            }
        }

        // Email validation
        if (!utils.validateEmail(userData.email)) {
            this.showNotification('Please enter a valid email address', 'error');
            return false;
        }

        // Password validation
        if (userData.password.length < APP_CONFIG.validation.minPasswordLength) {
            this.showNotification(`Password must be at least ${APP_CONFIG.validation.minPasswordLength} characters long`, 'error');
            return false;
        }

        // Password match validation
        if (userData.password !== userData.confirmPassword) {
            this.showNotification('Passwords do not match', 'error');
            return false;
        }

        // Age validation (must be 18+)
        const birthDate = new Date(userData.dateOfBirth);
        const today = new Date();
        const age = today.getFullYear() - birthDate.getFullYear();
        if (age < 18) {
            this.showNotification('You must be at least 18 years old to create an account', 'error');
            return false;
        }

        // Terms agreement
        if (!userData.agreeTerms) {
            this.showNotification('Please agree to the Terms of Service and Privacy Policy', 'error');
            return false;
        }

        return true;
    }

    checkPasswordStrength(password) {
        const strengthIndicator = document.getElementById('passwordStrength');
        if (!strengthIndicator) return;

        let strength = 0;
        let feedback = [];

        // Length check
        if (password.length >= 8) strength++;
        else feedback.push('At least 8 characters');

        // Uppercase check
        if (/[A-Z]/.test(password)) strength++;
        else feedback.push('One uppercase letter');

        // Lowercase check
        if (/[a-z]/.test(password)) strength++;
        else feedback.push('One lowercase letter');

        // Number check
        if (/\d/.test(password)) strength++;
        else feedback.push('One number');

        // Special character check
        if (/[!@#$%^&*(),.?":{}|<>]/.test(password)) strength++;
        else feedback.push('One special character');

        // Update indicator
        const strengthLevels = ['Very Weak', 'Weak', 'Fair', 'Good', 'Strong'];
        const strengthColors = ['#ff4757', '#ff6b7a', '#ffa502', '#2ed573', '#20bf6b'];
        
        const level = Math.min(strength, 4);
        strengthIndicator.innerHTML = `
            <div class="strength-bar">
                <div class="strength-fill" style="width: ${(level + 1) * 20}%; background-color: ${strengthColors[level]}"></div>
            </div>
            <div class="strength-text" style="color: ${strengthColors[level]}">
                ${strengthLevels[level]}
                ${feedback.length > 0 ? ` - Need: ${feedback.join(', ')}` : ''}
            </div>
        `;
    }

    validatePasswordMatch() {
        const password = document.getElementById('password').value;
        const confirmPassword = document.getElementById('confirmPassword').value;
        const confirmInput = document.getElementById('confirmPassword');

        if (confirmPassword && password !== confirmPassword) {
            confirmInput.setCustomValidity('Passwords do not match');
            confirmInput.classList.add('error');
        } else {
            confirmInput.setCustomValidity('');
            confirmInput.classList.remove('error');
        }
    }

    handleAuthStateChange(user) {
        if (user) {
            // User is signed in
            const currentPage = window.location.pathname;
            
            // Redirect if on auth pages
            if (currentPage.includes('login.html') || currentPage.includes('signup.html')) {
                if (user.email && user.email.includes('admin')) {
                    window.location.href = 'admin.html';
                } else {
                    window.location.href = 'dashboard.html';
                }
            }
        }
    }

    getErrorMessage(error) {
        const errorMessages = {
            'auth/user-not-found': 'No account found with this email address',
            'auth/wrong-password': 'Incorrect password',
            'auth/email-already-in-use': 'An account with this email already exists',
            'auth/weak-password': 'Password is too weak',
            'auth/invalid-email': 'Invalid email address',
            'auth/too-many-requests': 'Too many failed attempts. Please try again later',
            'auth/network-request-failed': 'Network error. Please check your connection'
        };

        return errorMessages[error.code] || error.message || 'An unexpected error occurred';
    }

    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <span>${message}</span>
            <button class="notification-close">&times;</button>
        `;

        document.body.appendChild(notification);

        const closeBtn = notification.querySelector('.notification-close');
        closeBtn.addEventListener('click', () => {
            notification.remove();
        });

        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 5000);
    }
}

// Social login functions removed - using email/password only

// Password toggle function
function togglePassword(inputId) {
    const input = document.getElementById(inputId);
    const toggle = input.parentNode.querySelector('.password-toggle i');
    
    if (input.type === 'password') {
        input.type = 'text';
        toggle.classList.remove('fa-eye');
        toggle.classList.add('fa-eye-slash');
    } else {
        input.type = 'password';
        toggle.classList.remove('fa-eye-slash');
        toggle.classList.add('fa-eye');
    }
}

// Initialize auth manager when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.authManager = new AuthManager();
});