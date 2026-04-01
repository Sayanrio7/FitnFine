"use client";

import { useEffect, useState } from "react";
import { Star, Heart, Search, ShoppingCart } from "lucide-react";
import { useWishlist } from "../../context/WishlistContext";
import { useCart } from "../../context/CartContext";
import useProducts from "../../hooks/useProducts";
import QuickViewModal from "../../components/Shop/QuickViewModal";
import requireLogin from "../../utils/requireLogin";
import { useMemo } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";

export default function DealOfTheDays() {
  const [time, setTime] = useState({ d: 476, h: 16, m: 12, s: 37 });
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [startX, setStartX] = useState(0);
  const [currentTranslate, setCurrentTranslate] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const { toggleWishlist, isInWishlist } = useWishlist();
  const [poppingHeart, setPoppingHeart] = useState(null);
  const { addToCartOnce, cart } = useCart();
  const [addedId, setAddedId] = useState(null);
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [ratings, setRatings] = useState({});
  const [slideWidth, setSlideWidth] = useState(381);
  const router = useRouter();

  const { products: allProducts, loading } = useProducts();

  const products = allProducts || [];

  const productLength = products.length || 1;

  const [user, setUser] = useState(null);

  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  useEffect(() => {
    if (productLength > 0) {
      setCurrentIndex(productLength);
    }
  }, [productLength]);

  useEffect(() => {
    const updateWidth = () => {
      if (window.innerWidth < 640) setSlideWidth(window.innerWidth - 16);
      else if (window.innerWidth < 768) setSlideWidth(340);
      else if (window.innerWidth < 1024) setSlideWidth(380);
      else setSlideWidth(381);
    };

    updateWidth();
    window.addEventListener("resize", updateWidth);

    return () => window.removeEventListener("resize", updateWidth);
  }, []);

  const [slidesPerView, setSlidesPerView] = useState(3);

  useEffect(() => {
    const updateSlides = () => {
      if (window.innerWidth < 640) setSlidesPerView(1);
      else if (window.innerWidth < 1024) setSlidesPerView(2);
      else setSlidesPerView(3);
    };

    updateSlides();
    window.addEventListener("resize", updateSlides);

    return () => window.removeEventListener("resize", updateSlides);
  }, []);

  // const totalSets = originalProducts.length; // 4 unique products

  useEffect(() => {
    const t = setInterval(() => {
      setTime((prev) => ({ ...prev, s: prev.s > 0 ? prev.s - 1 : 59 }));
    }, 1000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    if (isPaused || productLength === 0) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => prev + 1);
    }, 3000);

    return () => clearInterval(interval);
  }, [isPaused, productLength]);

  const goToPrev = () => {
    setCurrentIndex((prev) => prev - 1);
  };

  const goToNext = () => {
    setCurrentIndex((prev) => prev + 1);
  };

  const handleTouchStart = (e) => {
    setIsPaused(true);
    setIsDragging(true);
    setStartX(e.touches[0].clientX);
  };

  const handleTouchMove = (e) => {
    if (!isDragging) return;
    const delta = startX - e.touches[0].clientX;
    setCurrentTranslate(delta);
  };

  const handleTouchEnd = () => {
    if (!isDragging) return;

    if (currentTranslate > 80) {
      goToNext();
    } else if (currentTranslate < -80) {
      goToPrev();
    }

    setCurrentTranslate(0);
    setIsDragging(false);
    setIsPaused(false);
  };

  const isInCart = (id) => cart.some((item) => item.id === id);
  const safeIndex = currentIndex % products.length;

  const extendedProducts = useMemo(() => {
    return [...products, ...products, ...products];
  }, [products]);

  // start from middle set
  useEffect(() => {
    setCurrentIndex(products.length);
  }, [products.length]);

  useEffect(() => {
    if (productLength === 0) return;

    if (currentIndex >= productLength * 2) {
      setTimeout(() => {
        setCurrentIndex(productLength);
      }, 700);
    }

    if (currentIndex <= 0) {
      setTimeout(() => {
        setCurrentIndex(productLength);
      }, 700);
    }
  }, [currentIndex, productLength]);

  useEffect(() => {
    if (!products.length) return;

    const fetchRatings = async () => {
      const ratingMap = {};

      await Promise.all(
        products.map(async (p) => {
          try {
            const res = await fetch(
              `https://fitnfinenode.apdux.online/api/review/product/${p.id}`,
            );

            const data = await res.json();
            const reviews = data.all_data || [];

            if (reviews.length > 0) {
              const avg =
                reviews.reduce((sum, r) => sum + Number(r.rating), 0) /
                reviews.length;

              ratingMap[p.id] = {
                avg: Number(avg.toFixed(1)),
                count: reviews.length,
              };
            } else {
              ratingMap[p.id] = {
                avg: 0,
                count: 0,
              };
            }
          } catch {
            ratingMap[p.id] = {
              avg: 0,
              count: 0,
            };
          }
        }),
      );

      setRatings(ratingMap);
    };

    fetchRatings();
  }, [products]);

  if (loading || productLength === 0) return null;

  return (
    <section className="max-w-[1850px] bg-[#0f1115] mx-auto px-4 sm:px-6 lg:px-10 py-6">
      <div className="flex flex-col lg:flex-row gap-8">
        {/* LEFT PANEL */}
        <div
          className="
  bg-[#d7ff00]
  w-full lg:w-[450px]
  min-h-[420px] lg:min-h-[600px]
  p-8 lg:p-12
  flex flex-col justify-center items-center text-center
"
        >
          <div className="flex flex-col items-center">
            <h2 className="text-[40px] font-extrabold mb-14">
              DEAL OF THE <br /> DAYS.
            </h2>

            <p className="text-lg mb-8">Hurry up! Offer ends in:</p>

            <div className="flex gap-3 mb-10">
              {[time.d, time.h, time.m, time.s].map((v, i) => (
                <div
                  key={i}
                  className="w-14 sm:w-18 h-14 sm:h-18 bg-black text-white flex items-center justify-center rounded-full text-md font-semibold"
                >
                  {v}
                </div>
              ))}
            </div>

            <button
              onClick={() => {
                router.push("/shop");
              }}
              className="bg-black text-white px-8 sm:px-10 py-4 sm:py-6 text-[16px] tracking-widest flex items-center gap-2 hover:bg-neutral-950 transition cursor-pointer group"
            >
              SHOP NOW
              <span className="inline-flex items-center group-hover:translate-x-1 transition-transform duration-300 ease-in-out">
                →
              </span>
            </button>
          </div>
        </div>

        {/* RIGHT SLIDER */}
        <div className="relative flex-1 overflow-hidden">
          <div
            className={`flex gap-4 ${
              isDragging
                ? "transition-none"
                : "transition-transform duration-700 ease-in-out"
            }`}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
            style={{
              transform: `translateX(-${currentIndex * slideWidth + currentTranslate}px)`,
            }}
          >
            {extendedProducts.map((p, i) => (
              <div
                key={`${p.id}-${i}`}
                onClick={() => router.push(`/product/${p._id}`)}
                className="
  relative
   w-[100%] sm:w-[48%] md:w-[340px] lg:w-[365px]
  bg-white p-6 lg:p-8
  shrink-0
  group overflow-hidden cursor-pointer
"
              >
                {/* HOT BADGE */}
                <span className="absolute top-0 left-0 bg-red-600 text-white text-[14px] px-4 py-2">
                  HOT
                </span>

                {/* HOVER ACTION BAR */}
                <div
                  className="
    absolute top-0 right-0
    h-40 w-10 bg-black
    flex flex-col items-center pt-6 gap-6
    z-10
    transition-transform duration-300 ease-out

    /* Desktop hover behavior */
    lg:translate-x-full lg:group-hover:translate-x-0

    /* Mobile: always visible */
    translate-x-0
  "
                >
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setQuickViewProduct(p);
                    }}
                    className="text-white hover:text-[#d7ff00] transition cursor-pointer"
                  >
                    <Search size={20} />
                  </button>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();

                      if (!requireLogin()) return;

                      toggleWishlist({
                        id: p.id,
                        title: p.title,
                        price: p.price,
                        img: p.img,
                      });

                      if (!isInWishlist(p.id)) {
                        setPoppingHeart(p.id);
                        setTimeout(() => setPoppingHeart(null), 350);
                      }
                    }}
                    className={`
    transition
    ${
      isInWishlist(p.id)
        ? "text-[#d7ff00] cursor-pointer"
        : "text-white hover:text-[#d7ff00] cursor-pointer"
    }
    ${poppingHeart === p.id ? "animate-heart-pop" : ""}
  `}
                  >
                    <Heart
                      size={20}
                      fill={isInWishlist(p.id) ? "#d7ff00" : "none"}
                    />
                  </button>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();

                      if (!requireLogin()) return;

                      addToCartOnce({
                        id: p.id,
                        title: p.title,
                        displayPrice: p.price,
                        unitPrice: p.unitPrice,
                        img: p.img,
                      });

                      setAddedId(p.id);

                      setTimeout(() => setAddedId(null), 600);
                    }}
                    className={`
  transition cursor-pointer
  ${
    addedId === p.id
      ? "text-[#d7ff00] scale-125"
      : isInCart(p.id)
        ? "text-[#d7ff00]"
        : "text-white hover:text-[#d7ff00]"
  }
`}
                  >
                    <ShoppingCart size={20} />
                  </button>
                </div>

                {/* IMAGE */}
                <div className="h-[300px] flex items-center justify-center mb-6">
                  <Image
                    src={p.img}
                    alt={`${p.title} - fitness product online India best price`}
                    width={300}
                    height={300}
                    sizes="(max-width: 768px) 100vw, 300px"
                    loading="lazy"
                    className="max-h-full object-contain"
                  />
                </div>

                {/* TEXT */}
                <p className="text-[20px] text-neutral-500 mb-1">{p.cat}</p>

                <h3 className="text-[18px] font-medium mb-2">{p.title}</h3>

                {/* RATING */}
                {/* RATING */}
                <div className="flex items-center gap-2 mb-3">
                  {/* STARS */}
                  <div className="flex gap-1">
                    {Array.from({ length: 5 }).map((_, i) => {
                      const rating = ratings[p.id]?.avg || 0;

                      const full = rating >= i + 1;
                      const half = rating >= i + 0.5 && rating < i + 1;

                      return (
                        <div key={i} className="relative w-[13px] h-[13px]">
                          {/* empty star */}
                          <Star
                            size={15}
                            className="text-neutral-300 absolute"
                          />

                          {/* full star */}
                          {full && (
                            <Star
                              size={15}
                              className="fill-yellow-400 text-yellow-400 absolute"
                            />
                          )}

                          {/* half star */}
                          {half && (
                            <Star
                              size={13}
                              className="fill-yellow-400 text-yellow-400 absolute"
                              style={{ clipPath: "inset(0 50% 0 0)" }}
                            />
                          )}
                        </div>
                      );
                    })}
                  </div>

                  <span className="text-[15px] text-neutral-700 font-medium">
                    {(ratings[p.id]?.avg || 0).toFixed(1)}
                  </span>

                  {/* REVIEW COUNT */}
                  <span className="text-[15px] text-neutral-500">
                    ({ratings[p.id]?.count || 0})
                  </span>
                </div>

                {/* PRICE */}
                <p className="text-[18px] font-medium">{p.price}</p>
              </div>
            ))}
          </div>

          {/* ARROWS */}
          <button
            onClick={goToPrev}
            className="absolute left-[8px] top-1/2 -translate-y-1/2 bg-white/50 hover:bg-white/40 shadow-lg border border-gray-200 p-3 rounded-full text-4xl text-black hover:text-black transition-all duration-200 cursor-pointer"
          >
            ‹
          </button>
          <button
            onClick={goToNext}
            className="absolute right-[12px] top-1/2 -translate-y-1/2 bg-white/50 hover:bg-white/40 shadow-lg border border-gray-200 p-3 md:p-2 rounded-full text-4xl text-black hover:text-black transition-all duration-200 cursor-pointer"
          >
            ›
          </button>
        </div>
      </div>
      {quickViewProduct && (
        <QuickViewModal
          product={quickViewProduct}
          onClose={() => setQuickViewProduct(null)}
        />
      )}
    </section>
  );
}
