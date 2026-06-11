// Form Validation
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('contactForm');
    
    if (form) {
        form.addEventListener('submit', function(event) {
            // Prevent default form submission
            event.preventDefault();
            
            // Get form values
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const phone = document.getElementById('phone').value.trim();
            const message = document.getElementById('message').value.trim();
            
            // Validate form
            let isValid = true;
            
            // Name validation
            if (name === '') {
                showError('name', 'Name is required');
                isValid = false;
            } else if (name.length < 3) {
                showError('name', 'Name must be at least 3 characters');
                isValid = false;
            } else {
                showSuccess('name');
            }
            
            // Email validation
            if (email === '') {
                showError('email', 'Email is required');
                isValid = false;
            } else if (!isValidEmail(email)) {
                showError('email', 'Please enter a valid email');
                isValid = false;
            } else {
                showSuccess('email');
            }
            
            // Phone validation
            if (phone === '') {
                showError('phone', 'Phone number is required');
                isValid = false;
            } else if (!isValidPhone(phone)) {
                showError('phone', 'Please enter a valid phone number (10 digits)');
                isValid = false;
            } else {
                showSuccess('phone');
            }
            
            // Message validation
            if (message === '') {
                showError('message', 'Message is required');
                isValid = false;
            } else if (message.length < 10) {
                showError('message', 'Message must be at least 10 characters');
                isValid = false;
            } else {
                showSuccess('message');
            }
            
            // If form is valid
            if (isValid) {
                // Show success message
                alert('Thank you! Your message has been sent successfully.\n\nWe will contact you soon at 9087941015');
                
                // Reset form
                form.reset();
                resetFormValidation();
            }
        });
    }
});

// Function to show error
function showError(fieldId, errorMessage) {
    const field = document.getElementById(fieldId);
    field.classList.add('is-invalid');
    field.classList.remove('is-valid');
    
    // Remove existing feedback
    let feedback = field.nextElementSibling;
    if (feedback && feedback.classList.contains('invalid-feedback')) {
        feedback.remove();
    }
    
    // Add new feedback
    const errorFeedback = document.createElement('div');
    errorFeedback.className = 'invalid-feedback';
    errorFeedback.textContent = errorMessage;
    field.parentNode.insertBefore(errorFeedback, field.nextSibling);
}

// Function to show success
function showSuccess(fieldId) {
    const field = document.getElementById(fieldId);
    field.classList.add('is-valid');
    field.classList.remove('is-invalid');
    
    // Remove existing feedback
    let feedback = field.nextElementSibling;
    if (feedback && (feedback.classList.contains('invalid-feedback') || feedback.classList.contains('valid-feedback'))) {
        feedback.remove();
    }
}

// Function to reset form validation
function resetFormValidation() {
    const inputs = document.querySelectorAll('input, textarea');
    inputs.forEach(input => {
        input.classList.remove('is-valid', 'is-invalid');
        const feedback = input.nextElementSibling;
        if (feedback && (feedback.classList.contains('invalid-feedback') || feedback.classList.contains('valid-feedback'))) {
            feedback.remove();
        }
    });
}

// Email validation function
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Phone validation function
function isValidPhone(phone) {
    const phoneRegex = /^[0-9]{10}$/;
    return phoneRegex.test(phone.replace(/[^0-9]/g, ''));
}

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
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