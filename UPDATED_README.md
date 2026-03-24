# 🛋️ Ashley Furniture Clone - localStorage Version

## ✅ Latest Updates (Oct 22, 2025)

### Firebase Removed ✅
- All Firebase dependencies removed
- Authentication now uses **localStorage**
- No external services required
- Works completely offline

## Features

### 🔐 Authentication (localStorage)
- ✅ User signup with email/password
- ✅ User login
- ✅ Session persistence
- ✅ Protected routes
- ✅ No external dependencies

### 🛍️ E-commerce Features
- ✅ Product browsing
- ✅ Product details
- ✅ Shopping cart
- ✅ Wishlist
- ✅ Checkout process
- ✅ Order confirmation

### 🎨 UI/UX
- ✅ Responsive design
- ✅ Smooth animations (Framer Motion)
- ✅ Modern UI components
- ✅ TailwindCSS styling

## Quick Start

### 1. Install Dependencies
```powershell
npm install
```

### 2. Start Development Server
```powershell
npm run dev
```

### 3. Open Browser
Navigate to: `http://localhost:5173`

### 4. Test Authentication
- Click "Sign up"
- Create account with:
  - Name: Your Name
  - Email: test@example.com
  - Password: test123456
- Start shopping!

## How It Works

### Authentication
All user data is stored in browser's localStorage:
- **Users:** Stored in `ashley-users` key
- **Current Session:** Stored in `ashley-current-user` key
- **Persistence:** Survives page refreshes
- **Security:** Development-only (not production-ready)

### Data Storage
- **Products:** localStorage with JSON server fallback
- **Cart:** localStorage per user
- **Wishlist:** localStorage per user
- **Orders:** localStorage per user

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Navbar.jsx
│   ├── Footer.jsx
│   ├── ProductCard.jsx
│   └── ...
├── pages/              # Page components
│   ├── Home.jsx
│   ├── Shop.jsx
│   ├── Login.jsx
│   ├── Signup.jsx
│   └── ...
├── context/            # React Context
│   ├── AuthContext.jsx      (localStorage auth)
│   ├── CartContext.jsx
│   └── WishlistContext.jsx
├── config/
│   └── firebase.js          (deprecated - kept for compatibility)
├── services/
│   └── api.js              (Product API)
├── data/
│   └── products.js         (Product data)
└── index.css              (Tailwind + custom styles)
```

## Available Scripts

```powershell
# Development
npm run dev              # Start Vite dev server
npm run server           # Start JSON server (optional)
npm run dev:all          # Start both servers

# Build
npm run build            # Build for production
npm run preview          # Preview production build

# Code Quality
npm run lint             # Run ESLint
npm run typecheck        # Run TypeScript checks
```

## Dependencies

### Core
- **React 18.3.1** - UI library
- **React Router DOM 7.9.4** - Routing
- **Vite 5.4.2** - Build tool

### UI/UX
- **TailwindCSS 3.4.1** - Styling
- **Framer Motion 12.23.24** - Animations
- **Lucide React 0.344.0** - Icons

### Data
- **Axios 1.6.7** - HTTP client
- **JSON Server 0.17.4** - Mock API (optional)

### Development
- **TypeScript 5.5.3**
- **ESLint 9.9.1**
- **Concurrently 8.2.2**

## localStorage Keys

The application uses these localStorage keys:

### Authentication
- `ashley-users` - All registered users
- `ashley-current-user` - Currently logged-in user

### Shopping
- `ashley-products` - Product cache
- `ashley-categories` - Category cache
- `ashley-cart` - Shopping cart items
- `ashley-wishlist` - Wishlist items

## Testing

### Test User Signup
1. Go to `/signup`
2. Fill in form
3. Submit
4. Should redirect to home
5. Should see name in navbar

### Test User Login
1. Log out if logged in
2. Go to `/login`
3. Enter credentials
4. Should redirect to home

### Test Protected Routes
1. Try accessing `/cart` without login
2. Should redirect to `/login`
3. After login, should access cart

### Test Shopping Flow
1. Browse products
2. Add to cart (requires login)
3. View cart
4. Proceed to checkout
5. Complete order

## Browser DevTools

### View localStorage Data
1. Open DevTools (F12)
2. Go to Application/Storage tab
3. Expand Local Storage
4. Click your domain
5. See all `ashley-*` keys

### Clear All Data
```javascript
// In browser console
localStorage.clear();
```

## Troubleshooting

### Blank Screen
1. Check browser console (F12)
2. Hard refresh (Ctrl+Shift+R)
3. Clear browser cache

### Login Not Working
1. Check if user exists in localStorage
2. Verify email/password match
3. Check browser console for errors

### Products Not Loading
1. Check if `ashley-products` exists in localStorage
2. Try starting JSON server: `npm run server`
3. Check network tab in DevTools

### Cart/Wishlist Issues
1. Make sure you're logged in
2. Check localStorage for cart/wishlist keys
3. Clear localStorage and try again

## Security Notes

⚠️ **This is a development implementation:**
- Passwords stored in plain text
- No server-side validation
- Not suitable for production
- Data visible in DevTools

For production, use:
- Proper backend authentication
- Password hashing (bcrypt)
- JWT tokens
- HTTPS
- Rate limiting

## Features Breakdown

### ✅ Working Features
- [x] User signup/login (localStorage)
- [x] Session persistence
- [x] Product browsing
- [x] Product search/filter
- [x] Shopping cart (add/remove/update)
- [x] Wishlist
- [x] Checkout process
- [x] Order confirmation
- [x] Protected routes
- [x] Responsive design
- [x] Smooth animations

### 🚫 Removed Features
- [x] Firebase Authentication
- [x] Firestore Database
- [x] Supabase integration

## Documentation

- **LOCALSTORAGE_AUTH_GUIDE.md** - Authentication details
- **LOCALSTORAGE_GUIDE.md** - Data storage guide
- **QUICK_START.md** - Quick setup guide
- **TROUBLESHOOTING.md** - Common issues (outdated)

## Performance

- ⚡ Fast initial load
- ⚡ Instant authentication
- ⚡ No network requests for auth
- ⚡ Works offline
- ⚡ Smooth animations

## Browser Support

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)

Requires:
- localStorage support
- ES6+ JavaScript
- CSS Grid/Flexbox

## Contributing

This is a demo/learning project. Feel free to:
- Fork the repository
- Make improvements
- Add features
- Fix bugs

## License

MIT License - Free to use for learning and development

## Credits

- **UI Design:** Inspired by Ashley Furniture
- **Icons:** Lucide React
- **Images:** Pexels (free stock photos)
- **Animations:** Framer Motion

## Next Steps

### For Learning
- ✅ Study the authentication flow
- ✅ Understand localStorage usage
- ✅ Learn React Context API
- ✅ Practice with React Router

### For Production
- [ ] Implement backend API
- [ ] Add password hashing
- [ ] Use JWT tokens
- [ ] Add email verification
- [ ] Implement proper security
- [ ] Add payment integration
- [ ] Deploy to hosting

## Support

For issues or questions:
1. Check documentation files
2. Review browser console
3. Check localStorage data
4. Clear cache and retry

---

**Version:** 2.0.0 (localStorage)  
**Last Updated:** October 22, 2025  
**Status:** ✅ Fully Functional (Development)

🎉 **Enjoy building with Ashley Furniture Clone!**
