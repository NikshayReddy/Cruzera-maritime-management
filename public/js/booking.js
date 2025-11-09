// Booking System JavaScript
class BookingSystem {
    constructor() {
        this.currentStep = 1;
        this.maxSteps = 4;
        this.selectedCruise = null;
        this.selectedCabin = null;
        this.bookingData = {};
        this.cruises = [];
        this.init();
    }

    async init() {
        try {
            await this.loadCruises();
            this.initEventListeners();
            this.updateStepDisplay();
            
            // Check if cruise is pre-selected from URL
            const urlParams = new URLSearchParams(window.location.search);
            const cruiseId = urlParams.get('cruise');
            if (cruiseId) {
                this.selectCruise(cruiseId);
            }
            
            console.log('Booking system initialized');
        } catch (error) {
            console.error('Error initializing booking system:', error);
        }
    }

    initEventListeners() {
        // Navigation buttons
        const nextBtn = document.getElementById('nextBtn');
        const prevBtn = document.getElementById('prevBtn');
        const bookBtn = document.getElementById('bookBtn');

        if (nextBtn) {
            nextBtn.addEventListener('click', () => this.nextStep());
        }
        
        if (prevBtn) {
            prevBtn.addEventListener('click', () => this.prevStep());
        }
        
        if (bookBtn) {
            bookBtn.addEventListener('click', () => this.completeBooking());
        }

        // Cabin type selection
        document.querySelectorAll('.cabin-type').forEach(cabin => {
            cabin.addEventListener('click', () => {
                document.querySelectorAll('.cabin-type').forEach(c => c.classList.remove('selected'));
                cabin.classList.add('selected');
                
                const cabinType = cabin.dataset.cabin;
                const cabinPrices = {
                    interior: 899,
                    oceanview: 1199,
                    balcony: 1599,
                    suite: 2299
                };
                
                this.selectedCabin = {
                    type: cabinType,
                    price: cabinPrices[cabinType] || 899,
                    name: cabin.querySelector('h4')?.textContent || cabinType
                };
                
                console.log('Selected cabin:', this.selectedCabin);
                this.updateSummary();
            });
        });

        // Form validation
        this.initFormValidation();
    }

    initFormValidation() {
        // Add real-time validation for form fields
        const requiredFields = document.querySelectorAll('input[required], select[required], textarea[required]');
        
        requiredFields.forEach(field => {
            field.addEventListener('blur', () => this.validateField(field));
            field.addEventListener('input', () => this.clearFieldError(field));
        });

        // Format card number
        const cardNumber = document.getElementById('cardNumber');
        if (cardNumber) {
            cardNumber.addEventListener('input', (e) => {
                let value = e.target.value.replace(/\s/g, '').replace(/[^0-9]/gi, '');
                let formattedValue = value.match(/.{1,4}/g)?.join(' ') || value;
                e.target.value = formattedValue;
            });
        }
    }

    nextStep() {
        if (this.validateCurrentStep()) {
            if (this.currentStep < this.maxSteps) {
                this.currentStep++;
                this.updateStepDisplay();
                this.updateSummary();
            }
        }
    }

    prevStep() {
        if (this.currentStep > 1) {
            this.currentStep--;
            this.updateStepDisplay();
        }
    }

    updateStepDisplay() {
        // Update step indicators
        document.querySelectorAll('.step').forEach((step, index) => {
            const stepNumber = index + 1;
            step.classList.remove('active', 'completed');
            
            if (stepNumber < this.currentStep) {
                step.classList.add('completed');
            } else if (stepNumber === this.currentStep) {
                step.classList.add('active');
            }
        });

        // Show/hide form sections
        for (let i = 1; i <= this.maxSteps; i++) {
            const section = document.getElementById(`step${i}`);
            if (section) {
                if (i === this.currentStep) {
                    section.classList.remove('hidden');
                } else {
                    section.classList.add('hidden');
                }
            }
        }

        // Update navigation buttons
        const nextBtn = document.getElementById('nextBtn');
        const prevBtn = document.getElementById('prevBtn');
        const bookBtn = document.getElementById('bookBtn');

        if (prevBtn) {
            if (this.currentStep === 1) {
                prevBtn.classList.add('hidden');
            } else {
                prevBtn.classList.remove('hidden');
            }
        }

        if (nextBtn && bookBtn) {
            if (this.currentStep === this.maxSteps) {
                nextBtn.classList.add('hidden');
                bookBtn.classList.remove('hidden');
            } else {
                nextBtn.classList.remove('hidden');
                bookBtn.classList.add('hidden');
            }
        }
    }

