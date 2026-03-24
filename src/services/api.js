import axios from 'axios';
import { productsData } from '../data/products';

const API_URL = 'http://localhost:5000';
const STORAGE_KEY = 'ashley-products';
const CATEGORIES_KEY = 'ashley-categories';

// Initialize localStorage with products data if not exists
const initializeStorage = () => {
  if (!localStorage.getItem(STORAGE_KEY)) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(productsData));
  }
  
  if (!localStorage.getItem(CATEGORIES_KEY)) {
    const categories = [
      {
        id: 1,
        name: "Living Room",
        description: "Sofas, chairs, coffee tables, and more for your living space",
        image: "https://images.pexels.com/photos/1866149/pexels-photo-1866149.jpeg?auto=compress&cs=tinysrgb&w=800"
      },
      {
        id: 2,
        name: "Bedroom",
        description: "Beds, dressers, nightstands for a restful retreat",
        image: "https://images.pexels.com/photos/1743229/pexels-photo-1743229.jpeg?auto=compress&cs=tinysrgb&w=800"
      },
      {
        id: 3,
        name: "Dining Room",
        description: "Dining tables, chairs, and bar stools for memorable meals",
        image: "/images/dining-gathering.jpg"
      },
      {
        id: 4,
        name: "Mattresses",
        description: "Premium mattresses for the perfect night's sleep",
        image: "https://images.pexels.com/photos/271897/pexels-photo-271897.jpeg?auto=compress&cs=tinysrgb&w=800"
      },
      {
        id: 5,
        name: "Kids",
        description: "Fun and functional furniture for children's rooms",
        image: "https://images.pexels.com/photos/1743229/pexels-photo-1743229.jpeg?auto=compress&cs=tinysrgb&w=800"
      },
      {
        id: 6,
        name: "Outdoor",
        description: "Patio sets and outdoor furniture for your backyard",
        image: "https://images.pexels.com/photos/1866149/pexels-photo-1866149.jpeg?auto=compress&cs=tinysrgb&w=800"
      },
      {
        id: 7,
        name: "Home Decor",
        description: "Mirrors, rugs, and accessories to complete your space",
        image: "https://images.pexels.com/photos/1350789/pexels-photo-1350789.jpeg?auto=compress&cs=tinysrgb&w=800"
      }
    ];
    localStorage.setItem(CATEGORIES_KEY, JSON.stringify(categories));
  }
};

// Get products from localStorage
const getProductsFromStorage = () => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : productsData;
  } catch (error) {
    console.error('Error reading from localStorage:', error);
    return productsData;
  }
};

// Save products to localStorage
const saveProductsToStorage = (products) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
  } catch (error) {
    console.error('Error saving to localStorage:', error);
  }
};

export const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 2000, // 2 second timeout
});

export const getProducts = async () => {
  initializeStorage();
  
  try {
    const response = await api.get('/products');
    const products = response.data;
    // Save to localStorage as cache
    saveProductsToStorage(products);
    return products;
  } catch (error) {
    console.warn('JSON Server not available, using localStorage:', error.message);
    // Fallback to localStorage
    return getProductsFromStorage();
  }
};

export const getProductById = async (id) => {
  initializeStorage();
  
  try {
    const response = await api.get(`/products/${id}`);
    return response.data;
  } catch (error) {
    console.warn('JSON Server not available, using localStorage');
    // Fallback to localStorage
    const products = getProductsFromStorage();
    return products.find(p => p.id === parseInt(id)) || null;
  }
};

export const getProductsByCategory = async (category) => {
  initializeStorage();
  
  try {
    const response = await api.get(`/products?category=${category}`);
    return response.data;
  } catch (error) {
    console.warn('JSON Server not available, using localStorage');
    // Fallback to localStorage
    const products = getProductsFromStorage();
    return products.filter(p => p.category === category);
  }
};

export const getCategories = async () => {
  initializeStorage();
  
  try {
    const response = await api.get('/categories');
    return response.data;
  } catch (error) {
    console.warn('JSON Server not available, using localStorage');
    // Fallback to localStorage
    const stored = localStorage.getItem(CATEGORIES_KEY);
    return stored ? JSON.parse(stored) : [];
  }
};
