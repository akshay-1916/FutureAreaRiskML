// Registration page functionality
let registrationData = {};
let currentStep = 'form';

document.addEventListener('DOMContentLoaded', function() {
    AOS.init({ duration: 1000, once: true });
    setupEventHandlers();
});

function setupEventHandlers() {
    document.getElementById('authenticateBtn').addEventListener('click', authenticateUser);
    
    // Form validation
    const form = document.getElementById('registrationForm');
    const inputs = form.querySelectorAll('input, select');
    inputs.forEach(input => {
        input.addEventListener('blur', validateField);
    });
}

function validateField(e) {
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
    
    if (field.type === 'tel' && value && !isValidPhone(value)) {
        field.classList.add('is-invalid');
        return false;
    }
    
    if (field.id === 'prnNumber' && value && value.length > 14) {
        field.classList.add('is-invalid');
        return false;
    }
    
    field.classList.add('is-valid');
    return true;
}

function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function isValidPhone(phone) {
    return /^[\+]?[1-9][\d]{9,14}$/.test(phone.replace(/\s/g, ''));
}

function validateForm() {
    const name = document.getElementById('name').value.trim();
    const department = document.getElementById('department').value;
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const eventName = document.getElementById('eventName').value;
    const prnNumber = document.getElementById('prnNumber').value.trim();
    const password = document.getElementById('password').value.trim();
    
    if (!name || !department || !email || !phone || !eventName || !prnNumber || !password) {
        showAlert('Please fill in all required fields.', 'warning');
        return false;
    }
    
    if (!isValidEmail(email)) {
        showAlert('Please enter a valid email address.', 'warning');
        return false;
    }
    
    if (!isValidPhone(phone)) {
        showAlert('Please enter a valid phone number.', 'warning');
        return false;
    }
    
    if (prnNumber.length > 14) {
        showAlert('PRN Number must be 14 characters or less.', 'warning');
        return false;
    }
    
    return true;
}

async function authenticateUser() {
    if (!validateForm()) return;
    
    const prnNumber = document.getElementById('prnNumber').value.trim();
    const password = document.getElementById('password').value.trim();
    
    const button = document.getElementById('authenticateBtn');
    
    // Store registration data
    registrationData = {
        name: document.getElementById('name').value.trim(),
        department: document.getElementById('department').value,
        email: document.getElementById('email').value.trim(),
        phone: document.getElementById('phone').value.trim(),
        eventName: document.getElementById('eventName').value,
        prnNumber: prnNumber
    };
    
    showLoading(button);
    
    try {
        const response = await fetch('/api/authenticate', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ prnNumber, password })
        });
        
        const result = await response.json();
        
        if (result.success) {
            showAlert('Authentication successful!', 'success');
            showPaymentSection();
        } else {
            showAlert(result.message || 'Invalid PRN Number or Password.', 'danger');
        }
    } catch (error) {
        console.error('Authentication Error:', error);
        showAlert('Authentication failed. Please try again.', 'danger');
    } finally {
        hideLoading(button, 'Authenticate & Proceed to Payment');
    }
}

function showPaymentSection() {
    document.getElementById('paymentSection').style.display = 'block';
    document.getElementById('paymentSection').scrollIntoView({ behavior: 'smooth' });
    currentStep = 'payment';
    
    // Setup payment option handlers
    setupPaymentOptions();
}

function setupPaymentOptions() {
    const eventFees = {
        'Annual Tech Fest 2024': 500,
        'Cultural Day - Rangmanch': 300,
        '48hr Hackathon': 200,
        'Inter-Department Sports': 150,
        'Entrepreneurship Workshop': 400,
        'Science Exhibition': 100
    };
    
    const amount = eventFees[registrationData.eventName] || 100;
    const upiAmountEl = document.getElementById('upiAmount');
    if (upiAmountEl) {
        upiAmountEl.textContent = `₹${amount}`;
    }
    
    // Remove existing event listeners to prevent duplicates
    const razorpayBtn = document.getElementById('razorpayBtn');
    const qrPayBtn = document.getElementById('qrPayBtn');
    const upiBtn = document.getElementById('upiBtn');
    
    if (razorpayBtn) {
        razorpayBtn.replaceWith(razorpayBtn.cloneNode(true));
        document.getElementById('razorpayBtn').addEventListener('click', () => initiatePayment('razorpay'));
    }
    
    if (qrPayBtn) {
        qrPayBtn.replaceWith(qrPayBtn.cloneNode(true));
        document.getElementById('qrPayBtn').addEventListener('click', () => showQRPayment(amount));
    }
    
    if (upiBtn) {
        upiBtn.replaceWith(upiBtn.cloneNode(true));
        document.getElementById('upiBtn').addEventListener('click', () => showUPIPayment());
    }
}

function showQRPayment(amount) {
    const qrDiv = document.getElementById('qrPaymentDiv');
    const upiDiv = document.getElementById('upiPaymentDiv');
    
    if (qrDiv) qrDiv.style.display = 'block';
    if (upiDiv) upiDiv.style.display = 'none';
    
    const qrContainer = document.getElementById('paymentQR');
    if (!qrContainer) return;
    
    const upiString = `upi://pay?pa=eventhub@upi&pn=EventHub&am=${amount}&cu=INR&tn=Event Registration`;
    
    qrContainer.innerHTML = `
        <div style="background: white; padding: 20px; border-radius: 10px; display: inline-block;">
            <div id="qrcode"></div>
        </div>
    `;
    
    if (typeof QRCode !== 'undefined') {
        new QRCode(document.getElementById('qrcode'), {
            text: upiString,
            width: 200,
            height: 200,
            colorDark: '#2563eb',
            colorLight: '#ffffff'
        });
    } else {
        document.getElementById('qrcode').innerHTML = `
            <div style="width: 200px; height: 200px; background: #f0f0f0; display: flex; align-items: center; justify-content: center; border: 2px solid #2563eb;">
                <div style="text-align: center;">
                    <div style="font-size: 24px; margin-bottom: 10px;">💳</div>
                    <div style="font-size: 12px; color: #666;">Payment QR</div>
                    <div style="font-size: 10px; color: #999; margin-top: 5px;">₹${amount}</div>
                </div>
            </div>
        `;
    }
    
    // Setup confirm button
    setTimeout(() => {
        const confirmBtn = document.getElementById('confirmQRPayment');
        if (confirmBtn) {
            confirmBtn.replaceWith(confirmBtn.cloneNode(true));
            document.getElementById('confirmQRPayment').addEventListener('click', () => confirmPayment('qr'));
        }
    }, 100);
}

