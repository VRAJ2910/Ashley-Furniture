# 🔐 localStorage Authentication Guide

## Overview

This application now uses **localStorage** for user authentication instead of Firebase. All user data is stored locally in your browser.

## How It Works

### User Storage
- **Users Database:** `ashley-users` key in localStorage
- **Current User:** `ashley-current-user` key in localStorage
- **Data Format:** JSON

### Authentication Flow

#### 1. Signup
```javascript
// User creates account
{
  uid: "1729612345678",
  name: "John Doe",
  email: "john@example.com",
  password: "password123", // Stored in users list only
  createdAt: "2025-10-22T14:24:00.000Z",
  updatedAt: "2025-10-22T14:24:00.000Z"
}
```

#### 2. Login
```javascript
// System checks email/password match
// Stores user without password in current session
{
  uid: "1729612345678",
  name: "John Doe",
  email: "john@example.com",
  createdAt: "2025-10-22T14:24:00.000Z",
  updatedAt: "2025-10-22T14:24:00.000Z"
}
```

#### 3. Session Persistence
- User remains logged in after page refresh
- Data persists until logout or browser data cleared

## Features

### ✅ What Works

- **User Registration:** Create new accounts
- **User Login:** Sign in with email/password
- **Session Persistence:** Stay logged in across page refreshes
- **User Logout:** Clear session
- **Protected Routes:** Require authentication for cart/checkout
- **Email Validation:** Check for duplicate emails
- **Password Validation:** Minimum 6 characters

### ⚠️ Security Notes

**This is a development/demo implementation:**
- Passwords are stored in plain text (not hashed)
- No server-side validation
- Data stored in browser can be accessed via DevTools
- **NOT suitable for production use**

For production, you should:
- Hash passwords (bcrypt, argon2)
- Use server-side authentication
- Implement JWT tokens
- Add rate limiting
- Use HTTPS

## Usage

### Signup
```javascript
import { useAuth } from './context/AuthContext';

const { signup } = useAuth();

await signup({
  name: "John Doe",
  email: "john@example.com",
  password: "password123"
});
```

### Login
```javascript
import { useAuth } from './context/AuthContext';

const { login } = useAuth();

await login({
  email: "john@example.com",
  password: "password123"
});
```

### Logout
```javascript
import { useAuth } from './context/AuthContext';

const { logout } = useAuth();

await logout();
```

### Check Authentication
```javascript
import { useAuth } from './context/AuthContext';

const { user, isAuthenticated } = useAuth();

if (isAuthenticated) {
  console.log('Logged in as:', user.name);
}
```

## localStorage Keys

### `ashley-users`
Stores array of all registered users:
```json
[
  {
    "uid": "1729612345678",
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123",
    "createdAt": "2025-10-22T14:24:00.000Z",
    "updatedAt": "2025-10-22T14:24:00.000Z"
  },
  {
    "uid": "1729612345679",
    "name": "Jane Smith",
    "email": "jane@example.com",
    "password": "password456",
    "createdAt": "2025-10-22T14:25:00.000Z",
    "updatedAt": "2025-10-22T14:25:00.000Z"
  }
]
```

### `ashley-current-user`
Stores currently logged-in user (without password):
```json
{
  "uid": "1729612345678",
  "name": "John Doe",
  "email": "john@example.com",
  "createdAt": "2025-10-22T14:24:00.000Z",
  "updatedAt": "2025-10-22T14:24:00.000Z"
}
```

## Testing

### View Stored Data
Open browser DevTools (F12):
1. Go to **Application** tab (Chrome) or **Storage** tab (Firefox)
2. Expand **Local Storage**
3. Click on your domain
4. See `ashley-users` and `ashley-current-user` keys

### Clear All Data
```javascript
// In browser console
localStorage.removeItem('ashley-users');
localStorage.removeItem('ashley-current-user');
```

Or use the application:
- Click "Logout" to clear current session
- Clear browser data to remove all users

## Error Handling

### Common Errors

#### "Email already in use"
- User tried to signup with existing email
- Solution: Use different email or login instead

#### "Invalid email or password"
- Login credentials don't match
- Solution: Check email/password or signup

#### "All fields are required"
- Missing name, email, or password
- Solution: Fill in all form fields

#### "Password should be at least 6 characters"
- Password too short
- Solution: Use longer password

## Debugging

### Check if user is stored
```javascript
// In browser console
const users = JSON.parse(localStorage.getItem('ashley-users'));
console.log('All users:', users);
```

### Check current user
```javascript
// In browser console
const currentUser = JSON.parse(localStorage.getItem('ashley-current-user'));
console.log('Current user:', currentUser);
```

### Manually create user
```javascript
// In browser console
const users = JSON.parse(localStorage.getItem('ashley-users')) || [];
users.push({
  uid: Date.now().toString(),
  name: "Test User",
  email: "test@example.com",
  password: "test123",
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString()
});
localStorage.setItem('ashley-users', JSON.stringify(users));
```

## Migration from Firebase

All Firebase code has been removed:
- ✅ No Firebase imports
- ✅ No Firebase configuration needed
- ✅ No external dependencies for auth
- ✅ Works completely offline
- ✅ No API keys required

## Advantages of localStorage

✅ **Simple:** No external services needed
✅ **Fast:** Instant authentication
✅ **Offline:** Works without internet
✅ **Free:** No service costs
✅ **Privacy:** Data stays in browser

## Disadvantages of localStorage

❌ **Not secure:** Data visible in DevTools
❌ **Browser-specific:** Can't sync across devices
❌ **Limited storage:** ~5-10MB limit
❌ **No backup:** Data lost if browser data cleared
❌ **Not production-ready:** Security concerns

## Best Practices

### For Development
- ✅ Use for prototyping
- ✅ Use for learning
- ✅ Use for demos
- ✅ Test authentication flows

### For Production
- ❌ Don't store passwords in plain text
- ❌ Don't use for sensitive data
- ❌ Don't rely on client-side validation only
- ✅ Use proper backend authentication
- ✅ Use secure password hashing
- ✅ Implement proper session management

## Next Steps

To make this production-ready:
1. Implement backend API
2. Hash passwords server-side
3. Use JWT tokens
4. Add HTTPS
5. Implement rate limiting
6. Add email verification
7. Add password reset
8. Add 2FA (optional)

## Support

This is a simple localStorage implementation for development purposes. For production applications, consider using:
- Firebase Authentication
- Auth0
- Supabase
- Custom backend with JWT
