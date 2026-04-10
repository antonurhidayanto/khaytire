import { createContext, useContext, useState, useEffect, type ReactNode } from "react";
import { type Product, type Variant } from "../data/products";

interface CartItem {
  product: Product;
  variant: Variant;
  quantity: number;
}

interface CartContextType {
  cartItems: CartItem[];
  addToCart: (item: CartItem) => void;
  removeFromCart: (productId: string, variantId: string) => void;
  checkoutItem: CartItem | null;
  setCheckoutItem: (item: CartItem | null) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider = ({ children }: { children: ReactNode }) => {
  // Load initial cart from localStorage
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    const savedCart = localStorage.getItem("khaytire_cart");
    return savedCart ? JSON.parse(savedCart) : [];
  });

  // Load initial checkoutItem from localStorage (to handle Buy Now across refreshes)
  const [checkoutItem, setCheckoutItem] = useState<CartItem | null>(() => {
    const savedCheckout = localStorage.getItem("khaytire_checkout");
    return savedCheckout ? JSON.parse(savedCheckout) : null;
  });

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem("khaytire_cart", JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    if (checkoutItem) {
      localStorage.setItem("khaytire_checkout", JSON.stringify(checkoutItem));
    } else {
      localStorage.removeItem("khaytire_checkout");
    }
  }, [checkoutItem]);

  const addToCart = (newItem: CartItem) => {
    setCartItems((prev) => {
      const existingItemIndex = prev.findIndex(
        (item) => 
          item.product.id === newItem.product.id && 
          item.variant.id === newItem.variant.id
      );

      if (existingItemIndex > -1) {
        return prev.map((item, index) =>
          index === existingItemIndex
            ? { ...item, quantity: item.quantity + newItem.quantity }
            : item
        );
      }

      return [...prev, newItem];
    });
  };

  const removeFromCart = (productId: string, variantId: string) => {
    setCartItems((prev) => 
      prev.filter((item) => !(item.product.id === productId && item.variant.id === variantId))
    );
  };

  const clearCart = () => {
    setCartItems([]);
    setCheckoutItem(null);
    localStorage.removeItem("khaytire_cart");
    localStorage.removeItem("khaytire_checkout");
  };

  return (
    <CartContext.Provider value={{ 
      cartItems, 
      addToCart, 
      removeFromCart,
      checkoutItem, 
      setCheckoutItem, 
      clearCart 
    }}>
      {children}
    </CartContext.Provider>
  );
};


export const useCart = () => {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
};
