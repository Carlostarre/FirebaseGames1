"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useAuth } from '@/app/context/AuthContext';
import { db } from '@/app/firebase/config';
import { doc, setDoc, getDoc, collection, getDocs, deleteDoc } from 'firebase/firestore';

export interface CartItem {
  id: number;
  name: string;
  image: string;
  price: number;
  quantity: number;
}

interface CartContextType {
  items: CartItem[];
  addItem: (item: CartItem) => void;
  removeItem: (id: number) => void;
  updateQuantity: (id: number, quantity: number) => void;
  clearCart: () => void;
  total: number;
}

const CartContext = createContext<CartContextType | null>(null);

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [items, setItems] = useState<CartItem[]>([]);
  const { user } = useAuth();

  // Calculate total
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  // Load cart from Firestore or localStorage
  useEffect(() => {
    const loadCart = async () => {
      if (user) {
        // User is logged in, load from Firestore
        try {
          const cartRef = collection(db, 'users', user.uid, 'cart');
          const snapshot = await getDocs(cartRef);
          
          const cartItems = snapshot.docs.map(doc => ({
            ...doc.data(),
          })) as CartItem[];
          
          setItems(cartItems);
        } catch (error) {
          console.error('Error loading cart from Firestore:', error);
        }
      } else {
        // User is not logged in, load from localStorage
        const savedCart = localStorage.getItem('cart');
        if (savedCart) {
          try {
            setItems(JSON.parse(savedCart));
          } catch (error) {
            console.error('Error parsing cart from localStorage:', error);
          }
        }
      }
    };

    loadCart();
  }, [user]);

  // Save cart to Firestore or localStorage when it changes
  useEffect(() => {
    const saveCart = async () => {
      if (user) {
        // User is logged in, save to Firestore
        try {
          // First, clear existing cart
          const cartRef = collection(db, 'users', user.uid, 'cart');
          const snapshot = await getDocs(cartRef);
          const deletePromises = snapshot.docs.map(doc => deleteDoc(doc.ref));
          await Promise.all(deletePromises);
          
          // Then add current items
          const addPromises = items.map(item => 
            setDoc(doc(db, 'users', user.uid, 'cart', item.id.toString()), item)
          );
          await Promise.all(addPromises);
        } catch (error) {
          console.error('Error saving cart to Firestore:', error);
        }
      } else {
        // User is not logged in, save to localStorage
        localStorage.setItem('cart', JSON.stringify(items));
      }
    };

    saveCart();
  }, [items, user]);

  const addItem = (item: CartItem) => {
    setItems(prevItems => {
      const existingItem = prevItems.find(i => i.id === item.id);
      
      if (existingItem) {
        // Item already exists, update quantity
        return prevItems.map(i => 
          i.id === item.id 
            ? { ...i, quantity: i.quantity + item.quantity } 
            : i
        );
      } else {
        // Item doesn't exist, add it
        return [...prevItems, item];
      }
    });
  };

  const removeItem = (id: number) => {
    setItems(prevItems => prevItems.filter(item => item.id !== id));
  };

  const updateQuantity = (id: number, quantity: number) => {
    if (quantity <= 0) {
      removeItem(id);
      return;
    }
    
    setItems(prevItems => 
      prevItems.map(item => 
        item.id === id ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => {
    setItems([]);
  };

  return (
    <CartContext.Provider value={{ items, addItem, removeItem, updateQuantity, clearCart, total }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};