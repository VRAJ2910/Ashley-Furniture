# ✅ Testing Checklist

## Pre-Flight Check

Before testing, ensure:
- [ ] Node modules installed (`npm install`)
- [ ] Dev server running (`npm run dev`)
- [ ] Browser console open (F12)
- [ ] No red errors in terminal

## Critical Fixes Verification

### Fix 1: Empty Browser Screen
- [ ] Navigate to `http://localhost:5173`
- [ ] **Expected:** See Ashley Furniture homepage
- [ ] **Expected:** See navigation bar with logo
- [ ] **Expected:** See hero section with images
- [ ] **NOT Expected:** Blank white screen

**If Failed:** Check browser console for errors

### Fix 2: Signup Functionality
- [ ] Click "Sign up" button in navbar
- [ ] Fill in form:
  - Name: Test User
  - Email: test@example.com
  - Password: test123456
- [ ] Click "Sign up" button
- [ ] **Expected:** Form shows "Creating account..." while processing
- [ ] **Expected:** Redirect to home page after success
- [ ] **Expected:** See "Test User" in navbar
- [ ] **NOT Expected:** Page refresh with no action
- [ ] **NOT Expected:** Console error about `loading` undefined

**If Failed:** Check console for Firebase errors

### Fix 3: Login Functionality
- [ ] Log out if currently logged in
- [ ] Click "Log in" button
- [ ] Enter credentials from signup:
  - Email: test@example.com
  - Password: test123456
- [ ] Click "Log in" button
- [ ] **Expected:** Form shows "Logging in..." while processing
- [ ] **Expected:** Redirect to home page
- [ ] **Expected:** See user name in navbar

**If Failed:** Check Firebase Console → Authentication

## Full Feature Testing

### Navigation
- [ ] Click "Shop" - should show all products
- [ ] Click "Ashley" logo - should return to home
- [ ] Click cart icon - should require login or show cart
- [ ] Click wishlist icon - should show wishlist

### Product Browsing
- [ ] Home page shows featured products
- [ ] Click on a product card
- [ ] Product detail page loads
- [ ] Can see product images, price, description
- [ ] Can select quantity

### Shopping Cart (Requires Login)
- [ ] Add product to cart
- [ ] Cart icon shows item count
- [ ] Navigate to cart page
- [ ] Can update quantities
- [ ] Can remove items
- [ ] Total price calculates correctly

### Wishlist
- [ ] Click heart icon on product
- [ ] Heart turns red/filled
- [ ] Navigate to wishlist page
- [ ] See saved products
- [ ] Can remove from wishlist

### Checkout (Requires Login)
- [ ] Add items to cart
- [ ] Click "Proceed to Checkout"
- [ ] Fill in shipping information
- [ ] Fill in payment information
- [ ] Click "Place Order"
- [ ] See order confirmation page

### Authentication Flow
- [ ] Protected routes redirect to login
- [ ] Login redirects back to intended page
- [ ] Logout clears user session
- [ ] Refresh page maintains login state

## Browser Console Checks

### Should See (Normal)
```
✓ Firebase initialized
✓ Products loaded
✓ User authenticated (when logged in)
```

### Should NOT See (Errors)
```
✗ Cannot read property 'auth' of undefined
✗ Cannot read property 'db' of undefined
✗ loading is not defined
✗ Uncaught ReferenceError
✗ Firebase: Error (auth/invalid-api-key)
```

## Performance Checks

- [ ] Page loads in < 3 seconds
- [ ] Animations are smooth
- [ ] No layout shifts
- [ ] Images load properly
- [ ] Responsive on mobile (resize browser)

## Firebase Console Verification

### Authentication Tab
- [ ] Email/Password provider enabled
- [ ] Test user appears in Users list
- [ ] User UID matches console logs

### Firestore Database Tab
- [ ] `users` collection exists
- [ ] Test user document exists
- [ ] Document contains: name, email, createdAt

## Common Issues & Quick Fixes

### Issue: Blank Screen
**Quick Fix:**
1. Hard refresh (Ctrl+Shift+R)
2. Clear cache
3. Check console for errors

### Issue: "auth is not defined"
**Quick Fix:**
1. Verify `src/config/firebase.js` exports auth and db
2. Restart dev server
3. Clear browser cache

### Issue: "loading is not defined"
**Quick Fix:**
1. Verify `src/pages/Signup.jsx` has `const [loading, setLoading] = useState(false);`
2. Restart dev server

### Issue: Firebase errors
**Quick Fix:**
1. Check Firebase Console → Authentication → Sign-in method
2. Enable Email/Password
3. Check Firestore Database exists
4. Verify credentials in firebase.js

## Success Criteria

All of these should work:
✅ App loads without blank screen
✅ Can create new account
✅ Can log in with existing account
✅ Can browse products
✅ Can add to cart (when logged in)
✅ Can add to wishlist
✅ Can complete checkout (when logged in)
✅ Protected routes work correctly
✅ No console errors

## Report Issues

If any test fails, provide:
1. Screenshot of browser console (F12)
2. Screenshot of the issue
3. Steps to reproduce
4. Expected vs actual behavior
