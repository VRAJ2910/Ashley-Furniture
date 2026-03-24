# 📦 LocalStorage Implementation Guide

## ✅ Problem Solved!

Your products are now **automatically stored in localStorage** and will work **even without JSON Server running**!

## 🎯 How It Works

### Automatic Fallback System
The app now uses a **smart fallback system**:

1. **First Try**: Fetch from JSON Server (if running)
2. **Fallback**: Use localStorage (always available)
3. **Cache**: Save JSON Server data to localStorage for offline use

### What's Stored in localStorage

#### 1. **Products** (`ashley-products`)
- All 20 furniture products
- Automatically initialized on first load
- Updated when JSON Server is available

#### 2. **Categories** (`ashley-categories`)
- 7 product categories
- Living Room, Bedroom, Dining Room, Mattresses, Kids, Outdoor, Home Decor

#### 3. **Cart** (`ashley-cart`)
- Shopping cart items
- Quantities
- Persists across sessions

#### 4. **Wishlist** (`ashley-wishlist`)
- Saved favorite products
- Persists across sessions

#### 5. **User Authentication** (`ashley-user`)
- Logged-in user data
- Email and name
- Persists across sessions

## 🚀 Running the App

### Option 1: With JSON Server (Recommended)
```bash
npm run dev:all
```
- Products load from JSON Server
- Automatically cached to localStorage
- Full API functionality

### Option 2: Without JSON Server (Works Now!)
```bash
npm run dev
```
- Products load from localStorage
- All features work normally
- No backend needed!

## 📊 Data Flow

```
┌─────────────────────────────────────────────────┐
│  App Starts                                     │
└─────────────────┬───────────────────────────────┘
                  │
                  ▼
┌─────────────────────────────────────────────────┐
│  Initialize localStorage                        │
│  - Check if ashley-products exists              │
│  - If not, save all 20 products                 │
│  - Check if ashley-categories exists            │
│  - If not, save all 7 categories                │
└─────────────────┬───────────────────────────────┘
                  │
                  ▼
┌─────────────────────────────────────────────────┐
│  Try to fetch from JSON Server                  │
│  (timeout: 2 seconds)                           │
└─────────────────┬───────────────────────────────┘
                  │
         ┌────────┴────────┐
         │                 │
         ▼                 ▼
    ┌────────┐      ┌──────────────┐
    │Success │      │ Failed/Timeout│
    └────┬───┘      └──────┬───────┘
         │                 │
         ▼                 ▼
┌─────────────────┐ ┌─────────────────────┐
│ Use Server Data │ │ Use localStorage    │
│ Cache to        │ │ (Fallback)          │
│ localStorage    │ │                     │
└─────────────────┘ └─────────────────────┘
```

## 🔍 Checking localStorage

### Open Browser DevTools:
1. Press `F12` or `Right-click → Inspect`
2. Go to **Application** tab (Chrome) or **Storage** tab (Firefox)
3. Click **Local Storage** → `http://localhost:5173`

### You'll see:
```
ashley-products      → [Array of 20 products]
ashley-categories    → [Array of 7 categories]
ashley-cart          → [Your cart items]
ashley-wishlist      → [Your wishlist items]
ashley-user          → {email, name} (if logged in)
```

## 🛠️ Managing localStorage

### Clear All Data
```javascript
// Open browser console (F12) and run:
localStorage.clear();
// Then refresh the page
```

### Clear Specific Data
```javascript
// Clear products only
localStorage.removeItem('ashley-products');

// Clear cart only
localStorage.removeItem('ashley-cart');

// Clear user session
localStorage.removeItem('ashley-user');
```

### View Products
```javascript
// Open browser console and run:
const products = JSON.parse(localStorage.getItem('ashley-products'));
console.table(products);
```

### Add Custom Product
```javascript
const products = JSON.parse(localStorage.getItem('ashley-products'));
products.push({
  id: 21,
  name: "Custom Product",
  category: "Living Room",
  price: 599,
  image: "https://example.com/image.jpg",
  description: "My custom product"
});
localStorage.setItem('ashley-products', JSON.stringify(products));
// Refresh page to see changes
```

## 🎨 Benefits of This System

### ✅ **Always Works**
- No dependency on JSON Server
- Works offline
- Instant loading

### ✅ **Data Persistence**
- Cart survives page refresh
- Wishlist saved permanently
- User stays logged in

### ✅ **Performance**
- Fast loading from localStorage
- No network delays
- Smooth user experience

### ✅ **Hybrid Approach**
- Uses server when available
- Falls back to local data
- Best of both worlds

## 🔄 Data Sync

### When JSON Server is Running:
1. Fetches fresh data from server
2. Updates localStorage cache
3. Uses cached data if server fails

### When JSON Server is NOT Running:
1. Uses localStorage immediately
2. No errors or delays
3. All features work normally

## 📝 localStorage Keys Reference

| Key | Purpose | Data Type |
|-----|---------|-----------|
| `ashley-products` | Product catalog | Array of objects |
| `ashley-categories` | Category list | Array of objects |
| `ashley-cart` | Shopping cart | Array of objects |
| `ashley-wishlist` | Saved items | Array of objects |
| `ashley-user` | User session | Object {email, name} |

## 🐛 Troubleshooting

### Products Not Showing?
1. Open DevTools Console (F12)
2. Check for errors
3. Run: `localStorage.getItem('ashley-products')`
4. If null, refresh the page

### Clear and Reinitialize
```javascript
// In browser console:
localStorage.removeItem('ashley-products');
localStorage.removeItem('ashley-categories');
// Refresh page - data will be reinitialized
```

### Check if Data Exists
```javascript
// In browser console:
console.log('Products:', localStorage.getItem('ashley-products') ? 'EXISTS' : 'MISSING');
console.log('Categories:', localStorage.getItem('ashley-categories') ? 'EXISTS' : 'MISSING');
console.log('Cart:', localStorage.getItem('ashley-cart') ? 'EXISTS' : 'MISSING');
```

## 🎉 Summary

Your app now has **complete localStorage integration**:

✅ **Products load automatically** (no server needed)  
✅ **Cart persists** across sessions  
✅ **Wishlist saved** permanently  
✅ **User stays logged in**  
✅ **Works offline**  
✅ **Fast and reliable**  

**Just run `npm run dev` and everything works!**

No need to worry about JSON Server - your data is always available in localStorage!
