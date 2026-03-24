# 🔧 Firebase Authentication Troubleshooting Guide

## ✅ What I've Done

I've added **debug logging** to help identify the issue. Now when you try to sign up, you'll see detailed console messages.

## 🐛 How to Debug

### **Step 1: Open Browser Console**
1. Open your app in the browser
2. Press **F12** to open DevTools
3. Go to the **Console** tab
4. Keep it open

### **Step 2: Try to Sign Up**
1. Go to `/signup` page
2. Fill in the form:
   - Name: Test User
   - Email: test@example.com
   - Password: test123
3. Click "Sign up"

### **Step 3: Check Console Messages**

You should see these messages if everything is working:

```
✓ Initializing Firebase with config: { apiKey: '✓ Set', authDomain: '...', projectId: '...' }
✓ Firebase initialized successfully!
✓ Starting signup process...
✓ User created in Firebase Auth: abc123...
✓ User profile updated
✓ User data stored in Firestore
✓ Signup successful!
```

## ❌ Common Errors & Solutions

### **Error 1: "YOUR_API_KEY" appears in console**
**Problem:** `.env` file not loaded or variables not set correctly

**Solution:**
1. Make sure `.env` file is in the **project root** (same level as `package.json`)
2. Variable names must start with `VITE_` (e.g., `VITE_FIREBASE_API_KEY`)
3. No quotes needed around values
4. **Restart dev server** after creating/editing `.env`

**Correct `.env` format:**
```env
VITE_FIREBASE_API_KEY=AIzaSyC1234567890abcdefg
VITE_FIREBASE_AUTH_DOMAIN=my-project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=my-project
VITE_FIREBASE_STORAGE_BUCKET=my-project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789012
VITE_FIREBASE_APP_ID=1:123456789012:web:abc123
```

### **Error 2: "Firebase: Error (auth/invalid-api-key)"**
**Problem:** Wrong API key in `.env` file

**Solution:**
1. Go to Firebase Console → Project Settings
2. Scroll to "Your apps" section
3. Copy the **exact** values from the config
4. Update `.env` file
5. Restart dev server

### **Error 3: "Firebase: Error (auth/operation-not-allowed)"**
**Problem:** Email/Password authentication not enabled in Firebase

**Solution:**
1. Go to Firebase Console
2. Click **Authentication** → **Sign-in method**
3. Click **Email/Password**
4. Toggle **Enable**
5. Click **Save**

### **Error 4: "Firebase: Missing or insufficient permissions"**
**Problem:** Firestore security rules are too restrictive

**Solution:**
1. Go to Firebase Console → **Firestore Database**
2. Click **Rules** tab
3. Use these test rules (for development only):

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

4. Click **Publish**

### **Error 5: "Firebase: Password should be at least 6 characters"**
**Problem:** Password too short

**Solution:**
- Use a password with at least 6 characters

### **Error 6: "Firebase: Error (auth/email-already-in-use)"**
**Problem:** Email already registered

**Solution:**
- Try a different email OR
- Go to Firebase Console → Authentication → Users → Delete the test user

### **Error 7: Screen clears/wipes out with no error**
**Problem:** Form is resetting but error not showing

**Solution:**
1. Check browser console for errors
2. Make sure you've restarted dev server after adding `.env`
3. Verify all Firebase services are enabled (Auth + Firestore)

## 🔍 Verification Checklist

Use this checklist to verify your setup:

### **Firebase Console:**
- [ ] Project created
- [ ] Authentication enabled (Email/Password)
- [ ] Firestore Database created (test mode)
- [ ] Web app added to project
- [ ] Credentials copied

### **Local Setup:**
- [ ] `.env` file exists in project root
- [ ] All 6 environment variables set in `.env`
- [ ] Variables start with `VITE_`
- [ ] No quotes around values
- [ ] Dev server restarted after creating `.env`

### **Browser:**
- [ ] Console open (F12)
- [ ] No red errors in console
- [ ] Firebase initialization messages appear
- [ ] Network tab shows requests to Firebase

## 🎯 Quick Test Command

Run this to check if environment variables are loaded:

**Windows PowerShell:**
```powershell
Get-Content .env
```

**Expected output:**
```
VITE_FIREBASE_API_KEY=AIza...
VITE_FIREBASE_AUTH_DOMAIN=...
VITE_FIREBASE_PROJECT_ID=...
VITE_FIREBASE_STORAGE_BUCKET=...
VITE_FIREBASE_MESSAGING_SENDER_ID=...
VITE_FIREBASE_APP_ID=...
```

## 📸 What to Share for Help

If you still have issues, share:
1. Screenshot of browser console (with errors)
2. Screenshot of Firebase Console → Authentication → Sign-in method
3. Screenshot of Firebase Console → Firestore Database
4. Confirm `.env` file exists and has all 6 variables

## 🆘 Still Not Working?

The debug logs I added will show **exactly** where the process fails. Share the console output and I can help pinpoint the issue!