    validateCurrentStep() {
        switch (this.currentStep) {
            case 1:
                if (!this.selectedCruise) {
                    this.showNotification('Please select a cruise', 'warning');
                    return false;
                }
                break;
            case 2:
                if (!this.selectedCabin) {
                    this.showNotification('Please select a cabin type', 'warning');
                    return false;
                }
                break;
            case 3:
                const requiredFields = ['firstName', 'lastName', 'email', 'phone', 'dateOfBirth', 'nationality'];
                for (const fieldId of requiredFields) {
                    const field = document.getElementById(fieldId);
                    if (!field || !field.value.trim()) {
                        this.showNotification('Please fill in all required fields', 'warning');
                        if (field) field.focus();
                        return false;
                    }
                }
                break;
            case 4:
                const paymentFields = ['cardNumber', 'cardName', 'expiryDate', 'cvv', 'billingAddress'];
                for (const fieldId of paymentFields) {
                    const field = document.getElementById(fieldId);
                    if (!field || !field.value.trim()) {
                        this.showNotification('Please fill in all payment information', 'warning');
                        if (field) field.focus();
                        return false;
                    }
                }
                break;
        }
        return true;
    }

    validateField(field) {
        const value = field.value.trim();
        let isValid = true;
        let message = '';

        // Remove existing error styling
        field.classList.remove('error');

        if (field.hasAttribute('required') && !value) {
            isValid = false;
            message = 'This field is required';
        } else if (field.type === 'email' && value) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(value)) {
                isValid = false;
                message = 'Please enter a valid email address';
            }
        }

        if (!isValid) {
            field.classList.add('error');
            this.showFieldError(field, message);
        }

        return isValid;
    }

    clearFieldError(field) {
        field.classList.remove('error');
        const errorElement = field.parentNode.querySelector('.field-error');
        if (errorElement) {
            errorElement.remove();
        }
    }

    showFieldError(field, message) {
        this.clearFieldError(field);
        const errorElement = document.createElement('div');
        errorElement.className = 'field-error';
        errorElement.textContent = message;
        field.parentNode.appendChild(errorElement);
    }

    updateSummary() {
        const summaryContent = document.getElementById('summaryContent');
        if (!summaryContent) return;

        if (!this.selectedCruise) {
            summaryContent.innerHTML = '<p class="text-center">Select a cruise to see pricing details</p>';
            return;
        }

        const adults = parseInt(document.getElementById('adults')?.value || 2);
        const children = parseInt(document.getElementById('children')?.value || 0);
        
        const basePrice = this.selectedCabin?.price || 899;
        const adultPrice = basePrice;
        const childPrice = basePrice * 0.7; // 30% discount for children
        
        const subtotal = (adultPrice * adults) + (childPrice * children);
        const taxes = subtotal * 0.15; // 15% taxes and fees
        const total = subtotal + taxes;

        summaryContent.innerHTML = `
            <div class="summary-item">
                <span>Cruise:</span>
                <span>${this.selectedCruise.name}</span>
            </div>
            ${this.selectedCabin ? `
            <div class="summary-item">
                <span>Cabin:</span>
                <span>${this.getCabinName(this.selectedCabin.type)}</span>
            </div>
            ` : ''}
            <div class="summary-item">
                <span>Adults (${adults}):</span>
                <span>$${(adultPrice * adults).toLocaleString()}</span>
            </div>
            ${children > 0 ? `
            <div class="summary-item">
                <span>Children (${children}):</span>
                <span>$${(childPrice * children).toLocaleString()}</span>
            </div>
            ` : ''}
            <div class="summary-item">
                <span>Subtotal:</span>
                <span>$${subtotal.toLocaleString()}</span>
            </div>
            <div class="summary-item">
                <span>Taxes & Fees:</span>
                <span>$${taxes.toLocaleString()}</span>
            </div>
            <div class="summary-total">
                <span>Total:</span>
                <span>$${total.toLocaleString()}</span>
            </div>
        `;
    }

    getCabinName(cabinType) {
        const cabinNames = {
            interior: 'Interior Cabin',
            oceanview: 'Ocean View',
            balcony: 'Balcony Suite',
            suite: 'Luxury Suite'
        };
        return cabinNames[cabinType] || cabinType;
    }

    async completeBooking() {
        console.log('Complete booking called');
        
        if (!this.validateCurrentStep()) {
            console.log('Validation failed');
            return;
        }

        try {
            // Show loading state
            const bookBtn = document.getElementById('bookBtn');
            if (!bookBtn) {
                console.error('Book button not found');
                return;
            }
            
            const originalText = bookBtn.textContent;
            bookBtn.textContent = 'Processing...';
            bookBtn.disabled = true;
            console.log('Button state updated to processing');

            // Collect all booking data
            const bookingId = this.generateBookingId();
            console.log('Generated booking ID:', bookingId);
            
            this.bookingData = {
                bookingId: bookingId,
                cruise: this.selectedCruise,
                cabin: this.selectedCabin,
                guests: {
                    adults: parseInt(document.getElementById('adults')?.value || 2),
                    children: parseInt(document.getElementById('children')?.value || 0)
                },
                primaryGuest: {
                    firstName: document.getElementById('firstName')?.value || '',
                    lastName: document.getElementById('lastName')?.value || '',
                    email: document.getElementById('email')?.value || '',
                    phone: document.getElementById('phone')?.value || '',
                    dateOfBirth: document.getElementById('dateOfBirth')?.value || '',
                    nationality: document.getElementById('nationality')?.value || ''
                },
                payment: {
                    cardNumber: document.getElementById('cardNumber')?.value || '',
                    cardName: document.getElementById('cardName')?.value || '',
                    expiryDate: document.getElementById('expiryDate')?.value || '',
                    cvv: document.getElementById('cvv')?.value || '',
                    billingAddress: document.getElementById('billingAddress')?.value || ''
                },
                bookingDate: new Date().toISOString(),
                totalAmount: this.calculateTotal()
            };
            
            console.log('Booking data collected:', this.bookingData);

            // Simulate API call (simple delay)
            console.log('Starting booking process...');
            await new Promise(resolve => setTimeout(resolve, 1500));
            console.log('Booking process completed');

            // Store booking data for confirmation page
            localStorage.setItem('lastBooking', JSON.stringify({
                bookingId: this.bookingData.bookingId,
                cruiseName: this.selectedCruise.name,
                passengerName: `${this.bookingData.primaryGuest.firstName} ${this.bookingData.primaryGuest.lastName}`,
                departureDate: this.selectedCruise.departureDate || 'March 15, 2024',
                roomType: this.selectedCabin.type,
                totalAmount: this.calculateTotal()
            }));

            // Show success message
            this.showNotification('Booking completed successfully! Redirecting...', 'success');
            
            // Reset button to show completion
            const bookBtnFinal = document.getElementById('bookBtn');
            if (bookBtnFinal) {
                bookBtnFinal.textContent = 'Booking Complete!';
                bookBtnFinal.style.background = '#28a745';
            }
            
            // Redirect to confirmation page
            console.log('Redirecting to confirmation page...');
            setTimeout(() => {
                const confirmationUrl = `confirmation.html?booking=${this.bookingData.bookingId}`;
                console.log('Redirecting to:', confirmationUrl);
                window.location.href = confirmationUrl;
            }, 1500);

        } catch (error) {
            console.error('Booking error:', error);
            this.showNotification('Error processing booking. Please try again.', 'error');
            
            // Reset button
            const bookBtn = document.getElementById('bookBtn');
            if (bookBtn) {
                bookBtn.textContent = 'Complete Booking';
                bookBtn.disabled = false;
            }
        } finally {
            // Ensure button is reset in all cases
            const bookBtn = document.getElementById('bookBtn');
            if (bookBtn && !bookBtn.textContent.includes('Processing')) {
                bookBtn.disabled = false;
            }
        }
    }

    generateBookingId() {
        return 'CRM-' + Date.now() + '-' + Math.random().toString(36).substr(2, 9).toUpperCase();
    }

    // Calculate total booking amount
    calculateTotal() {
        if (!this.selectedCabin) return 0;
        
        const adults = parseInt(document.getElementById('adults')?.value || 2);
        const children = parseInt(document.getElementById('children')?.value || 0);
        
        const basePrice = this.selectedCabin.price || 899;
        const adultPrice = basePrice;
        const childPrice = basePrice * 0.7; // 30% discount for children
        
        const subtotal = (adultPrice * adults) + (childPrice * children);
        const taxes = subtotal * 0.15; // 15% taxes and fees
        
        return Math.round(subtotal + taxes);
    }

    showNotification(message, type = 'info') {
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
            background: ${type === 'success' ? '#28a745' : type === 'error' ? '#dc3545' : type === 'warning' ? '#ffc107' : '#17a2b8'};
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 3000);
    }

    // Load available cruises
    async loadCruises() {
        try {
            // Sample cruise data
            this.cruises = [
                {
                    id: '1',
                    name: 'Caribbean Paradise',
                    destination: 'Caribbean Islands',
                    duration: 7,
                    description: 'Experience the beauty of the Caribbean with crystal clear waters and tropical islands.',
                    departureDate: '2024-03-15',
                    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=300&h=200&fit=crop',
                    pricing: {
                        interior: { from: 899, available: 45 },
                        oceanview: { from: 1199, available: 32 },
                        balcony: { from: 1599, available: 28 },
                        suite: { from: 2299, available: 12 }
                    }
                },
                {
                    id: '2',
                    name: 'Mediterranean Odyssey',
                    destination: 'Mediterranean Sea',
                    duration: 10,
                    description: 'Explore ancient ports and stunning coastlines of the Mediterranean.',
                    departureDate: '2024-06-20',
                    image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=300&h=200&fit=crop',
                    pricing: {
                        interior: { from: 1299, available: 38 },
                        oceanview: { from: 1699, available: 25 },
                        balcony: { from: 2199, available: 20 },
                        suite: { from: 3299, available: 8 }
                    }
                },
                {
                    id: '3',
                    name: 'Alaska Adventure',
                    destination: 'Alaska',
                    duration: 14,
                    description: 'Witness breathtaking glaciers and wildlife in the pristine Alaskan wilderness.',
                    departureDate: '2024-08-10',
                    image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=200&fit=crop',
                    pricing: {
                        interior: { from: 1899, available: 42 },
                        oceanview: { from: 2399, available: 30 },
                        balcony: { from: 2899, available: 25 },
                        suite: { from: 4299, available: 10 }
                    }
                },
                {
                    id: '4',
                    name: 'Norwegian Fjords',
                    destination: 'Norway',
                    duration: 12,
                    description: 'Sail through dramatic fjords and experience the natural beauty of Norway.',
                    departureDate: '2024-07-05',
                    image: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=300&h=200&fit=crop',
                    pricing: {
                        interior: { from: 1599, available: 35 },
                        oceanview: { from: 2099, available: 28 },
                        balcony: { from: 2599, available: 22 },
                        suite: { from: 3899, available: 6 }
                    }
                }
            ];

            this.displayCruises();
        } catch (error) {
            console.error('Error loading cruises:', error);
        }
    }

    // Display cruises in the selection area
    displayCruises() {
        const cruiseSelection = document.getElementById('cruiseSelection');
        if (!cruiseSelection) return;

        let cruisesHtml = '';
        this.cruises.forEach(cruise => {
            cruisesHtml += `
                <div class="cruise-option" data-cruise-id="${cruise.id}">
                    <div class="cruise-image">
                        <img src="${cruise.image}" alt="${cruise.name}" onerror="this.src='https://via.placeholder.com/300x200?text=Cruise+Image'">
                    </div>
                    <div class="cruise-info">
                        <h4>${cruise.name}</h4>
                        <p><i class="fas fa-map-marker-alt"></i> ${cruise.destination}</p>
                        <p><i class="fas fa-calendar"></i> ${cruise.duration} days</p>
                        <p><i class="fas fa-calendar-alt"></i> Departs: ${new Date(cruise.departureDate).toLocaleDateString()}</p>
                        <p class="cruise-description">${cruise.description}</p>
                        <div class="cruise-price">From $${cruise.pricing.interior.from.toLocaleString()}</div>
                        <button class="btn btn-primary select-cruise-btn" onclick="bookingSystem.selectCruise('${cruise.id}')">
                            Select This Cruise
                        </button>
                    </div>
                </div>
            `;
        });

        cruiseSelection.innerHTML = cruisesHtml;
    }

    // Select a cruise
    selectCruise(cruiseId) {
        this.selectedCruise = this.cruises.find(cruise => cruise.id === cruiseId);
        if (this.selectedCruise) {
            console.log('Selected cruise:', this.selectedCruise);
            
            // Highlight selected cruise
            document.querySelectorAll('.cruise-option').forEach(option => {
                option.classList.remove('selected');
            });
            document.querySelector(`[data-cruise-id="${cruiseId}"]`).classList.add('selected');
            
            // Update summary
            this.updateSummary();
            
            // Enable next step
            this.nextStep();
        }
    }
}

// Initialize booking system when page loads
document.addEventListener('DOMContentLoaded', function() {
    console.log('Initializing BookingSystem...');
    
    // Wait for all scripts to load
    setTimeout(() => {
        try {
            window.bookingSystem = new BookingSystem();
            console.log('BookingSystem initialized successfully');
        } catch (error) {
            console.error('Error initializing BookingSystem:', error);
        }
    }, 100);
});