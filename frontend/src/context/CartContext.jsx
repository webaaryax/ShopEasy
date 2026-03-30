import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState(() => {
    try {
      const savedCartItems = localStorage.getItem("cartItems");
      return savedCartItems ? JSON.parse(savedCartItems) : [];
    } catch (error) {
      console.error("Failed to parse cartItems from localStorage:", error);
      return [];
    }
  });

  const [appliedCoupon, setAppliedCoupon] = useState(() => {
    try {
      const savedCoupon = localStorage.getItem("appliedCoupon");
      return savedCoupon ? JSON.parse(savedCoupon) : null;
    } catch (error) {
      console.error("Failed to parse appliedCoupon from localStorage:", error);
      return null;
    }
  });

  useEffect(() => {
    localStorage.setItem("cartItems", JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    if (appliedCoupon) {
      localStorage.setItem("appliedCoupon", JSON.stringify(appliedCoupon));
    } else {
      localStorage.removeItem("appliedCoupon");
    }
  }, [appliedCoupon]);

  const addToCart = (product, qty = 1) => {
    if (!product?._id) return;

    setCartItems((prevItems) => {
      const existingItem = prevItems.find((item) => item._id === product._id);

      const productPrice =
        product.salePrice && product.salePrice > 0
          ? product.salePrice
          : product.price;

      const safeStock = Number(product.stock) || 0;
      const safeQty = Math.max(1, Number(qty) || 1);

      if (existingItem) {
        return prevItems.map((item) =>
          item._id === product._id
            ? {
                ...item,
                qty: safeStock > 0 ? Math.min(item.qty + safeQty, safeStock) : item.qty,
              }
            : item
        );
      }

      return [
        ...prevItems,
        {
          _id: product._id,
          name: product.name || "",
          slug: product.slug || "",
          price: Number(productPrice) || 0,
          image: product?.images?.[0]?.url || "",
          stock: safeStock,
          qty: safeStock > 0 ? Math.min(safeQty, safeStock) : 1,
          product,
        },
      ];
    });
  };

  const removeFromCart = (id) => {
    setCartItems((prevItems) => prevItems.filter((item) => item._id !== id));
  };

  const updateQuantity = (id, qty) => {
    const nextQty = Number(qty) || 1;

    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item._id === id
          ? {
              ...item,
              qty: Math.max(1, Math.min(nextQty, item.stock || 1)),
            }
          : item
      )
    );
  };

  const clearCart = () => {
    setCartItems([]);
    setAppliedCoupon(null);
  };

  const applyCoupon = (couponData) => {
    setAppliedCoupon(couponData);
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
  };

  const subtotal = useMemo(() => {
    return cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);
  }, [cartItems]);

  const discountAmount = useMemo(() => {
    return Number(appliedCoupon?.discountAmount) || 0;
  }, [appliedCoupon]);

  const totalPrice = useMemo(() => {
    const total = subtotal;
    return total > 0 ? total : 0;
  }, [subtotal, discountAmount]);

  const totalItems = useMemo(() => {
    return cartItems.reduce((acc, item) => acc + item.qty, 0);
  }, [cartItems]);

  const value = {
    cartItems,
    appliedCoupon,
    subtotal,
    discountAmount,
    totalPrice,
    totalItems,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    applyCoupon,
    removeCoupon,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export const useCart = () => {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }

  return context;
};