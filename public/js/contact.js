// Contact page functionality
document.addEventListener('DOMContentLoaded', function() {
    AOS.init({ duration: 1000, once: true });
    setupContactForm();
});

function setupContactForm() {
    const form = document.getElementById('contactForm');
    form.addEventListener('submit', handleContactSubmit);
    
    // Real-time validation
    const inputs = form.querySelectorAll('input, textarea, select');
    inputs.forEach(input => {
        input.addEventListener('blur', validateContactField);
    });
}

function validateContactField(e) {
    const field = e.target;
    const value = field.value.trim();
    
    field.classList.remove('is-invalid', 'is-valid');
    
    if (!value && field.required) {
        field.classList.add('is-invalid');
        return false;
    }
    
    if (field.type === 'email' && value && !isValidEmail(value)) {
        field.classList.add('is-invalid');
        return false;
    }
    
    if (field.id === 'contactMessage' && value.length < 10) {
        field.classList.add('is-invalid');
        return false;
    }
    
    field.classList.add('is-valid');
    return true;
}

function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

async function handleContactSubmit(e) {
    e.preventDefault();
    
    const form = e.target;
    const submitBtn = form.querySelector('button[type="submit"]');
    
    // Get form data
    const name = document.getElementById('contactName').value.trim();
    const email = document.getElementById('contactEmail').value.trim();
    const subject = document.getElementById('contactSubject').value;
    const message = document.getElementById('contactMessage').value.trim();
    
    // Validate form
    if (!name || !email || !message) {
        showAlert('Please fill in all required fields.', 'warning');
        return;
    }
    
    if (!isValidEmail(email)) {
        showAlert('Please enter a valid email address.', 'warning');
        return;
    }
    
    if (message.length < 10) {
        showAlert('Message must be at least 10 characters long.', 'warning');
        return;
    }
    
    showLoading(submitBtn);
    
    try {
        // Simulate API call (replace with actual endpoint if needed)
        await new Promise(resolve => setTimeout(resolve, 1500));
        
        // Show success message
        showSuccessMessage();
        
        // Reset form
        form.reset();
        form.querySelectorAll('.is-valid, .is-invalid').forEach(el => {
            el.classList.remove('is-valid', 'is-invalid');
        });
        
    } catch (error) {
        console.error('Contact Error:', error);
        showAlert('Failed to send message. Please try again.', 'danger');
    } finally {
        hideLoading(submitBtn, 'Send Message');
    }
}

function showSuccessMessage() {
    const form = document.getElementById('contactForm');
    const successDiv = document.getElementById('successMessage');
    
    form.style.display = 'none';
    successDiv.style.display = 'block';
    
    showAlert('Message sent successfully! We will get back to you soon.', 'success');
}

function resetContactForm() {
    const form = document.getElementById('contactForm');
    const successDiv = document.getElementById('successMessage');
    
    form.style.display = 'block';
    successDiv.style.display = 'none';
    
    form.reset();
}