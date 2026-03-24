# Ashley Furniture E-Commerce Setup Guide

## 🎉 What's New

### ✅ Completed Features:
1. **JSON Server Integration** - All products now served from `db.json`
2. **Product Categories** - Products organized by: Living Room, Bedroom, Dining Room, Mattresses, Kids, Outdoor, Home Decor
3. **Custom Image** - Your uploaded dining gathering image is set for "Every gathering made memorable" section
4. **Cool Animations** - Added throughout the website:
   - Fade in/out effects
   - Slide animations
   - Scale transitions
   - Bounce effects
   - Pulse animations
   - Hover lift effects
5. **Animated Logo** - Color-shifting gradient animation on the Ashley logo
6. **Authentication System** - Login/Signup with protected cart access

## 📦 Installation Steps

### 1. Install Dependencies
```bash
npm install
```

This will install:
- `axios` - For API calls
- `json-server` - For mock backend
- `concurrently` - To run multiple servers

### 2. Add Your Image
The uploaded dining gathering image needs to be saved to:
```
public/images/dining-gathering.jpg
```

**Important:** Save your uploaded image (the family dining photo) to this location.

### 3. Start the Application

#### Option A: Run Both Servers Together (Recommended)
```bash
npm run dev:all
```

This starts:
- JSON Server on `http://localhost:5000`
- Vite Dev Server on `http://localhost:5173`

#### Option B: Run Separately
Terminal 1:
```bash
npm run server
```

Terminal 2:
```bash
npm run dev
```

## 🎨 Animations Added

### Global Animations (in `src/index.css`):
- `animate-fadeIn` - Fade in with upward movement
- `animate-fadeInUp` - Fade in from bottom
- `animate-slideInLeft` - Slide in from left
- `animate-slideInRight` - Slide in from right
- `animate-scaleIn` - Scale up animation
- `animate-bounce-slow` - Slow bounce effect
- `animate-pulse-slow` - Slow pulse effect
- `logo-gradient` - Color-shifting gradient for logo
- `hover-lift` - Lift effect on hover

### Where Animations Are Applied:
- **Navbar**: Logo has color-shifting gradient animation
- **Hero Section**: Text slides in from left with staggered delays
- **Product Cards**: Fade in up with hover lift effect
- **Category Sections**: Slide in from left/right based on layout
- **Shop Page**: Filters slide in, products fade in
- **Product Detail**: Images and content slide in from sides
- **Cart/Wishlist**: Fade in effects
- **Footer**: Staggered fade in for columns
- **Login/Signup**: Scale in animation
- **All Buttons**: Hover scale and color transitions

## 🗂️ Database Structure

### Products Endpoint
`GET http://localhost:5000/products`

Returns all products with fields:
- id, name, category, price, originalPrice, discount, image, description

### Categories Endpoint
`GET http://localhost:5000/categories`

Returns all categories with:
- id, name, description, image

### Filter by Category
`GET http://localhost:5000/products?category=Living%20Room`

## 📁 Project Structure

```
project/
├── db.json                    # JSON Server database
├── public/
│   └── images/
│       └── dining-gathering.jpg  # Your uploaded image
├── src/
│   ├── components/
│   │   ├── CategorySection.jsx   # Animated category display
│   │   ├── Footer.jsx            # Animated footer
│   │   ├── HeroSection.jsx       # Animated hero
│   │   ├── Navbar.jsx            # Animated logo & nav
│   │   ├── ProductCard.jsx       # Animated product cards
│   │   └── RequireAuth.jsx       # Auth guard
│   ├── context/
│   │   ├── AuthContext.jsx       # Authentication
│   │   ├── CartContext.jsx       # Shopping cart
│   │   └── WishlistContext.jsx   # Wishlist
│   ├── pages/
│   │   ├── Cart.jsx              # Animated cart page
│   │   ├── Home.jsx              # Animated home page
│   │   ├── Login.jsx             # Animated login
│   │   ├── ProductDetail.jsx     # Animated product details
│   │   ├── Shop.jsx              # Animated shop with filters
│   │   ├── Signup.jsx            # Animated signup
│   │   └── Wishlist.jsx          # Wishlist page
│   ├── services/
│   │   └── api.js                # API service layer
│   ├── index.css                 # Custom animations
│   └── App.jsx                   # Main app with routes
└── package.json
```

## 🎯 Key Features

### 1. Product Categories
Products are now organized into 7 categories:
- Living Room (sofas, chairs, coffee tables)
- Bedroom (beds, dressers, nightstands)
- Dining Room (tables, chairs, bar stools)
- Mattresses (memory foam, hybrid)
- Kids (bunk beds, storage)
- Outdoor (patio sets, furniture)
- Home Decor (mirrors, rugs, desks)

### 2. Custom Image Integration
The "Every gathering made memorable" section now displays your uploaded family dining photo from `/images/dining-gathering.jpg`

### 3. Animation System
All pages and components have smooth, professional animations:
- Page load animations
- Hover effects
- Transition animations
- Logo color animation (8-second gradient cycle)

### 4. Authentication Flow
- Users must login to add items to cart
- Protected cart route
- Redirect back to intended page after login
- Persistent auth via localStorage

## 🚀 Usage

1. **Browse Products**: Visit home page or shop page
2. **Filter by Category**: Use sidebar filters on shop page
3. **View Product Details**: Click any product card
4. **Add to Cart**: Login required - redirects to login if not authenticated
5. **Manage Cart**: View, update quantities, remove items
6. **Checkout**: (Ready for payment integration)

## 🎨 Customization

### Change Animation Speed
Edit `src/index.css` keyframe durations:
```css
@keyframes fadeIn {
  /* Adjust timing here */
}
```

### Modify Logo Colors
Edit the `colorShift` animation in `src/index.css`:
```css
@keyframes colorShift {
  0% { background: linear-gradient(...); }
  /* Add your colors */
}
```

### Add More Products
Edit `db.json` and add products to the `products` array.

## 📝 Notes

- **Image Path**: Make sure to save your uploaded image to `public/images/dining-gathering.jpg`
- **JSON Server**: Must be running for products to load
- **Port 5000**: JSON Server uses port 5000 by default
- **Port 5173**: Vite dev server uses port 5173

## 🐛 Troubleshooting

### Products Not Loading?
- Check if JSON Server is running on port 5000
- Check browser console for errors
- Verify `db.json` exists in project root

### Image Not Showing?
- Verify image is saved to `public/images/dining-gathering.jpg`
- Check image file name matches exactly
- Clear browser cache

### Animations Not Working?
- Check if Tailwind CSS is properly configured
- Verify `src/index.css` is imported in `main.tsx`
- Check browser DevTools for CSS errors

## 🎉 Enjoy Your Animated E-Commerce Site!

All animations are smooth, professional, and enhance the user experience. The logo has a beautiful color-shifting effect, and every interaction feels polished and modern.
