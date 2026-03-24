# 🚀 Quick Start Guide

## Critical Fixes Applied ✅

I've fixed the following issues:
1. **Empty browser screen** - Fixed missing Firebase exports
2. **Login/Signup not working** - Fixed missing loading state

## Run the Application

### Option 1: Run Everything (Recommended)
```powershell
npm run dev:all
```
This starts both the JSON server (backend) and Vite dev server (frontend).

### Option 2: Run Frontend Only
```powershell
npm run dev
```
The app will use localStorage as fallback if JSON server isn't running.

## Access the Application

Once running, open your browser to:
```
http://localhost:5173
```

## Test the Fixes

### 1. Test Home Page
- Should see the Ashley Furniture homepage
- Should see products loading
- Should see navigation bar

### 2. Test Signup
1. Click "Sign up" in the navbar
2. Fill in the form:
   - Name: Your Name
   - Email: your@email.com
   - Password: password123 (min 6 chars)
3. Click "Sign up"
4. Should redirect to home page
5. Should see your name in navbar

### 3. Test Login
1. Click "Log out" (if logged in)
2. Click "Log in"
3. Enter your credentials
4. Should redirect to home page

### 4. Test Protected Routes
1. Try to access cart without logging in
2. Should redirect to login page
3. After login, should access cart successfully

## What's Working Now

✅ **Frontend renders** - No blank screen
✅ **Firebase Authentication** - Login/Signup functional
✅ **Product browsing** - Can view all products
✅ **Shopping cart** - Add/remove items
✅ **Wishlist** - Save favorite items
✅ **Checkout** - Complete purchases (requires login)
✅ **Responsive design** - Works on all devices
✅ **Animations** - Smooth page transitions

## Troubleshooting

### Blank Screen
1. Check browser console (F12) for errors
2. Make sure dev server is running
3. Try hard refresh (Ctrl+Shift+R)

### Firebase Errors
1. Check Firebase Console:
   - Authentication → Enable Email/Password
   - Firestore Database → Create in test mode
2. Verify credentials in `src/config/firebase.js`

### Port Already in Use
If port 5173 is busy:
```powershell
# Kill the process or Vite will use next available port
```

## Project Structure

```
src/
├── components/     # Reusable UI components
├── pages/          # Page components (Home, Shop, etc.)
├── context/        # React Context (Auth, Cart, Wishlist)
├── config/         # Firebase configuration
├── services/       # API services
└── data/           # Static data
```

## Available Scripts

```powershell
npm run dev          # Start Vite dev server
npm run server       # Start JSON server
npm run dev:all      # Start both servers
npm run build        # Build for production
npm run preview      # Preview production build
```

## Need Help?

Check these files for detailed information:
- `FIXES_APPLIED.md` - Details of fixes applied
- `TROUBLESHOOTING.md` - Firebase troubleshooting guide
- `README_SETUP.md` - Complete setup instructions
- `FIREBASE_SETUP.md` - Firebase configuration guide

## Next Steps

1. ✅ Run the app: `npm run dev`
2. ✅ Test signup and login
3. ✅ Browse products
4. ✅ Add items to cart
5. ✅ Complete a test checkout

Enjoy your Ashley Furniture Clone! 🛋️
