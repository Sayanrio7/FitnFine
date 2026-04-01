"use client";

import { WishlistProvider } from "../context/WishlistContext";
import { CartProvider } from "../context/CartContext";
import { Toaster } from "react-hot-toast";

export default function Providers({ children }) {
  return (
    <WishlistProvider>
      <CartProvider>
        {children}

        <Toaster
          position="top-right"
          reverseOrder={false}
          toastOptions={{
            duration: 3000,
          }}
        />
      </CartProvider>
    </WishlistProvider>
  );
}
