Perfect! Here's a comprehensive README documentation for the backend:

# QR Auth App - Backend Documentation

A robust Node.js/Express backend API with MongoDB, featuring JWT authentication, email verification for password reset using Nodemailer, and dynamic QR code generation.

---

## 🚀 Features

### ✅ Authentication System
- **User Registration** with password hashing (bcryptjs)
- **JWT-based Login** with token generation
- **Password Reset** via email verification codes
- **Protected Routes** with JWT middleware
- **Token Expiration** handling (7 days default)

### ✅ Email Service
- **Nodemailer Integration** for Gmail SMTP
- **HTML Email Templates** with beautiful design
- **6-digit Verification Codes** for password reset
- **Code Expiration** (10 minutes)
- **Secure Code Hashing** using SHA-256

### ✅ QR Code Management
- **UUID Generation** using uuid v4
- **Auto-refresh** endpoint for new UUIDs
- **User-specific QR codes** stored in database
- **RESTful API** design

---

## 🛠️ Tech Stack

| Technology | Version | Purpose |
|------------|---------|---------|
| **Node.js** | v16+ | JavaScript runtime |
| **Express** | v4+ | Web framework |
| **MongoDB** | v6+ | NoSQL database |
| **Mongoose** | v8+ | MongoDB ODM |
| **JWT** | Latest | Token-based authentication |
| **bcryptjs** | Latest | Password hashing |
| **Nodemailer** | Latest | Email sending |
| **express-validator** | Latest | Input validation |
| **uuid** | Latest | UUID generation |
| **dotenv** | Latest | Environment variables |
| **cors** | Latest | Cross-origin requests |

---

## 📁 Project Structure

```
backend/
├── config/
│   └── db.js                  # MongoDB connection
│
├── middleware/
│   ├── authMiddleware.js      # JWT authentication
│   └── validateRequest.js     # Input validation handler
│
├── routes/
│   ├── user/
│   │   ├── user.model.js      # User schema
│   │   ├── user.controller.js # User logic
│   │   └── user.route.js      # User endpoints
│   │
│   └── qr/
│       ├── qr.model.js        # QR code schema
│       ├── qr.controller.js   # QR logic
│       └── qr.route.js        # QR endpoints
│
├── utils/
│   ├── generateToken.js       # JWT token generator
│   └── emailService.js        # Nodemailer service
│
├── .env                       # Environment variables
├── .env.example               # Example env file
├── server.js                  # Entry point
└── package.json               # Dependencies
```

---

## 🔧 Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or Atlas)
- Gmail account (for email service)

### Step 1: Clone & Install

```
# Navigate to backend directory
cd backend

# Install dependencies
npm install
```

### Step 2: Create Environment File

Create `.env` file in the backend root:

```
# Server Configuration
NODE_ENV=development
PORT=4000

# MongoDB Configuration
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/qr-auth-app?retryWrites=true&w=majority

# JWT Configuration
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
JWT_EXPIRE=7d

# Password Hashing
BCRYPT_SALT_ROUNDS=12

# Email Configuration (Gmail)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_APP_PASSWORD=your-16-char-app-password

# CORS
CORS_ORIGIN=http://localhost:8081,exp://192.168.1.10:8081
```

### Step 3: Setup Gmail App Password

