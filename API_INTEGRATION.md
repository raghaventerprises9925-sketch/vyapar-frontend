# API Integration Guide

## ✅ Setup Complete!

Your React frontend is now connected to call your backend API.

---

## 📝 Configuration

### Step 1: Set Your Backend URL

Edit: `src/config/config.js`

```javascript
const config = {
  development: {
    API_URL: 'http://localhost:3000', // ← Change this
  },
  production: {
    API_URL: 'https://your-backend-domain.com', // ← Change this
  },
};
```

---

## 🔌 API Endpoints Connected

### 1. Send OTP (Register)
**Backend Endpoint:** `POST /register`

**Request:**
```javascript
{
  mobile: "9876543210"
}
```

**Expected Response:**
```javascript
{
  success: true,
  status: "OTP_SENT",
  message: "OTP sent successfully"
}
```

---

### 2. Verify OTP (Login)
**Backend Endpoint:** `POST /login`

**Request:**
```javascript
{
  mobile: "9876543210",
  otp: "1234"
}
```

**Expected Response:**
```javascript
{
  success: true,
  token: "eyJhbGciOiJIUzI1NiIs...", // Your JWT token
  user: {
    id: "user123",
    mobile: "9876543210",
    name: "John Doe"
  }
}
```

---

## 📁 New Files Created

```
src/
├── services/
│   └── api.js              ← API calls
├── config/
│   └── config.js           ← Configuration
└── contexts/
    └── AuthContext.jsx     ← Updated with API
```

---

## 🔄 How It Works

### Login Flow with API

```
User enters Mobile
    ↓
Click "Send OTP"
    ↓
sendOtp(mobile) 
    ↓
API Call: POST /register
    ↓
Response: { success, message }
    ↓
Show OTP Input Field
    ↓
User enters OTP
    ↓
Click "Verify OTP"
    ↓
loginWithMobile(mobile, otp)
    ↓
API Call: POST /login
    ↓
Response: { token, user }
    ↓
✅ Save Token & User
    ↓
Redirect to Dashboard
```

---

## 💾 What Gets Saved

After successful login:

```javascript
localStorage.setItem('authToken', token);      // JWT token
localStorage.setItem('userMobile', mobile);    // Mobile number
localStorage.setItem('user', userData);        // User info
```

---

## 🔐 Token Usage

For protected API calls, include the token:

```javascript
const response = await fetch(`${API_BASE_URL}/some-endpoint`, {
  method: 'GET',
  headers: {
    'Authorization': `Bearer ${token}`,
    'Content-Type': 'application/json',
  },
});
```

---

## ⚠️ Important: Backend Response Format

Your backend must return responses in this format:

### Success:
```javascript
{
  success: true,
  token: "jwt_token_here",
  user: { id, mobile, name, ... }
}
```

### Error:
```javascript
{
  success: false,
  message: "Error description"
}
```

---

## 🧪 Testing the Connection

### Step 1: Start Frontend
```bash
npm run dev
```

### Step 2: Make Sure Backend is Running
```bash
# Your backend should be running on http://localhost:3000
```

### Step 3: Try Login
- Enter mobile: 9876543210
- Frontend will call your backend's `/register` endpoint
- Backend should send OTP
- Enter OTP: any 4 digits
- Frontend will call your backend's `/login` endpoint

---

## 🛠 If You Get Errors

### CORS Error?
Add CORS headers in your backend:

```javascript
// Node.js Express example
const cors = require('cors');
app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true
}));
```

### Connection Refused?
- Backend not running?
- Wrong URL in config.js?
- Check firewall settings

### Invalid Response?
- Backend response doesn't match expected format
- Check backend error logs
- Verify response has `success` and `token` fields

---

## 📡 Accessing Auth in Components

In any React component:

```javascript
import { useAuth } from '../contexts/AuthContext';

function MyComponent() {
  const { user, token, loading, error } = useAuth();
  
  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;
  
  return <div>{user?.mobile}</div>;
}
```

---

## 🚀 What's Connected

✅ Login page calls `/register` endpoint
✅ OTP verification calls `/login` endpoint
✅ Token saved in localStorage
✅ Token sent with protected requests
✅ Error handling implemented
✅ Loading states added

---

## 📝 Backend Requirements

Your backend needs to provide:

```
POST /register
  Input: { mobile }
  Output: { success, status, message }
  Purpose: Send OTP to mobile

POST /login
  Input: { mobile, otp }
  Output: { success, token, user }
  Purpose: Verify OTP and return JWT token
```

---

## ✅ Next Steps

1. Update backend URL in `src/config/config.js`
2. Start your backend server
3. Start frontend: `npm run dev`
4. Test login flow
5. Check browser console for any errors

---

## 📚 Files to Know

| File | Purpose |
|------|---------|
| `src/services/api.js` | API call functions |
| `src/config/config.js` | Configuration |
| `src/contexts/AuthContext.jsx` | Auth state & logic |
| `src/pages/Login.jsx` | Login UI |

---

**Ready to integrate!** 🚀

Let me know if you need any changes to the API integration.
