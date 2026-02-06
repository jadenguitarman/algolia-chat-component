import { createContext, useContext, useState, type ReactNode } from 'react';

export interface CartItem {
  objectID: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
}

interface CartContextType {
  cart: CartItem[];
  addToCart: (product: any) => void;
  removeFromCart: (productID: string) => void;
  cartCount: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [cart, setCart] = useState<CartItem[]>([]);

  const addToCart = (product: any) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.objectID === product.objectID);
      if (existing) {
        return prev.map((item) =>
          item.objectID === product.objectID
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      console.log(product);
      return [...prev, {
        objectID: product.objectID,
        name: product.name,
        price: product.price || 0, // Handle Algolia price format
        image: `https://fxqklbpngldowtbkqezm.supabase.co/storage/v1/object/public/product-images/${product.asin}.jpg`,
        quantity: 1
      }];
    });
  };

  const removeFromCart = (productID: string) => {
    setCart((prev) => prev.filter((item) => item.objectID !== productID));
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, cartCount }}>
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
