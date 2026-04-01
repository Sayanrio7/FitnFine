"use client";

import { X } from "lucide-react";
const wishlistBanner = "/images/wishlist-banner1.jpg";
import { useWishlist } from "../../context/WishlistContext";
import { useRouter } from "next/navigation";
import Image from "next/image";

export default function Wishlist() {
  const { wishlist, toggleWishlist } = useWishlist();
  const router = useRouter();

  return (
    <div className="bg-[#0f1115] min-h-screen">
      {/* ===== BANNER ===== */}
      <div
        className="relative w-full 
min-h-[220px] 
sm:min-h-[260px] 
md:min-h-[320px] 
lg:min-h-[360px]"
      >
        <Image
          src={wishlistBanner}
          alt="Wishlist page banner for fitness products and gym equipment shopping in India"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />

        <div className="absolute inset-0 bg-black/20" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-widest">
            WISHLIST
          </h1>
          <p className="mt-3 text-sm tracking-widest uppercase">
            Home <span className="mx-2 opacity-70">›</span> Wishlist
          </p>
        </div>
      </div>

      {/* ===== CONTENT ===== */}
      <div className="max-w-[1200px] mx-auto px-6 py-20">
        {wishlist.length === 0 ? (
          /* EMPTY STATE */
          <div className="text-center py-20">
            <p className="text-xl text-white mb-6">
              No products here on the Wishlist.
            </p>
            <button
              onClick={() => router.push("/shop")}
              className="inline-block border border-white text-white px-8 py-3 text-sm tracking-widest hover:bg-black hover:text-white transition cursor-pointer"
            >
              CONTINUE SHOPPING
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            {wishlist.map((item) => (
              <div
                key={item.id}
                className="
  group
  grid
  grid-cols-1
  sm:grid-cols-[40px_110px_1fr]
  lg:grid-cols-[40px_120px_1fr_220px]
  items-center
  gap-4 sm:gap-6
  p-5 sm:p-6
  rounded-xl
  bg-white/5
  border border-white/10
  backdrop-blur-md
  shadow-[0_0_25px_rgba(0,0,0,0.4)]
  hover:shadow-[0_20px_60px_rgba(0,0,0,0.6)]
  hover:shadow-[#d7ff0020]
  hover:-translate-y-2
  transition-all duration-300 ease-out
"
              >
                {/* REMOVE */}
                <button
                  onClick={() => toggleWishlist(item)}
                  className="
  w-8 h-8
  flex items-center justify-center
  rounded-full
  border border-white/20
  text-gray-300
  hover:text-[#d7ff00]
  hover:border-[#d7ff00]
  transition
"
                >
                  <X size={16} />
                </button>

                {/* IMAGE */}
                <div
                  className="w-full sm:w-[90px] h-[180px] sm:h-[120px] 
flex items-center justify-center 
bg-black/50 backdrop-blurrounded-md overflow-hidden"
                >
                  <Image
                    src={item.img}
                    alt={`${item.title} - buy fitness product online in India at best price`}
                    width={120}
                    height={120}
                    loading="lazy"
                    className="
    max-w-full max-h-full
    object-contain
    transition-transform duration-300
    group-hover:scale-110
  "
                  />
                </div>

                {/* INFO */}
                <div>
                  <h3 className="text-base sm:text-lg text-white font-medium mb-1">
                    {item.title}
                  </h3>

                  <p className="text-gray-300 text-sm">{item.price}</p>
                </div>

                {/* ACTION */}
                <div className="mt-2 lg:mt-0 text-left lg:text-right">
                  <button
                    onClick={() => router.push(`/product/${item.id}`)}
                    className="
            w-full sm:w-auto
            bg-black text-white
            px-6 sm:px-8 py-3
            font-medium text-xs tracking-widest
            hover:bg-[#d7ff00] hover:text-black
            transition cursor-pointer
            shadow-lg shadow-neutral-800
          "
                  >
                    SELECT OPTIONS
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
