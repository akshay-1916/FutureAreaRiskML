# College Event Management System 🎓

A modern, responsive web application for managing college events with seamless registration, SMS OTP verification, and secure online payments.

## 🌟 Features

- **Modern UI/UX**: Clean, professional design with blue and white theme
- **Responsive Design**: Works perfectly on all devices (mobile, tablet, desktop)
- **Smooth Animations**: AOS.js powered scroll animations
- **SMS OTP Verification**: Secure phone number verification using Twilio
- **Online Payments**: Integrated Razorpay payment gateway
- **Event Management**: Browse and register for various college events
- **Contact System**: Contact form with validation

## 🛠️ Tech Stack

### Frontend
- **HTML5** - Semantic markup
- **CSS3** - Modern styling with custom properties
- **JavaScript (ES6+)** - Interactive functionality
- **Bootstrap 5** - Responsive framework
- **AOS.js** - Scroll animations
- **Poppins Font** - Modern typography

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database (optional)
- **Twilio** - SMS OTP service
- **Razorpay** - Payment gateway

## 📋 Prerequisites

- Node.js (v14 or higher)
- MongoDB (optional, for storing registrations)
- Twilio account for SMS OTP
- Razorpay account for payments

## 🚀 Quick Start

### 1. Clone & Install
```bash
git clone <repository-url>
cd college-event-system
npm install
```

### 2. Environment Setup
Create a `.env` file in the root directory:

```env
PORT=3000
MONGODB_URI=mongodb://localhost:27017/college_events
TWILIO_ACCOUNT_SID=your_twilio_account_sid
TWILIO_AUTH_TOKEN=your_twilio_auth_token
TWILIO_PHONE_NUMBER=your_twilio_phone_number
RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret
```

### 3. Twilio Setup
1. Sign up at [Twilio](https://www.twilio.com)
2. Get your Account SID and Auth Token from the dashboard
3. Purchase a phone number for sending SMS
4. Update the credentials in `.env` file

### 4. Razorpay Setup
1. Sign up at [Razorpay](https://razorpay.com)
2. Get your Key ID and Key Secret from the dashboard
3. Update the credentials in `.env` file
4. Update the Razorpay key in `public/js/register.js` (line 185)

### 5. Start the Application
```bash
# Development mode
npm run dev

# Production mode
npm start
```

Visit `http://localhost:3000` to see the application.

## 📱 Pages Overview

### 1. Home Page (`index.html`)
- Hero section with animated banner
- Feature highlights
- Upcoming events preview
- Call-to-action sections

### 2. Events Page (`events.html`)
- Grid layout of all events
- Event cards with hover animations
- Modal popups with detailed information
- Direct registration links

### 3. Registration Page (`register.html`)
- Multi-step registration form
- SMS OTP verification
- Razorpay payment integration
- Success confirmation

### 4. About Page (`about.html`)
- College information
- Mission and vision
- Technology stack details
- Feature explanations

### 5. Contact Page (`contact.html`)
- Contact form with validation
- Contact information
- Google Maps integration
- FAQ section

## 🎯 Registration Flow

1. **Fill Form**: User enters personal and event details
2. **OTP Verification**: SMS OTP sent to phone number
3. **Verify OTP**: User enters 6-digit OTP
4. **Payment**: Secure payment via Razorpay
5. **Confirmation**: Success message and registration complete

## 🎨 Design Features

- **Color Scheme**: Professional blue (#2563eb) and white theme
- **Typography**: Poppins font for modern look
- **Animations**: Smooth scroll animations using AOS.js
- **Responsive**: Mobile-first design approach
- **Interactive**: Hover effects and smooth transitions

## 🔧 API Endpoints

### SMS OTP
- `POST /api/send-otp` - Send OTP to phone number
- `POST /api/verify-otp` - Verify entered OTP

### Payment
- `POST /api/create-order` - Create Razorpay payment order
- `POST /api/verify-payment` - Verify payment and save registration

## 📊 Event Categories

- **Technical**: Tech fests, hackathons, workshops
- **Cultural**: Dance, music, drama competitions
- **Sports**: Inter-department sports events
- **Workshop**: Skill development sessions
- **Exhibition**: Science and project showcases

## 🔒 Security Features

- SMS OTP verification for phone numbers
- Secure payment processing via Razorpay
- Input validation and sanitization
- CORS protection
- Environment variable protection

## 📱 Mobile Responsiveness

- Responsive navigation with hamburger menu
- Touch-friendly buttons and forms
- Optimized images and content
- Mobile-first CSS approach
- Fast loading on mobile networks

## 🎭 Animations & Effects

- **AOS.js**: Fade-in, slide-in animations on scroll
- **CSS Transitions**: Smooth hover effects
- **Loading States**: Visual feedback during API calls
- **Success Animations**: Celebration effects after registration
- **Smooth Scrolling**: Enhanced user experience

## 🧪 Testing

### Test OTP (Development)
For testing purposes, you can use Twilio's test credentials or implement a bypass for development.

### Test Payment
Use Razorpay's test mode with these test cards:
- **Card Number**: 4111 1111 1111 1111
- **CVV**: Any 3 digits
- **Expiry**: Any future date

## 🚀 Deployment

### Heroku Deployment
1. Create Heroku app
2. Set environment variables in Heroku dashboard
3. Deploy using Git or GitHub integration

### Vercel Deployment
1. Install Vercel CLI: `npm i -g vercel`
2. Run `vercel` in project directory
3. Set environment variables in Vercel dashboard

## 📁 Project Structure

```
college-event-system/
├── public/
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   ├── main.js
│   │   ├── events.js
│   │   ├── register.js
│   │   └── contact.js
│   ├── images/
│   ├── index.html
│   ├── events.html
│   ├── register.html
│   ├── about.html
│   └── contact.html
├── server.js
├── package.json
├── .env
└── README.md
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit changes: `git commit -am 'Add feature'`
4. Push to branch: `git push origin feature-name`
5. Submit a pull request

## 📝 License

This project is licensed under the MIT License.

## 🆘 Support

For support and questions:
- Create an issue on GitHub
- Email: support@eventhub.edu
- Check the documentation

## 🎉 Demo Credentials

**Test Phone Numbers** (Twilio Sandbox):
- Use your verified phone number for testing

**Test Payment Cards** (Razorpay Test Mode):
- Card: 4111 1111 1111 1111
- CVV: Any 3 digits
- Expiry: Any future date

---

Made with ❤️ for modern college event management