1. Go to [Google Account Security](https://myaccount.google.com/security)
2. Enable **2-Step Verification**
3. Go to [App Passwords](https://myaccount.google.com/apppasswords)
4. Create app password for "Mail"
5. Copy 16-character password (remove spaces)
6. Add to `.env` as `EMAIL_APP_PASSWORD`

### Step 4: Start Server

```
# Development mode (with nodemon)
npm run dev

# Production mode
npm start
```

Server will run on: `http://localhost:4000`

---

## 📡 API Endpoints

### Base URL
```
http://localhost:4000/api
```

---

### 🔐 Authentication Endpoints

#### 1. Register User
```
POST /api/user/register
```

**Request Body:**
```
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "Password123"
}
```

**Response (201):**
```
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "user": {
      "id": "60d5ec49f1b2c72b8c8e4a1a",
      "name": "John Doe",
      "email": "john@example.com",
      "createdAt": "2025-10-05T10:30:00.000Z"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

**Validation Rules:**
- Name: 2-50 characters
- Email: Valid email format
- Password: Min 6 chars, must contain uppercase, lowercase, and number

---

#### 2. Login User
```
POST /api/user/login
```

**Request Body:**
```
{
  "email": "john@example.com",
  "password": "Password123"
}
```

**Response (200):**
```
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": {
      "id": "60d5ec49f1b2c72b8c8e4a1a",
      "name": "John Doe",
      "email": "john@example.com"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

---

#### 3. Get Current User (Protected)
```
GET /api/user/me
Authorization: Bearer <token>
```

**Response (200):**
```
{
  "success": true,
  "data": {
    "id": "60d5ec49f1b2c72b8c8e4a1a",
    "name": "John Doe",
    "email": "john@example.com",
    "createdAt": "2025-10-05T10:30:00.000Z"
  }
}
```

---

### 🔑 Password Reset Endpoints

#### 4. Forgot Password (Send Code)
```
POST /api/user/forgot-password
```

**Request Body:**
```
{
  "email": "john@example.com"
}
```

**Response (200):**
```
{
  "success": true,
  "message": "Verification code sent to your email",
  "data": {
    "email": "john@example.com"
  }
}
```

**Email Sent:**
- 6-digit verification code
- Valid for 10 minutes
- HTML formatted email

---

#### 5. Verify Reset Code
```
POST /api/user/verify-reset-code
```

**Request Body:**
```
{
  "email": "john@example.com",
  "code": "123456"
}
```

**Response (200):**
```
{
  "success": true,
  "message": "Verification code is valid",
  "data": {
    "email": "john@example.com"
  }
}
```

---

#### 6. Reset Password
```
PUT /api/user/reset-password
```

**Request Body:**
```
{
  "email": "john@example.com",
  "code": "123456",
  "password": "NewPassword123"
}
```

**Response (200):**
```
{
  "success": true,
  "message": "Password reset successful",
  "data": {
    "user": {
      "id": "60d5ec49f1b2c72b8c8e4a1a",
      "name": "John Doe",
      "email": "john@example.com"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

---

### 📱 QR Code Endpoints

#### 7. Get Current QR Code (Protected)
```
GET /api/qr/current
Authorization: Bearer <token>
```

**Response (200):**
```
{
  "success": true,
  "data": {
    "uuid": "a1b2c3d4-e5f6-7890-abcd-ef1234567890",
    "createdAt": "2025-10-05T10:30:00.000Z"
  }
}
```

---

#### 8. Refresh QR Code (Protected)
```
POST /api/qr/refresh
Authorization: Bearer <token>
```

**Response (200):**
```
{
  "success": true,
  "data": {
    "uuid": "b2c3d4e5-f6a7-8901-bcde-f12345678901",
    "createdAt": "2025-10-05T10:31:00.000Z"
  }
}
```

---

## 🗄️ Database Models

### User Model

```
{
  name: String,                    // Required, 2-50 chars
  email: String,                   // Required, unique, valid email
  password: String,                // Required, hashed, min 6 chars
  resetPasswordCode: String,       // Hashed 6-digit code
  resetPasswordCodeExpire: Date,   // Code expiration time
  resetPasswordToken: String,      // Legacy token (optional)
  resetPasswordExpire: Date,       // Legacy expiration (optional)
  isActive: Boolean,               // Default: true
  createdAt: Date,                 // Auto-generated
  updatedAt: Date                  // Auto-generated
}
```

### QR Model

```
{
  userId: ObjectId,                // Reference to User
  uuid: String,                    // Unique UUID v4
  createdAt: Date,                 // Auto-generated
  updatedAt: Date                  // Auto-generated
}
```

---

## 🔐 Security Features

### Password Security
- **bcryptjs hashing** with 12 salt rounds
- **Password strength validation**:
  - Minimum 6 characters
  - At least one uppercase letter
  - At least one lowercase letter
  - At least one number

### JWT Security
- **Signed tokens** with secret key
- **Token expiration** (7 days default)
- **Bearer authentication** required for protected routes
- **Automatic token validation** on each request

### Password Reset Security
- **6-digit codes** hashed with SHA-256
- **10-minute expiration** for codes
- **One-time use** codes (deleted after use)
- **Email-based verification**

### Database Security
- **Mongoose schema validation**
- **Unique email constraint**
- **Password not returned** in API responses (select: false)
- **Input sanitization** via express-validator

---

## 🔒 Middleware

### Authentication Middleware

```
// middleware/authMiddleware.js
export const protect = async (req, res, next) => {
  // Extracts JWT from Authorization header
  // Verifies token
  // Attaches user to req.user
  // Calls next() or returns 401
};
```

**Usage:**
```
router.get('/protected-route', protect, controller);
```

### Validation Middleware

```
// middleware/validateRequest.js
export const validateRequest = (req, res, next) => {
  // Checks express-validator results
  // Returns 400 with errors or calls next()
};
```

**Usage:**
```
router.post('/register', 
  registerValidation,  // express-validator rules
  validateRequest,     // check validation
  registerUser         // controller
);
```

---

## 📧 Email Service

### Email Configuration

```
// utils/emailService.js
const transporter = nodemailer.createTransport({
  host: 'smtp.gmail.com',
  port: 587,
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_APP_PASSWORD,
  },
});
```

### Email Template

Beautiful HTML email with:
- ✅ Responsive design
- ✅ Branded header
- ✅ Large 6-digit code display
- ✅ Expiration warning
- ✅ Security tips
- ✅ Plain text fallback

### Testing Emails

For development, you can log codes to console:

```
// In forgotPassword controller
if (process.env.NODE_ENV === 'development') {
  console.log('Reset Code:', resetCode); // Only in dev
}
```

---

## 🐛 Error Handling

### Consistent Error Responses

All errors return:

```
{
  "success": false,
  "message": "Error description",
  "error": "Detailed error (development only)"
}
```

### HTTP Status Codes

| Code | Meaning | Example |
|------|---------|---------|
| 200 | Success | Login successful |
| 201 | Created | User registered |
| 400 | Bad Request | Invalid input |
| 401 | Unauthorized | Invalid token |
| 404 | Not Found | User not found |
| 500 | Server Error | Database error |

---

## 🧪 Testing

### Using Postman

1. **Import Environment:**
```
{
  "name": "QR Auth API",
  "values": [
    { "key": "baseUrl", "value": "http://localhost:4000/api" },
    { "key": "token", "value": "" }
  ]
}
```

2. **Test Flow:**
```
1. Register → Save token
2. Login → Update token
3. Get Me → Use token
4. Get QR → Use token
5. Refresh QR → Use token
6. Forgot Password → Get email
7. Verify Code → Enter code
8. Reset Password → Get new token
```

### Sample cURL Commands

**Register:**
```
curl -X POST http://localhost:4000/api/user/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "Password123"
  }'
