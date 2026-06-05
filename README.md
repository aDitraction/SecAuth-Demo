# SecureAuth Demo

> Explore Modern Multi-Factor Authentication Methods

A complete full-stack MFA demo website showcasing 5 different authentication methods built with React, Express, and MongoDB.

## 🚀 Quick Start

### Prerequisites
- **Node.js** v18+ 
- **MongoDB** running locally on `mongodb://localhost:27017`

### Installation

```bash
# Install all dependencies (root + client + server)
npm run install:all

# Start both frontend and backend
npm run dev
```

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:5000

### Or run separately

```bash
# Terminal 1: Backend
cd server && npm run dev

# Terminal 2: Frontend
cd client && npm run dev
```

## 🔐 Authentication Methods

| Method | Type | Description |
|--------|------|-------------|
| Email + Password | Knowledge | Classic login with bcrypt hashing |
| Email OTP | Possession | 6-digit code sent to email (simulated) |
| SMS OTP | Possession | 6-digit code sent via SMS (simulated) |
| Authenticator App | Possession | TOTP via Google Authenticator |
| Recovery Codes | Backup | 10 one-time-use backup codes |

## 📧 OTP Delivery

For this demo, all OTPs are **logged to the server console** instead of being sent via real email/SMS. Watch the terminal running the backend to see verification codes.

## 🏗️ Tech Stack

**Frontend**: React 18, Vite, Tailwind CSS 3, React Router 7, Axios, react-hot-toast, react-icons

**Backend**: Express 4, Mongoose, JWT, bcryptjs, speakeasy (TOTP), qrcode

## 📁 Project Structure

```
SecAuth Demo/
├── client/          # React frontend
│   └── src/
│       ├── components/  # Reusable UI components
│       ├── context/     # Auth context provider
│       ├── pages/       # Page components
│       └── services/    # API service layer
├── server/          # Express backend
│   ├── config/      # DB & app configuration
│   ├── controllers/ # Route handlers
│   ├── middleware/   # Auth & error handling
│   ├── models/      # Mongoose schemas
│   ├── routes/      # API route definitions
│   └── services/    # Business logic (OTP)
└── package.json     # Root workspace
```

## 🎯 Demo Flow

1. **Register** a new account
2. **Login** with email + password
3. Visit **MFA Settings**
4. **Enable Authenticator App** → scan QR code
5. **Generate Recovery Codes** → download them
6. **Log out** and log back in → MFA prompt appears
7. Choose verification method → enter code → access dashboard
8. View login history in **Security Center**

## 🔧 Environment Variables

Copy `server/.env.example` to `server/.env`:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/secureauth_demo
JWT_SECRET=your_super_secret_jwt_key
JWT_EXPIRES_IN=1h
OTP_EXPIRY_MINUTES=5
```

## ⚠️ Disclaimer

This is a **demo/educational project**. It is not intended for production use. Security measures are simplified for learning purposes.