function showUPIPayment() {
    const upiDiv = document.getElementById('upiPaymentDiv');
    const qrDiv = document.getElementById('qrPaymentDiv');
    
    if (upiDiv) upiDiv.style.display = 'block';
    if (qrDiv) qrDiv.style.display = 'none';
    
    // Setup confirm button
    setTimeout(() => {
        const confirmBtn = document.getElementById('confirmUPIPayment');
        if (confirmBtn) {
            confirmBtn.replaceWith(confirmBtn.cloneNode(true));
            document.getElementById('confirmUPIPayment').addEventListener('click', () => confirmUPIPayment());
        }
    }, 100);
}

function confirmPayment(method) {
    showAlert('Payment confirmation received! Processing...', 'success');
    
    // Simulate payment verification
    setTimeout(() => {
        handlePaymentSuccess('manual_' + Date.now());
    }, 2000);
}

function confirmUPIPayment() {
    const upiRef = document.getElementById('upiRef').value.trim();
    
    if (!upiRef) {
        showAlert('Please enter UPI reference ID', 'warning');
        return;
    }
    
    confirmPayment('upi');
}

async function initiatePayment(method = 'razorpay') {
    if (method !== 'razorpay') return;
    const eventFees = {
        'Annual Tech Fest 2024': 500,
        'Cultural Day - Rangmanch': 300,
        '48hr Hackathon': 200,
        'Inter-Department Sports': 150,
        'Entrepreneurship Workshop': 400,
        'Science Exhibition': 100
    };
    
    const amount = eventFees[registrationData.eventName] || 100;
    
    try {
        // Create order
        const orderResponse = await fetch('/api/create-order', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ amount })
        });
        
        const orderResult = await orderResponse.json();
        
        if (!orderResult.success) {
            showAlert('Failed to create payment order.', 'danger');
            return;
        }
        
        // Configure Razorpay
        const options = {
            key: 'rzp_test_1234567890', // Replace with your Razorpay key
            amount: orderResult.order.amount,
            currency: orderResult.order.currency,
            name: 'EventHub',
            description: `Registration for ${registrationData.eventName}`,
            order_id: orderResult.order.id,
            handler: function(response) {
                handlePaymentSuccess(response.razorpay_payment_id);
            },
            prefill: {
                name: registrationData.name,
                email: registrationData.email,
                contact: registrationData.phone
            },
            theme: {
                color: '#2563eb'
            },
            modal: {
                ondismiss: function() {
                    showAlert('Payment cancelled. You can try again.', 'info');
                }
            }
        };
        
        const rzp = new Razorpay(options);
        rzp.open();
        
    } catch (error) {
        console.error('Payment Error:', error);
        showAlert('Failed to initiate payment. Please try again.', 'danger');
    }
}

async function handlePaymentSuccess(paymentId) {
    try {
        const response = await fetch('/api/verify-payment', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                paymentId,
                registrationData
            })
        });
        
        const result = await response.json();
        
        if (result.success) {
            showSuccessSection();
        } else {
            showAlert('Payment verification failed. Please contact support.', 'danger');
        }
    } catch (error) {
        console.error('Payment Verification Error:', error);
        showAlert('Registration failed. Please contact support.', 'danger');
    }
}

function showSuccessSection() {
    // Show success popup modal
    const successModal = `
        <div class="modal fade" id="successModal" tabindex="-1" data-bs-backdrop="static">
            <div class="modal-dialog modal-dialog-centered">
                <div class="modal-content">
                    <div class="modal-body text-center p-5">
                        <div class="success-animation">
                            <div class="success-icon" style="font-size: 4rem; color: #28a745; margin-bottom: 20px;">🎉</div>
                            <h3 class="text-success mb-3">Registration Successful!</h3>
                            <p class="mb-4">Congratulations! You have successfully registered for <strong>${registrationData.eventName}</strong></p>
                            <div class="alert alert-info text-start">
                                <strong>Next Steps:</strong><br>
                                • <strong>Payment:</strong> Complete payment using any of the 3 methods (Card/UPI, QR Code, Direct UPI)<br>
                                • <strong>QR Code:</strong> Scan the payment QR with any UPI app for instant payment<br>
                                • <strong>Confirmation:</strong> You'll receive email and SMS confirmation after payment<br>
                                • <strong>Event Access:</strong> Show your registration confirmation at the event venue
                            </div>
                            <div class="d-grid gap-2">
                                <button class="btn btn-custom" onclick="location.href='events.html'">Register for More Events</button>
                                <button class="btn btn-outline-primary" onclick="location.href='index.html'">Back to Home</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    document.body.insertAdjacentHTML('beforeend', successModal);
    const modal = new bootstrap.Modal(document.getElementById('successModal'));
    modal.show();
    
    currentStep = 'success';
}