```

**Login:**
```
curl -X POST http://localhost:4000/api/user/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "Password123"
  }'
```

**Get QR (Protected):**
```
curl -X GET http://localhost:4000/api/qr/current \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

---

## 🚀 Deployment

### Environment Setup

1. Set `NODE_ENV=production`
2. Use strong `JWT_SECRET`
3. Use MongoDB Atlas for database
4. Configure CORS for production domain
5. Use HTTPS in production

### Deploy to Heroku

```
# Login to Heroku
heroku login

# Create app
heroku create qr-auth-backend

# Set environment variables
heroku config:set MONGO_URI=your_mongo_uri
heroku config:set JWT_SECRET=your_secret
heroku config:set EMAIL_USER=your_email
heroku config:set EMAIL_APP_PASSWORD=your_password

# Deploy
git push heroku main
```

### Deploy to Railway

1. Connect GitHub repository
2. Add environment variables in dashboard
3. Deploy automatically on push

---

## 📊 Database Schema

### Users Collection

```
{
  _id: ObjectId("60d5ec49f1b2c72b8c8e4a1a"),
  name: "John Doe",
  email: "john@example.com",
  password: "$2a$12$hashed_password_here",
  resetPasswordCode: "hashed_code_here",
  resetPasswordCodeExpire: ISODate("2025-10-05T10:40:00.000Z"),
  isActive: true,
  createdAt: ISODate("2025-10-05T10:30:00.000Z"),
  updatedAt: ISODate("2025-10-05T10:30:00.000Z")
}
```

### QR Codes Collection

```
{
  _id: ObjectId("60d5ec49f1b2c72b8c8e4a1b"),
  userId: ObjectId("60d5ec49f1b2c72b8c8e4a1a"),
  uuid: "a1b2c3d4-e5f6-7890-abcd-ef1234567890",
  createdAt: ISODate("2025-10-05T10:30:00.000Z"),
  updatedAt: ISODate("2025-10-05T10:30:00.000Z")
}
```

---

## 🔍 Troubleshooting

### Common Issues

#### 1. MongoDB Connection Error

**Problem:** `MongoServerError: connection refused`

**Solution:**
```
# Check MongoDB is running
mongod --version

# Or use MongoDB Atlas
# Update MONGO_URI in .env with Atlas connection string
```

#### 2. Email Not Sending

**Problem:** `535-5.7.8 Username and Password not accepted`

**Solutions:**
1. Enable 2-Step Verification in Google Account
2. Generate App Password (not Gmail password)
3. Use 16-character password without spaces
4. Update `EMAIL_APP_PASSWORD` in .env

#### 3. JWT Token Invalid

**Problem:** `401 Unauthorized`

**Solutions:**
1. Check token format: `Bearer <token>`
2. Verify token hasn't expired (7 days)
3. Ensure `JWT_SECRET` matches token generation
4. Check Authorization header is set

#### 4. CORS Error

**Problem:** `Access-Control-Allow-Origin error`

**Solution:**
```
// In server.js
app.use(cors({
  origin: ['http://localhost:8081', 'exp://192.168.1.10:8081'],
  credentials: true
}));
```

---

## 📦 Dependencies

```
{
  "dependencies": {
    "express": "^4.18.2",
    "mongoose": "^8.0.0",
    "bcryptjs": "^2.4.3",
    "jsonwebtoken": "^9.0.2",
    "dotenv": "^16.3.1",
    "cors": "^2.8.5",
    "express-validator": "^7.0.1",
    "nodemailer": "^6.9.7",
    "uuid": "^9.0.1"
  },
  "devDependencies": {
    "nodemon": "^3.0.1"
  }
}
```

---

## 🔒 Security Best Practices

### Implemented ✅
- Password hashing with bcrypt
- JWT token authentication
- Input validation & sanitization
- Email verification for password reset
- Secure code hashing (SHA-256)
- Environment variables for secrets
- CORS protection
- MongoDB injection prevention
