"use client";

import { useState, useEffect } from "react";
import { Heart, ShoppingCart, Search } from "lucide-react";
import { useWishlist } from "../../context/WishlistContext";
import { useCart } from "../../context/CartContext";
import QuickViewModal from "./QuickViewModal";
import requireLogin from "../../utils/requireLogin";
import { useRouter } from "next/navigation";
import { Star } from "lucide-react";
import Image from "next/image";

export default function ProductCard({ product }) {
  const router = useRouter();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { addToCartOnce, cart } = useCart();

  const [openQuickView, setOpenQuickView] = useState(false);

  const [poppingHeart, setPoppingHeart] = useState(null);
  const [addedId, setAddedId] = useState(null);

  const isWishlisted = isInWishlist(product._id);
  const isInCart = cart.some((i) => i.id === product._id);

  const rating = product.avgRating || 0;

  return (
    <>
      <div
        onClick={() => router.push(`/product/${product._id}`)}
        className="
        relative
        bg-[#15171c]
        border border-white/10
        rounded-2xl
        p-6
        overflow-hidden
        group
        transition
        hover:border-[#d7ff00]
        hover:shadow-[0_0_35px_rgba(215,255,0,0.0)] cursor-pointer
      "
      >
        {/* 🔥 Neon Hover Glow */}
        <div
          className="
          absolute inset-0
          opacity-0
          group-hover:opacity-100
          transition
          bg-[radial-gradient(circle_at_top,#d7ff0020,transparent_50%)]
        "
        />

        {/* HOT BADGE */}
        <span
          className="
          absolute top-4 left-4
          bg-[#d7ff00]
          text-black
          text-xs
          px-3 py-1
          font-bold
          tracking-wide
          shadow-[0_0_15px_#d7ff00]
          z-10
        "
        >
          HOT
        </span>

        {/* IMAGE */}
        <div className="h-[260px] flex items-center justify-center mb-6">
          <Image
            src={product.img}
            alt={`${product.title} ${product.cat} - fitness product online India best price`}
            width={260}
            height={260}
            loading="lazy"
            sizes="(max-width: 768px) 100vw, 260px"
            className="
      max-h-full
      object-contain
      transition
      duration-500
      group-hover:scale-110
      drop-shadow-[0_25px_35px_rgba(0,0,0,.7)]
    "
          />
        </div>

        {/* TEXT */}
        <p className="text-sm text-gray-400 tracking-wide">{product.cat}</p>

        <h3 className="font-semibold mt-1 text-white tracking-wide">
          {product.title}
        </h3>

        {/* ⭐ RATING */}
        <div className="flex items-center gap-2 mt-1">
          <div className="flex items-center gap-1 text-yellow-400">
            {Array.from({ length: 5 }).map((_, i) => {
              const full = rating >= i + 1;
              const half = rating >= i + 0.5 && rating < i + 1;

              return (
                <div key={i} className="relative">
                  {/* empty star */}
                  <Star size={13} className="text-gray-600" />

                  {/* full star */}
                  {full && (
                    <Star
                      size={13}
                      className="absolute top-0 left-0 fill-yellow-400 text-yellow-400"
                    />
                  )}

                  {/* half star */}
                  {half && (
                    <Star
                      size={13}
                      className="absolute top-0 left-0 fill-yellow-400 text-yellow-400"
                      style={{ clipPath: "inset(0 50% 0 0)" }}
                    />
                  )}
                </div>
              );
            })}
          </div>

          <span className="text-sm text-gray-400">
            {(product.avgRating || 0).toFixed(1)} ({product.reviewCount || 0})
          </span>
        </div>

        <p className="font-bold mt-2 text-[#d7ff00] text-lg">
          ₹ {product.unitPrice}
        </p>

        {/* ACTION BAR */}
        <div
          className="
          absolute right-0 top-0
          h-20 w-12
          flex flex-col
          items-center
          gap-7
          pt-6
          translate-x-0
          lg:translate-x-full lg:group-hover:translate-x-0
          transition-transform duration-300 ease-out
          z-20
        "
        >
          {/* SEARCH */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              setOpenQuickView(true);
            }}
            className="text-white hover:text-[#d7ff00] transition cursor-pointer"
          >
            <Search size={20} />
          </button>

          {/* WISHLIST */}
          <button
            onClick={(e) => {
              e.stopPropagation();

              requireLogin(() => {
                toggleWishlist({
                  id: product._id,
                  title: product.title,
                  price: product.price,
                  img: product.img,
                });

                if (!isWishlisted) {
                  setPoppingHeart(product._id);
                  setTimeout(() => setPoppingHeart(null), 350);
                }
              });
            }}
            className={`
    transition cursor-pointer
    ${isWishlisted ? "text-[#d7ff00]" : "text-white hover:text-[#d7ff00]"}
    ${poppingHeart === product._id ? "animate-heart-pop" : ""}
  `}
          >
            <Heart size={20} fill={isWishlisted ? "#d7ff00" : "none"} />
          </button>

          {/* CART */}
          <button
            onClick={(e) => {
              e.stopPropagation();

              requireLogin(() => {
                addToCartOnce({
                  id: product._id,
                  title: product.title,
                  displayPrice: product.price,
                  unitPrice: product.unitPrice,
                  img: product.img,
                  mode: "card",
                });

                setAddedId(product._id);
                setTimeout(() => setAddedId(null), 600);
              });
            }}
            className={`
    transition cursor-pointer
    ${
      addedId === product._id
        ? "text-[#d7ff00] scale-125"
        : isInCart
          ? "text-[#d7ff00]"
          : "text-white hover:text-[#d7ff00]"
    }
  `}
          >
            <ShoppingCart size={20} />
          </button>
        </div>
      </div>
      {openQuickView && (
        <QuickViewModal
          product={product}
          onClose={() => setOpenQuickView(false)}
        />
      )}
    </>
  );
}
