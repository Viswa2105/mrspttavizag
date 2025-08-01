// ===== CONTACT FUNCTIONALITY =====
// MRSP Table Tennis Academy Contact Form

document.addEventListener('DOMContentLoaded', function() {
    
    // ===== CONTACT FORM VALIDATION =====
    const contactForm = document.getElementById('registration-form');
    
    if (contactForm) {
        setupFormValidation();
        setupFormSubmission();
    }
    
    function setupFormValidation() {
        const inputs = contactForm.querySelectorAll('input, select, textarea');
        
        inputs.forEach(input => {
            // Real-time validation
            input.addEventListener('blur', validateField);
            input.addEventListener('input', clearFieldError);
            
            // Special validation for specific fields
            if (input.type === 'email') {
                input.addEventListener('input', validateEmail);
            }
            
            if (input.type === 'tel') {
                input.addEventListener('input', formatPhoneNumber);
            }
        });
    }
    
    function validateField(e) {
        const field = e.target;
        const value = field.value.trim();
        let isValid = true;
        let errorMessage = '';
        
        // Required field validation
        if (field.hasAttribute('required') && !value) {
            isValid = false;
            errorMessage = 'This field is required.';
        }
        
        // Email validation
        if (field.type === 'email' && value) {
            if (!isValidEmail(value)) {
                isValid = false;
                errorMessage = 'Please enter a valid email address.';
            }
        }
        
        // Phone validation
        if (field.type === 'tel' && value) {
            if (!isValidPhone(value)) {
                isValid = false;
                errorMessage = 'Please enter a valid 10-digit phone number.';
            }
        }
        
        // Name validation
        if (field.id === 'name' && value) {
            if (value.length < 2) {
                isValid = false;
                errorMessage = 'Name must be at least 2 characters long.';
            }
        }
        
        // Age validation
        if (field.id === 'age' && value) {
            const age = parseInt(value.split('-')[0]);
            if (age < 5 || age > 60) {
                isValid = false;
                errorMessage = 'Age must be between 5 and 60 years.';
            }
        }
        
        // Show/hide error
        if (!isValid) {
            showFieldError(field, errorMessage);
        } else {
            hideFieldError(field);
        }
        
        return isValid;
    }
    
    function validateEmail(e) {
        const field = e.target;
        const value = field.value.trim();
        
        if (value && !isValidEmail(value)) {
            showFieldError(field, 'Please enter a valid email address.');
        } else {
            hideFieldError(field);
        }
    }
    
    function formatPhoneNumber(e) {
        const field = e.target;
        let value = field.value.replace(/\D/g, ''); // Remove non-digits
        
        // Limit to 10 digits
        if (value.length > 10) {
            value = value.slice(0, 10);
        }
        
        // Format as XXX-XXX-XXXX
        if (value.length >= 6) {
            value = value.slice(0, 3) + '-' + value.slice(3, 6) + '-' + value.slice(6);
        } else if (value.length >= 3) {
            value = value.slice(0, 3) + '-' + value.slice(3);
        }
        
        field.value = value;
    }
    
    function showFieldError(field, message) {
        hideFieldError(field); // Remove existing error first
        
        const errorDiv = document.createElement('div');
        errorDiv.className = 'field-error';
        errorDiv.textContent = message;
        errorDiv.style.cssText = `
            color: #f44336;
            font-size: 0.8rem;
            margin-top: 0.5rem;
            animation: slideInDown 0.3s ease;
        `;
        
        field.parentNode.appendChild(errorDiv);
        field.style.borderColor = '#f44336';
    }
    
    function hideFieldError(field) {
        const existingError = field.parentNode.querySelector('.field-error');
        if (existingError) {
            existingError.remove();
        }
        field.style.borderColor = '#e9ecef';
    }
    
    function clearFieldError(e) {
        const field = e.target;
        if (field.value.trim()) {
            hideFieldError(field);
        }
    }
    
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }
    
    function isValidPhone(phone) {
        const phoneRegex = /^\d{3}-\d{3}-\d{4}$/;
        return phoneRegex.test(phone);
    }
    
    // ===== FORM SUBMISSION =====
    function setupFormSubmission() {
        contactForm.addEventListener('submit', handleFormSubmission);
    }
    
    function handleFormSubmission(e) {
        e.preventDefault();
        
        // Validate all fields
        const inputs = contactForm.querySelectorAll('input, select, textarea');
        let isFormValid = true;
        
        inputs.forEach(input => {
            if (!validateField({ target: input })) {
                isFormValid = false;
            }
        });
        
        if (!isFormValid) {
            showNotification('Please correct the errors in the form.', 'error');
            return;
        }
        
        // Collect form data
        const formData = new FormData(contactForm);
        const data = Object.fromEntries(formData);
        
        // Show loading state
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        
        submitBtn.innerHTML = '<span class="loading"></span> Submitting...';
        submitBtn.disabled = true;
        
        // Simulate form submission (replace with actual API call)
        simulateFormSubmission(data, submitBtn, originalText);
    }
    
    function simulateFormSubmission(data, submitBtn, originalText) {
        // Simulate API delay
        setTimeout(() => {
            // Success response
            showNotification('Registration submitted successfully! We will contact you within 24 hours.', 'success');
            
            // Reset form
            contactForm.reset();
            
            // Reset button
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
            
            // Clear any remaining errors
            const errors = contactForm.querySelectorAll('.field-error');
            errors.forEach(error => error.remove());
            
            // Log form data (for development)
            console.log('Form submitted:', data);
            
        }, 2000);
    }
    
    // ===== GOOGLE MAPS INTEGRATION =====
    function initializeGoogleMaps() {
        // Check if Google Maps is loaded
        if (typeof google === 'undefined') {
            console.warn('Google Maps not loaded. Please check your API key.');
            return;
        }
        
        // MRSPTTA coordinates (Akkayyapalem, Visakhapatnam)
        const mrspttaLocation = { lat: 17.6868, lng: 83.2185 };
        
        // Create map
        const map = new google.maps.Map(document.querySelector('.map-container iframe'), {
            zoom: 15,
            center: mrspttaLocation,
            styles: getCustomMapStyles()
        });
        
        // Add marker
        const marker = new google.maps.Marker({
            position: mrspttaLocation,
            map: map,
            title: 'MRSP Table Tennis Academy',
            icon: {
                url: 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(`
                    <svg width="40" height="40" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg">
                        <circle cx="20" cy="20" r="18" fill="#ff6b6b" stroke="white" stroke-width="2"/>
                        <text x="20" y="25" text-anchor="middle" fill="white" font-size="12" font-weight="bold">TT</text>
                    </svg>
                `),
                scaledSize: new google.maps.Size(40, 40)
            }
        });
        
        // Add info window
        const infoWindow = new google.maps.InfoWindow({
            content: `
                <div style="padding: 10px; max-width: 200px;">
                    <h3 style="margin: 0 0 5px 0; color: #ff6b6b;">MRSP Table Tennis Academy</h3>
                    <p style="margin: 0; font-size: 12px;">Akkayyapalem, Visakhapatnam</p>
                    <p style="margin: 5px 0 0 0; font-size: 12px;">📞 +91 98765 43210</p>
                </div>
            `
        });
        
        marker.addListener('click', () => {
            infoWindow.open(map, marker);
        });
    }
    
    function getCustomMapStyles() {
        return [
            {
                "featureType": "all",
                "elementType": "geometry.fill",
                "stylers": [{"weight": "2.00"}]
            },
            {
                "featureType": "all",
                "elementType": "geometry.stroke",
                "stylers": [{"color": "#9c9c9c"}]
            },
            {
                "featureType": "all",
                "elementType": "labels.text",
                "stylers": [{"visibility": "on"}]
            },
            {
                "featureType": "landscape",
                "elementType": "all",
                "stylers": [{"color": "#f2f2f2"}]
            },
            {
                "featureType": "landscape",
                "elementType": "geometry.fill",
                "stylers": [{"color": "#ffffff"}]
            },
            {
                "featureType": "landscape.man_made",
                "elementType": "geometry.fill",
                "stylers": [{"color": "#ffffff"}]
            },
            {
                "featureType": "poi",
                "elementType": "all",
                "stylers": [{"visibility": "off"}]
            },
            {
                "featureType": "road",
                "elementType": "all",
                "stylers": [{"saturation": -100}, {"lightness": 45}]
            },
            {
                "featureType": "road",
                "elementType": "geometry.fill",
                "stylers": [{"color": "#eeeeee"}]
            },
            {
                "featureType": "road",
                "elementType": "labels.text.fill",
                "stylers": [{"color": "#7b7b7b"}]
            },
            {
                "featureType": "road",
                "elementType": "labels.text.stroke",
                "stylers": [{"color": "#ffffff"}]
            },
            {
                "featureType": "road.highway",
                "elementType": "all",
                "stylers": [{"visibility": "simplified"}]
            },
            {
                "featureType": "road.arterial",
                "elementType": "labels.icon",
                "stylers": [{"visibility": "off"}]
            },
            {
                "featureType": "transit",
                "elementType": "all",
                "stylers": [{"visibility": "off"}]
            },
            {
                "featureType": "water",
                "elementType": "all",
                "stylers": [{"color": "#46bcec"}, {"visibility": "on"}]
            },
            {
                "featureType": "water",
                "elementType": "geometry.fill",
                "stylers": [{"color": "#c8d7d4"}]
            },
            {
                "featureType": "water",
                "elementType": "labels.text.fill",
                "stylers": [{"color": "#070707"}]
            },
            {
                "featureType": "water",
                "elementType": "labels.text.stroke",
                "stylers": [{"color": "#ffffff"}]
            }
        ];
    }
    
    // ===== CONTACT INFORMATION =====
    function setupContactInfo() {
        const contactItems = document.querySelectorAll('.contact-item');
        
        contactItems.forEach(item => {
            item.addEventListener('click', function() {
                const type = this.querySelector('i').className;
                
                if (type.includes('phone')) {
                    const phoneNumber = this.querySelector('p').textContent.trim();
                    window.open(`tel:${phoneNumber.replace(/\s+/g, '')}`);
                } else if (type.includes('envelope')) {
                    const email = this.querySelector('p').textContent.trim();
                    window.open(`mailto:${email}`);
                } else if (type.includes('map-marker')) {
                    // Open Google Maps
                    window.open('https://maps.google.com/?q=Akkayyapalem,Visakhapatnam,Andhra+Pradesh');
                }
            });
            
            // Add hover effect
            item.style.cursor = 'pointer';
            item.addEventListener('mouseenter', function() {
                this.style.transform = 'translateY(-2px)';
                this.style.transition = 'transform 0.3s ease';
            });
            
            item.addEventListener('mouseleave', function() {
                this.style.transform = 'translateY(0)';
            });
        });
    }
    
    // ===== SOCIAL MEDIA LINKS =====
    function setupSocialLinks() {
        const socialLinks = document.querySelectorAll('.social-link');
        
        socialLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                
                const platform = this.querySelector('i').className;
                let url = '#';
                
                if (platform.includes('facebook')) {
                    url = 'https://facebook.com/mrsptta';
                } else if (platform.includes('instagram')) {
                    url = 'https://instagram.com/mrsptta';
                } else if (platform.includes('youtube')) {
                    url = 'https://youtube.com/@mrsptta';
                } else if (platform.includes('whatsapp')) {
                    url = 'https://wa.me/919876543210';
                }
                
                window.open(url, '_blank');
            });
        });
    }
    
    // ===== NOTIFICATION SYSTEM =====
    function showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <span class="notification-message">${message}</span>
                <button class="notification-close">&times;</button>
            </div>
        `;
        
        // Add styles if not already added
        if (!document.querySelector('#notification-styles')) {
            const style = document.createElement('style');
            style.id = 'notification-styles';
            style.textContent = `
                .notification {
                    position: fixed;
                    top: 20px;
                    right: 20px;
                    background: ${type === 'success' ? '#4CAF50' : type === 'error' ? '#f44336' : '#2196F3'};
                    color: white;
                    padding: 1rem 1.5rem;
                    border-radius: 8px;
                    box-shadow: 0 4px 12px rgba(0,0,0,0.15);
                    z-index: 10000;
                    max-width: 400px;
                    animation: slideInRight 0.3s ease;
                }
                
                .notification-content {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                }
                
                .notification-close {
                    background: none;
                    border: none;
                    color: white;
                    font-size: 1.5rem;
                    cursor: pointer;
                    margin-left: 1rem;
                    padding: 0;
                    line-height: 1;
                }
                
                @keyframes slideInRight {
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
            document.head.appendChild(style);
        }
        
        document.body.appendChild(notification);
        
        // Close button functionality
        const closeBtn = notification.querySelector('.notification-close');
        closeBtn.addEventListener('click', () => {
            notification.remove();
        });
        
        // Auto remove after 5 seconds
        setTimeout(() => {
            if (notification.parentNode) {
                notification.style.animation = 'slideOutRight 0.3s ease';
                setTimeout(() => notification.remove(), 300);
            }
        }, 5000);
    }
    
    // ===== INITIALIZATION =====
    setupContactInfo();
    setupSocialLinks();
    
    // Initialize Google Maps if available
    if (typeof google !== 'undefined') {
        initializeGoogleMaps();
    }
    
    console.log('Contact functionality loaded successfully!');
    
}); 