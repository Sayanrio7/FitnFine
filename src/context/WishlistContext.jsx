"use client";

import { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";

const WishlistContext = createContext();

export function WishlistProvider({ children }) {
  const [wishlist, setWishlist] = useState([]);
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

  /* ================= LOAD WISHLIST ================= */

  useEffect(() => {
    if (!userId) return;

    const fetchWishlist = async () => {
      try {
        const res = await axios.get(
          `https://fitnfinenode.apdux.online/api/viewwishlist/${userId}`,
        );

        const items = res.data.wishlistItems.map((item) => ({
          id: item.productId._id,
          title: item.productId.productName,
          unitPrice:
            item.productId.salePriceAmount || item.productId.regularPrice,
          img: item.productId.singleImage,
          cat: item.productId.category,
        }));

        setWishlist(items);
      } catch (err) {
        console.error("Wishlist load error", err);
      }
    };

    fetchWishlist();
  }, [userId]);

  useEffect(() => {
    if (!userId) {
      setWishlist([]);
    }
  }, [userId]);

  /* ================= TOGGLE ================= */

  const toggleWishlist = async (product) => {
    if (!userId) {
      toast.error("Please login first");
      return;
    }

    const exists = wishlist.some((item) => item.id === product.id);

    // 🔥 OPTIMISTIC UPDATE (instant UI)
    if (exists) {
      setWishlist((prev) => prev.filter((item) => item.id !== product.id));
    } else {
      setWishlist((prev) => [...prev, product]);
    }

    try {
      await axios.post("https://fitnfinenode.apdux.online/api/addwishlist", {
        userId: userId,
        productId: product.id,
      });
    } catch (err) {
      console.error("Wishlist update failed", err);

      // rollback if error
      if (exists) {
        setWishlist((prev) => [...prev, product]);
      } else {
        setWishlist((prev) => prev.filter((item) => item.id !== product.id));
      }
    }
  };

  const isInWishlist = (id) => {
    return wishlist.some((item) => item.id === id);
  };

  return (
    <WishlistContext.Provider
      value={{ wishlist, toggleWishlist, isInWishlist }}
    >
      {children}
    </WishlistContext.Provider>
  );
}

export const useWishlist = () => useContext(WishlistContext);
