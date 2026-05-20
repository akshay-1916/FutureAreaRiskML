// QR Scanner functionality
let html5QrcodeScanner;

document.addEventListener('DOMContentLoaded', function() {
    initQRScanner();
    setupEventHandlers();
});

function initQRScanner() {
    html5QrcodeScanner = new Html5QrcodeScanner(
        "qr-reader",
        { 
            fps: 10, 
            qrbox: { width: 250, height: 250 },
            aspectRatio: 1.0
        },
        false
    );
    
    html5QrcodeScanner.render(onScanSuccess, onScanFailure);
}

function setupEventHandlers() {
    document.getElementById('processQR').addEventListener('click', processQRData);
    document.getElementById('processManual').addEventListener('click', processManualCode);
}

function onScanSuccess(decodedText, decodedResult) {
    document.getElementById('qr-data').textContent = decodedText;
    document.getElementById('qr-result').style.display = 'block';
    
    // Stop scanning
    html5QrcodeScanner.clear();
    
    showAlert('QR Code scanned successfully!', 'success');
}

function onScanFailure(error) {
    // Handle scan failure silently
}

function processQRData() {
    const qrData = document.getElementById('qr-data').textContent;
    processCode(qrData);
}

function processManualCode() {
    const code = document.getElementById('manualCode').value.trim();
    if (!code) {
        showAlert('Please enter a valid code', 'warning');
        return;
    }
    processCode(code);
}

function processCode(code) {
    try {
        // Check if it's a JSON string (event registration)
        if (code.startsWith('{')) {
            const eventData = JSON.parse(code);
            handleEventRegistration(eventData);
        }
        // Check if it's a payment URL
        else if (code.includes('payment') || code.includes('upi')) {
            handlePaymentCode(code);
        }
        // Check if it's an event code
        else if (code.startsWith('EVENT_')) {
            handleEventCode(code);
        }
        else {
            showAlert('Invalid QR code format', 'danger');
        }
    } catch (error) {
        showAlert('Error processing QR code', 'danger');
    }
}

function handleEventRegistration(eventData) {
    if (eventData.eventId && eventData.eventName) {
        showAlert(`Event detected: ${eventData.eventName}`, 'info');
        
        // Redirect to registration with pre-filled data
        const params = new URLSearchParams(eventData);
        window.location.href = `register.html?${params.toString()}`;
    }
}

function handlePaymentCode(paymentUrl) {
    showAlert('Payment QR detected. Redirecting...', 'info');
    
    // Open payment URL
    window.open(paymentUrl, '_blank');
}

function handleEventCode(eventCode) {
    const eventId = eventCode.replace('EVENT_', '');
    showAlert(`Event code detected: ${eventCode}`, 'info');
    
    // Redirect to specific event
    window.location.href = `events.html#event-${eventId}`;
}

function showAlert(message, type = 'info') {
    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${type} alert-dismissible fade show position-fixed`;
    alertDiv.style.cssText = 'top: 100px; right: 20px; z-index: 9999; min-width: 300px;';
    alertDiv.innerHTML = `
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    
    document.body.appendChild(alertDiv);
    
    setTimeout(() => {
        if (alertDiv.parentNode) {
            alertDiv.remove();
        }
    }, 5000);
}