"use client";

import { useState } from 'react';
import { useCart, CartItem } from '@/app/context/CartContext';
import { useRouter } from 'next/navigation';

interface AddToCartProps {
  game: {
    id: number;
    name: string;
    image: string;
    price: number;
  };
}

export default function AddToCart({ game }: AddToCartProps) {
  const [quantity, setQuantity] = useState(1);
  const [isAdded, setIsAdded] = useState(false);
  const { addItem } = useCart();
  const router = useRouter();

  const handleAddToCart = () => {
    const item: CartItem = {
      id: game.id,
      name: game.name,
      image: game.image,
      price: game.price,
      quantity: quantity
    };
    
    addItem(item);
    setIsAdded(true);
    
    // Reset the "Added" message after 3 seconds
    setTimeout(() => {
      setIsAdded(false);
    }, 3000);
  };

  const handleBuyNow = () => {
    const item: CartItem = {
      id: game.id,
      name: game.name,
      image: game.image,
      price: game.price,
      quantity: quantity
    };
    
    addItem(item);
    router.push('/cart');
  };

  return (
    <div>
      <div className="flex items-center mb-4">
        <div className="mr-4">
          <label htmlFor="quantity" className="block text-sm font-medium text-gray-700 mb-1">
            Cantidad
          </label>
          <div className="flex items-center">
            <button 
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              className="bg-gray-200 px-3 py-1 rounded-l"
            >
              -
            </button>
            <span className="px-4 py-1 bg-gray-100">{quantity}</span>
            <button 
              onClick={() => setQuantity(quantity + 1)}
              className="bg-gray-200 px-3 py-1 rounded-r"
            >
              +
            </button>
          </div>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Total
          </label>
          <div className="text-lg font-semibold">
            ${(game.price * quantity).toFixed(2)}
          </div>
        </div>
      </div>
      
      <div className="flex flex-col sm:flex-row gap-3">
        <button 
          onClick={handleAddToCart}
          className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg font-semibold flex-1"
        >
          {isAdded ? '✓ Añadido al carrito' : 'Añadir al carrito'}
        </button>
        
        <button 
          onClick={handleBuyNow}
          className="bg-gray-800 hover:bg-gray-900 text-white px-6 py-3 rounded-lg font-semibold flex-1"
        >
          Comprar ahora
        </button>
      </div>
    </div>
  );
}