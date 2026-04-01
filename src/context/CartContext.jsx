"use client";

import { createContext, useContext, useEffect, useState } from "react";
import toast from "react-hot-toast";

const CartContext = createContext();
const BASE_URL = "https://fitnfinenode.apdux.online/api";

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [buyNowItem, setBuyNowItem] = useState(null);

  const [userId, setUserId] = useState(null);

  useEffect(() => {
    const getUser = () => {
      const user = JSON.parse(localStorage.getItem("user") || "null");
      setUserId(user?._id || null);
    };

    getUser();

    window.addEventListener("storage", getUser);

    return () => window.removeEventListener("storage", getUser);
  }, []);

  /* =====================================
     LOAD CART FROM BACKEND
  ====================================== */
  const loadCart = async () => {
    if (!userId) return;

    try {
      const res = await fetch(`${BASE_URL}/viewcart/${userId}`);

      if (res.status === 404) {
        setCart([]);
        return;
      }

      const data = await res.json();

      if (data.success && Array.isArray(data.products)) {
        const formatted = data.products.map((p) => ({
          id: p._id,
          title: p.productName || p.title,
          img: p.singleImage || p.img,
          unitPrice: Number(
            p.salePriceAmount || p.regularPrice || p.unitPrice || 0,
          ),
          qty: Number(p.quantity || 1),
        }));

        setCart(formatted);
      } else {
        setCart([]);
      }
    } catch (err) {
      console.error("Cart load error:", err);
      setCart([]);
    }
  };

  useEffect(() => {
    if (userId) {
      loadCart();
    }
  }, [userId]);

  useEffect(() => {
    if (!userId) {
      setCart([]);
      setBuyNowItem(null);
    }
  }, [userId]);

  /* =====================================
     ADD TO CART
  ====================================== */
  const addToCartOnce = async (product) => {
    if (!userId) {
      toast.error("Please login first");
      return;
    }

    // 🔥 Optimistic update (instant UI)
    setCart((prev) => {
      const exists = prev.find((i) => i.id === product.id);
      if (exists) return prev;

      return [
        ...prev,
        {
          id: product.id,
          title: product.title,
          img: product.img,
          unitPrice: Number(product.unitPrice || 0),
          qty: 1,
        },
      ];
    });

    try {
      await fetch(`${BASE_URL}/addtocart`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          productId: product.id,
          quantity: 1,
          userId,
        }),
      });
    } catch (err) {
      console.error(err);
    }

    setIsCartOpen(true);
  };

  /* =====================================
     SET QUANTITY (Replace)
  ====================================== */
  const setCartQty = async (product, qty = 1) => {
    if (!userId) {
      toast.error("Please login first");
      return;
    }

    // Instant UI update
    setCart((prev) => {
      const exists = prev.find((i) => i.id === product.id);

      if (exists) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty } : item,
        );
      }

      return [
        ...prev,
        {
          id: product.id,
          title: product.title,
          img: product.img,
          unitPrice: Number(product.unitPrice || 0),
          qty,
        },
      ];
    });

    try {
      await fetch(`${BASE_URL}/addtocart`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          productId: product.id,
          quantity: qty,
          userId,
        }),
      });
    } catch (err) {
      console.error(err);
    }

    setIsCartOpen(true);
  };

  /* =====================================
     REMOVE ITEM
  ====================================== */
  const removeFromCart = async (id) => {
    if (!userId) return;

    // instant remove
    setCart((prev) => prev.filter((item) => item.id !== id));

    try {
      await fetch(`${BASE_URL}/cart/item-remove/${id}`, {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId }),
      });
    } catch (err) {
      console.error(err);
    }
  };

  /* =====================================
     UPDATE QTY (+ and -)
  ====================================== */
  const updateQty = async (id, newQty) => {
    if (!userId) return;

    if (newQty < 1) return;

    // 🔥 Instant UI update
    setCart((prev) =>
      prev.map((item) => (item.id === id ? { ...item, qty: newQty } : item)),
    );

    try {
      if (newQty > cart.find((i) => i.id === id)?.qty) {
        await fetch(`${BASE_URL}/quantityincrease/${id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ userId }),
        });
      } else {
        await fetch(`${BASE_URL}/quantitydecrease/${id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ userId }),
        });
      }
    } catch (err) {
      console.error(err);
    }
  };

  const buyNow = (product, qty = 1) => {
    setBuyNowItem({
      id: product.id,
      title: product.title,
      img: product.img,
      unitPrice: Number(product.unitPrice || 0),
      qty,
    });
  };

  /* =====================================
   CLEAR CART
===================================== */
  const clearCart = async () => {
    if (!userId) return;

    try {
      await fetch(`${BASE_URL}/cart/clear/${userId}`, {
        method: "DELETE",
      });
    } catch (err) {
      console.error("Clear cart error:", err);
    }

    setCart([]);
  };

  /* =====================================
   CLEAR BUY NOW
===================================== */
  const clearBuyNow = () => {
    setBuyNowItem(null);
  };

  /* =====================================
     SUBTOTAL
  ====================================== */
  const subtotal = cart.reduce(
    (sum, item) => sum + Number(item.unitPrice || 0) * Number(item.qty || 0),
    0,
  );

  return (
    <CartContext.Provider
      value={{
        cart,
        subtotal,
        addToCartOnce,
        setCartQty,
        removeFromCart,
        updateQty,
        buyNowItem,
        buyNow,
        clearBuyNow,
        clearCart,
        setBuyNowItem,
        isCartOpen,
        setIsCartOpen,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
