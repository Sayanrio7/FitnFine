"use client";

import { X, Heart, ShoppingCart } from "lucide-react";
import { useState, useEffect } from "react";
import { useCart } from "../../context/CartContext";
import { useWishlist } from "../../context/WishlistContext";
import { useRouter } from "next/navigation";
import requireLogin from "../../utils/requireLogin";
import Image from "next/image";

export default function QuickViewModal({ product, onClose }) {
  const { cart, setCartQty, buyNow } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const router = useRouter();

  if (!product) return null;

  const existingItem = cart.find((item) => item.id === product.id);
  const [qty, setQty] = useState(existingItem?.qty || 1);

  useEffect(() => {
    if (existingItem) {
      setQty(existingItem.qty);
    }
  }, [existingItem]);

  const user = JSON.parse(localStorage.getItem("user") || "null");

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center">
      {/* OVERLAY */}
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* MODAL */}
      <div className="relative bg-white max-w-4xl w-full mx-4 max-h-[90vh] overflow-y-auto shadow-2xl grid md:grid-cols-2 gap-10 p-8 animate-fade-in">
        {/* CLOSE */}
        <button
          onClick={onClose}
          className="absolute right-3 top-3 w-8 h-8 flex items-center justify-center group rounded-full bg-black/10 cursor-pointer"
        >
          <span className="absolute w-4 h-[2px] bg-black rotate-45 group-hover:rotate-0 transition" />
          <span className="absolute w-4 h-[2px] bg-black -rotate-45 group-hover:rotate-0 transition" />
        </button>

        {/* IMAGE */}
        <div className="flex items-center justify-center bg-gray-100 p-6">
          <Image
            src={product.img}
            loading="lazy"
            alt={product.title}
            className="max-h-[420px] object-contain"
          />
        </div>

        {/* INFO */}
        <div className="flex flex-col">
          <h2 className="text-2xl font-semibold mb-2">{product.title}</h2>

          <p className="text-sm text-gray-500 mb-1">{product.cat}</p>

          <p className="text-2xl font-bold mb-4">₹ {product.unitPrice}</p>

          {/* ✅ Dynamic Description */}
          <div
            className="text-sm text-gray-600 mb-4 leading-relaxed [&_ul]:list-disc [&_ul]:ml-6 [&_ol]:list-decimal [&_ol]:ml-6"
            dangerouslySetInnerHTML={{
              __html:
                product.description ||
                "Premium quality product designed for performance and daily use.",
            }}
          />

          {/* ✅ Dynamic Availability */}
          <p className="text-sm mb-6">
            Availability:
            <span
              className={`ml-2 font-semibold ${
                product.status === "draft" ? "text-red-600" : "text-green-600"
              }`}
            >
              {product.status === "draft" ? "Out of Stock" : "In Stock"}
            </span>
          </p>

          {/* QTY */}
          <div className="flex items-center gap-4 mb-6">
            <span className="text-sm font-medium">Qty:</span>

            <div className="flex items-center overflow-hidden">
              <button
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="px-4 py-2 bg-gray-100 border-r border-gray-300 hover:bg-gray-300 cursor-pointer"
              >
                −
              </button>

              <span className="px-4 py-2">{qty}</span>

              <button
                onClick={() => setQty((q) => q + 1)}
                className="px-4 py-2 bg-gray-100 border-l border-gray-300 hover:bg-gray-300 cursor-pointer"
              >
                +
              </button>
            </div>
          </div>

          {/* ACTIONS */}
          <div className="flex gap-4 mb-4">
            <button
              onClick={() =>
                requireLogin(() => {
                  setCartQty(product, qty);
                  onClose();
                })
              }
              className="flex items-center gap-2 bg-black text-white px-6 py-3 hover:bg-[#d7ff00] hover:text-black transition cursor-pointer"
            >
              <ShoppingCart size={18} />
              Add to Cart
            </button>

            <button
              onClick={() =>
                requireLogin(() => {
                  toggleWishlist(product);
                })
              }
              className={`border px-4 transition cursor-pointer ${
                isInWishlist(product.id)
                  ? "border-black text-[#00000075]"
                  : "hover:border-black"
              }`}
            >
              <Heart
                size={20}
                fill={isInWishlist(product.id) ? "#d7ff00" : "none"}
              />
            </button>
          </div>

          {/* BUY NOW */}
          <button
            onClick={() =>
              requireLogin(() => {
                buyNow(product, qty);
                onClose();
                router.push("/checkout");
              })
            }
            className="w-full border border-black py-3 hover:bg-black hover:text-white transition cursor-pointer"
          >
            Buy Now
          </button>
        </div>
      </div>
    </div>
  );
}
