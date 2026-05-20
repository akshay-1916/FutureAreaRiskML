// Events page functionality
document.addEventListener('DOMContentLoaded', function() {
    AOS.init({ duration: 1000, once: true });
});

// Event details data
const eventDetails = {
    techfest: {
        title: 'Annual Tech Fest 2024',
        description: 'Join us for the biggest technical event featuring AI workshops, coding competitions, robotics exhibitions, and tech talks by industry experts.',
        details: `
            <h6>Event Highlights:</h6>
            <ul>
                <li>AI & Machine Learning Workshops</li>
                <li>Coding Competitions with Cash Prizes</li>
                <li>Robotics Exhibition & Demonstrations</li>
                <li>Tech Talks by Industry Leaders</li>
                <li>Networking Sessions</li>
                <li>Project Showcase</li>
            </ul>
            <h6>Schedule:</h6>
            <p><strong>Day 1:</strong> Workshops & Seminars<br>
            <strong>Day 2:</strong> Competitions & Exhibitions<br>
            <strong>Day 3:</strong> Awards & Networking</p>
            <h6>Registration Fee:</h6>
            <p>₹500 (Includes lunch, snacks, and event kit)</p>
        `
    },
    cultural: {
        title: 'Cultural Day - Rangmanch',
        description: 'Celebrate diversity through music, dance, drama, and art. A three-day cultural extravaganza with competitions and performances.',
        details: `
            <h6>Event Categories:</h6>
            <ul>
                <li>Classical & Folk Dance Competitions</li>
                <li>Singing Competitions (Solo & Group)</li>
                <li>Drama & Theatre Performances</li>
                <li>Art & Craft Exhibitions</li>
                <li>Fashion Show</li>
                <li>Poetry & Literature</li>
            </ul>
            <h6>Prizes:</h6>
            <p>Cash prizes worth ₹50,000 across all categories</p>
            <h6>Registration Fee:</h6>
            <p>₹300 (Includes participation certificate and refreshments)</p>
        `
    },
    hackathon: {
        title: '48hr Hackathon',
        description: 'Code, innovate, and compete in our intensive 48-hour hackathon. Solve real-world problems and win amazing prizes worth ₹1 Lakh.',
        details: `
            <h6>Hackathon Themes:</h6>
            <ul>
                <li>Healthcare & Medical Solutions</li>
                <li>Education Technology</li>
                <li>Environmental Sustainability</li>
                <li>Fintech & Digital Payments</li>
                <li>Smart City Solutions</li>
                <li>Open Innovation</li>
            </ul>
            <h6>Prizes:</h6>
            <p><strong>1st Prize:</strong> ₹50,000<br>
            <strong>2nd Prize:</strong> ₹30,000<br>
            <strong>3rd Prize:</strong> ₹20,000</p>
            <h6>What's Provided:</h6>
            <p>Meals, snacks, workspace, mentorship, and development tools</p>
        `
    },
    sports: {
        title: 'Inter-Department Sports Championship',
        description: 'Inter-department sports competition including cricket, football, basketball, badminton, and athletics.',
        details: `
            <h6>Sports Categories:</h6>
            <ul>
                <li>Cricket (Men's & Women's)</li>
                <li>Football (Men's & Women's)</li>
                <li>Basketball (Mixed Teams)</li>
                <li>Badminton (Singles & Doubles)</li>
                <li>Athletics (Track & Field)</li>
                <li>Table Tennis</li>
            </ul>
            <h6>Tournament Format:</h6>
            <p>Department-wise teams competing in league and knockout formats</p>
            <h6>Registration Fee:</h6>
            <p>₹150 per participant (Includes sports kit and refreshments)</p>
        `
    },
    workshop: {
        title: 'Entrepreneurship Workshop',
        description: 'Learn from successful entrepreneurs about starting your own business. Includes networking session and pitch competition.',
        details: `
            <h6>Workshop Sessions:</h6>
            <ul>
                <li>Idea Generation & Validation</li>
                <li>Business Model Canvas</li>
                <li>Funding & Investment Strategies</li>
                <li>Marketing & Customer Acquisition</li>
                <li>Legal & Regulatory Aspects</li>
                <li>Pitch Presentation Skills</li>
            </ul>
            <h6>Guest Speakers:</h6>
            <p>Successful entrepreneurs, VCs, and industry experts</p>
            <h6>Pitch Competition:</h6>
            <p>Present your business idea and win seed funding up to ₹1 Lakh</p>
        `
    },
    science: {
        title: 'Science Exhibition',
        description: 'Showcase innovative science projects and experiments. Open to all departments with exciting demonstrations.',
        details: `
            <h6>Exhibition Categories:</h6>
            <ul>
                <li>Physics & Engineering Models</li>
                <li>Chemistry Experiments & Innovations</li>
                <li>Biology & Life Sciences Projects</li>
                <li>Environmental Science Solutions</li>
                <li>Mathematics & Statistics Applications</li>
                <li>Interdisciplinary Projects</li>
            </ul>
            <h6>Judging Criteria:</h6>
            <p>Innovation, practicality, presentation, and scientific accuracy</p>
            <h6>Registration Fee:</h6>
            <p>₹100 (Includes exhibition space and materials)</p>
        `
    }
};

// Open event modal with details
function openEventModal(eventKey) {
    const event = eventDetails[eventKey];
    if (event) {
        document.getElementById('modalTitle').textContent = event.title;
        document.getElementById('modalBody').innerHTML = `
            <p class="lead">${event.description}</p>
            ${event.details}
        `;
        
        const modal = new bootstrap.Modal(document.getElementById('eventModal'));
        modal.show();
    }
}

// Generate QR code for event
function generateEventQR(eventKey) {
    const event = eventDetails[eventKey];
    if (!event) return;
    
    const eventData = {
        eventId: eventKey,
        eventName: event.title,
        action: 'register',
        url: `${window.location.origin}/register.html?event=${eventKey}`
    };
    
    // Clear previous QR code
    const qrContainer = document.getElementById('eventQRCode');
    qrContainer.innerHTML = '';
    
    // Create canvas element
    const canvas = document.createElement('canvas');
    qrContainer.appendChild(canvas);
    
    // Generate QR code using QRCode library
    if (typeof QRCode !== 'undefined') {
        new QRCode(qrContainer, {
            text: JSON.stringify(eventData),
            width: 200,
            height: 200,
            colorDark: '#2563eb',
            colorLight: '#ffffff'
        });
    } else {
        // Fallback if QRCode library not loaded
        qrContainer.innerHTML = `
            <div style="width: 200px; height: 200px; background: #f0f0f0; display: flex; align-items: center; justify-content: center; border: 2px solid #2563eb; margin: 0 auto;">
                <div style="text-align: center; padding: 20px;">
                    <div style="font-size: 24px; margin-bottom: 10px;">📱</div>
                    <div style="font-size: 12px; color: #666;">${event.title}</div>
                    <div style="font-size: 10px; color: #999; margin-top: 5px;">Event QR Code</div>
                </div>
            </div>
        `;
    }
    
    // Show modal
    const modal = new bootstrap.Modal(document.getElementById('qrModal'));
    modal.show();
    
    // Setup download functionality
    document.getElementById('downloadQR').onclick = () => downloadQR(event.title);
}

// Download QR code
function downloadQR(eventName) {
    const canvas = document.querySelector('#eventQRCode canvas');
    if (canvas) {
        const link = document.createElement('a');
        link.download = `${eventName.replace(/\s+/g, '_')}_QR.png`;
        link.href = canvas.toDataURL();
        link.click();
    } else {
        alert('QR code not available for download');
    }
}