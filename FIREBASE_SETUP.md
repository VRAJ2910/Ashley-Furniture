# Firebase Authentication Setup Guide

Your application has been configured to use **Firebase Authentication** for user login and signup. Follow these steps to complete the setup.

## 🔥 Step 1: Create a Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click **"Add project"** or select an existing project
3. Follow the setup wizard to create your project

## 🔐 Step 2: Enable Authentication

1. In your Firebase project, go to **Authentication** in the left sidebar
2. Click **"Get started"**
3. Go to the **"Sign-in method"** tab
4. Enable **"Email/Password"** authentication
5. Click **Save**

## 📊 Step 3: Enable Firestore Database

1. In your Firebase project, go to **Firestore Database** in the left sidebar
2. Click **"Create database"**
3. Choose **"Start in test mode"** (you can change security rules later)
4. Select a location for your database
5. Click **Enable**

## 🔑 Step 4: Get Your Firebase Configuration

1. In Firebase Console, click the **gear icon** ⚙️ next to "Project Overview"
2. Select **"Project settings"**
3. Scroll down to **"Your apps"** section
4. Click the **Web icon** `</>` to add a web app
5. Register your app with a nickname (e.g., "Ashley Furniture Store")
6. Copy the Firebase configuration object

## 📝 Step 5: Configure Your Environment Variables

1. In your project root, create a `.env` file (or edit existing one)
2. Add your Firebase credentials:

```env
VITE_FIREBASE_API_KEY=your_api_key_here
VITE_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project_id.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

**Example:**
```env
VITE_FIREBASE_API_KEY=AIzaSyC1234567890abcdefghijklmnop
VITE_FIREBASE_AUTH_DOMAIN=my-app-12345.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=my-app-12345
VITE_FIREBASE_STORAGE_BUCKET=my-app-12345.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789012
VITE_FIREBASE_APP_ID=1:123456789012:web:abc123def456
```

## 🚀 Step 6: Run Your Application

1. Restart your development server:
```bash
npm run dev
```

2. Test the authentication:
   - Go to `/signup` to create a new account
   - Go to `/login` to sign in with existing credentials

## 📦 What's Been Implemented

### ✅ Firebase Authentication
- **Sign Up**: Creates user accounts in Firebase Auth
- **Login**: Authenticates users with email/password
- **Logout**: Signs users out securely
- **Persistent Sessions**: Users stay logged in across page refreshes

### ✅ Firestore Database
- User data is stored in Firestore under the `users` collection
- Each user document contains:
  - `name`: User's display name
  - `email`: User's email address
  - `createdAt`: Account creation timestamp
  - `updatedAt`: Last update timestamp

### ✅ Real-time Auth State
- The app automatically detects when users log in/out
- User state is synchronized across all components

## 🔒 Security Best Practices

### Firestore Security Rules (Recommended)

Go to **Firestore Database > Rules** and update with:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users can only read/write their own data
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    
    // Add more rules for other collections as needed
  }
}
```

### Environment Variables
- **Never commit** your `.env` file to version control
- The `.env` file is already in `.gitignore`
- Share credentials securely with team members

## 🐛 Troubleshooting

### Error: "Firebase: Error (auth/configuration-not-found)"
- Make sure you've created the `.env` file with correct credentials
- Restart your dev server after adding environment variables

### Error: "Firebase: Error (auth/email-already-in-use)"
- This email is already registered
- Try logging in instead or use a different email

### Error: "Firebase: Password should be at least 6 characters"
- Firebase requires passwords to be at least 6 characters long

### Users collection not created
- The collection is created automatically when the first user signs up
- Check Firestore Database in Firebase Console after creating a user

## 📚 Additional Resources

- [Firebase Authentication Docs](https://firebase.google.com/docs/auth)
- [Firestore Documentation](https://firebase.google.com/docs/firestore)
- [Firebase Security Rules](https://firebase.google.com/docs/rules)

## 🎉 You're All Set!

Your authentication system is now powered by Firebase. Users can sign up, log in, and their data will be securely stored in Firebase!
