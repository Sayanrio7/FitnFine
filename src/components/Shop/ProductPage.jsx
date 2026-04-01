"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  Heart,
  ShoppingBag,
  ChevronLeft,
  Minus,
  Plus,
  Zap,
} from "lucide-react";
import { useCart } from "../../context/CartContext";
import { useWishlist } from "../../context/WishlistContext";
import useSingleProduct from "../../hooks/useSingleProduct";
import useProducts from "../../hooks/useProducts";
import requireLogin from "../../utils/requireLogin";
import toast from "react-hot-toast";
import axios from "axios";
import Image from "next/image";

export default function ProductPage({ id }) {
  const router = useRouter();

  const { product, loading, error } = useSingleProduct(id);
  const { products: allProducts } = useProducts();
  const { setCartQty, buyNow, cart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  const cartItem = cart.find((i) => i.id === id);
  const existingItem = cart.find((item) => item.id === id);

  const [qty, setQty] = useState(1);
  const [activeImg, setActiveImg] = useState("/images/product1.png");
  const [isZoomed, setIsZoomed] = useState(false);

  const [rating, setRating] = useState(0);
  const [reviewText, setReviewText] = useState("");
  const [author, setAuthor] = useState("");
  const [showAllReviews, setShowAllReviews] = useState(false);

  const [reviews, setReviews] = useState([]);
  const [hover, setHover] = useState(0);
  const [avgRating, setAvgRating] = useState(0);

  useEffect(() => {
    if (existingItem) {
      setQty(existingItem.qty);
    } else {
      setQty(1);
    }
  }, [existingItem]);

  useEffect(() => {
    if (product) {
      setActiveImg(product.img);
    }
  }, [product]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [id]);

  const submitReview = async () => {
    const user = JSON.parse(localStorage.getItem("user") || "null");

    if (!user) {
      toast.error("Please login first");
      return;
    }
    if (!author.trim()) {
      toast.error("Please enter your name");
      return;
    }

    if (rating === 0) {
      toast.error("Please select a rating");
      return;
    }

    const alreadyReviewed = reviews.find(
      (r) => r.name?.trim().toLowerCase() === author.trim().toLowerCase(),
    );

    if (alreadyReviewed) {
      toast.error("You already reviewed this product");
      return;
    }

    try {
      const payload = {
        product: product._id, // ✅ FIXED
        userId: user?._id, // ✅ FIXED
        name: author.trim(),
        rating: rating, // ✅ FIXED
        review: reviewText.trim(),
      };

      await axios.post(
        "https://fitnfinenode.apdux.online/api/review/insert",
        payload,
      );

      toast.success("Review submitted successfully");

      setReviewText("");
      setAuthor("");
      setRating(5);

      const res = await axios.get(
        `https://fitnfinenode.apdux.online/api/review/product/${id}`,
      );

      const newReviews = res.data.all_data || [];

      setReviews(newReviews);

      if (newReviews.length > 0) {
        const avg =
          newReviews.reduce((sum, r) => sum + Number(r.rating), 0) /
          newReviews.length;

        setAvgRating(avg.toFixed(1));
      }
    } catch (err) {
      console.log(err);
      toast.error("Failed to submit review");
    }
  };

  useEffect(() => {
    if (!id) return;

    const fetchReviews = async () => {
      try {
        const res = await axios.get(
          `https://fitnfinenode.apdux.online/api/review/product/${id}`,
        );

        const data = res.data.all_data || [];

        setReviews(data);

        if (data.length > 0) {
          const avg =
            data.reduce((sum, r) => sum + Number(r.rating), 0) / data.length;

          setAvgRating(avg.toFixed(1));
        }
      } catch (err) {
        console.log(err);
      }
    };

    fetchReviews();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0f1115]">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-[#d7ff00] border-t-transparent rounded-full animate-spin"></div>
          <p className="text-white tracking-widest text-sm">
            Loading Product...
          </p>
        </div>
      </div>
    );
  }

  // 🔥 ERROR STATE
  if (error || !product) {
    return (
      <div className="min-h-screen flex items-center justify-center text-white">
        Product not found
      </div>
    );
  }

  const related =
    product && allProducts?.length
      ? allProducts
          .filter(
            (p) =>
              p.cat?.toLowerCase() === product.cat?.toLowerCase() &&
              p.id !== product.id,
          )
          .sort(() => 0.5 - Math.random())
          .slice(0, 4)
      : [];

  const thumbnails = [
    product.img,
    ...(Array.isArray(product.images) ? product.images : []),
  ].filter(Boolean);

  return (
    <div className="bg-[#0f1115] min-h-screen py-14">
      <div className="max-w-[1400px] mx-auto px-3 sm:px-4 md:px-6">
        {/* BACK */}
        <button
          onClick={() => router.push("/shop")}
          className="flex items-center gap-2 text-gray-400 hover:text-white mb-8 cursor-pointer"
        >
          <ChevronLeft /> Back
        </button>

        {/* PRODUCT GRID */}
        <div className="grid lg:grid-cols-2 gap-16">
          {/* IMAGE SECTION */}
          <div className="flex flex-col lg:flex-row gap-4">
            {/* THUMBNAILS */}
            <div
              className="
    order-2 lg:order-1
    flex lg:flex-col
    gap-3
    w-full lg:w-[110px]

    overflow-x-auto lg:overflow-visible
    scrollbar-hide

    snap-x snap-mandatory
  "
            >
              {thumbnails.map((img, i) => (
                <div
                  key={i}
                  className="snap-start shrink-0"
                  onClick={() => setActiveImg(img)}
                >
                  <Image
                    src={img}
                    alt={`${product.title} thumbnail ${i + 1}`}
                    width={100}
                    height={100}
                    className={`
          w-[60px] h-[60px]
          sm:w-[70px] sm:h-[70px]
          md:w-[80px] md:h-[80px]
          lg:w-[100px] lg:h-[100px]

          object-contain
          p-1 rounded-lg border cursor-pointer transition

          ${
            activeImg === img
              ? "border-[#d7ff00]"
              : "border-white/10 hover:border-white/40"
          }
        `}
                  />
                </div>
              ))}
            </div>

            {/* MAIN IMAGE */}
            <div
              className="
      order-1 lg:order-2
      flex-1
      bg-[#15171c]
      p-3 sm:p-5 lg:p-10
      rounded-xl
      border border-white/10 overflow-hidden
      cursor-zoom-in
    "
              onClick={() => setIsZoomed((z) => !z)}
            >
              <img
                src={activeImg}
                alt={product.title}
                className={`
      w-full
      max-h-[420px] lg:max-h-[500px]
      object-contain
      mx-auto
      transition-transform duration-300 ease-out
      ${isZoomed ? "scale-150 cursor-zoom-out" : "scale-100"}
      lg:hover:scale-125
    `}
              />
            </div>
          </div>

          {/* INFO */}
          <div>
            <p className="text-gray-400">{product.cat}</p>

            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mt-2 leading-tight">
              {product.title}
            </h1>

            <p className="text-[#d7ff00] text-3xl font-bold mt-6">
              ₹ {product.unitPrice}
            </p>

            <div
              className="text-gray-400 mt-6 leading-relaxed [&_ul]:list-disc [&_ul]:ml-6 [&_ol]:list-decimal [&_ol]:ml-6"
              dangerouslySetInnerHTML={{
                __html:
                  product.description ||
                  "No description available for this product.",
              }}
            />

            {/* NUTRITION */}
            {/* <div className="grid grid-cols-2 gap-4 mt-8 text-sm">
              <Nutrition label="Protein" value="24g" />
              <Nutrition label="Energy" value="120 kcal" />
              <Nutrition label="Carbs" value="3g" />
              <Nutrition label="Fat" value="1.5g" />
            </div> */}

            {/* QUANTITY */}
            <div className="flex items-center gap-6 mt-6">
              <span className="text-gray-300 font-medium">Quantity</span>

              <div className="flex items-center border border-white/20 rounded-lg">
                <button
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="px-4 py-2 text-white hover:bg-white/10 cursor-pointer"
                >
                  <Minus size={16} />
                </button>

                <span className="px-6 text-white font-semibold">{qty}</span>

                <button
                  onClick={() => setQty((q) => q + 1)}
                  className="px-4 py-2 text-white hover:bg-white/10 cursor-pointer"
                >
                  <Plus size={16} />
                </button>
              </div>
            </div>

            {/* ACTIONS */}
            <div className="flex gap-3 mt-10">
              {/* ADD TO CART */}
              <button
                onClick={() =>
                  requireLogin(() => {
                    setCartQty(
                      {
                        id: product.id,
                        title: product.title,
                        unitPrice: product.unitPrice,
                        displayPrice: product.price,
                        img: product.img,
                      },
                      qty,
                    );
                  })
                }
                className="
      flex-1
      flex items-center justify-center gap-2
      py-4 text-[17px]
      font-semibold
      bg-[#d7ff00] text-black
      hover:scale-[1.03]
      transition cursor-pointer
    "
              >
                Add to Cart
              </button>

              {/* BUY NOW */}
              <button
                onClick={() =>
                  requireLogin(() => {
                    buyNow(product, qty);
                    router.push("/checkout");
                  })
                }
                className="
      flex-1
      flex items-center justify-center gap-2
      py-4
      font-semibold
      border border-[#d7ff00]
      text-[#d7ff00]
      hover:bg-[#d7ff00] hover:text-black
      hover:scale-[1.03]
      transition cursor-pointer
    "
              >
                <ShoppingBag size={18} />
                BUY NOW
              </button>

              {/* WISHLIST */}
              <button
                onClick={() =>
                  requireLogin(() => {
                    toggleWishlist(product);
                  })
                }
                className="shrink-0 border border-white/20 p-4 rounded-lg hover:bg-white/5 cursor-pointer"
              >
                <Heart
                  fill={isInWishlist(product.id) ? "#d7ff00" : "none"}
                  className={
                    isInWishlist(product.id) ? "text-[#d7ff00]" : "text-white"
                  }
                />
              </button>
            </div>

            {cartItem && (
              <p className="mt-4 text-sm text-green-400">
                ✔ {cartItem.qty} item(s) already in cart
              </p>
            )}
          </div>
        </div>

        {/* REVIEW SECTION */}

        <div className="mt-24">
          <h2 className="text-3xl font-bold text-white mb-8">
            Customer Reviews
          </h2>

          {/* AVERAGE RATING */}

          {reviews.length > 0 && (
            <div className="mb-8 text-white">
              <span className="text-4xl font-bold text-[#d7ff00]">
                {avgRating}
              </span>
              <span className="ml-2 text-gray-400">
                / 5 Rating ({reviews.length} Reviews)
              </span>
            </div>
          )}

          {/* REVIEW FORM */}

          <div className="bg-[#15171c] border border-white/10 p-6 rounded-xl mb-10">
            <div className="grid gap-4">
              <input
                type="text"
                placeholder="Your Name"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                className="bg-black border border-white/20 p-3 rounded text-white"
              />

              {/* STAR RATING */}

              <div className="flex gap-2 text-2xl">
                {[...Array(5)].map((star, index) => {
                  const ratingValue = index + 1;

                  return (
                    <span
                      key={index}
                      className={`cursor-pointer ${
                        ratingValue <= (hover || rating || 0)
                          ? "text-yellow-400"
                          : "text-gray-500"
                      }`}
                      onMouseEnter={() => setHover(ratingValue)}
                      onMouseLeave={() => setHover(0)}
                      onClick={() => setRating(ratingValue)}
                    >
                      ★
                    </span>
                  );
                })}
              </div>

              <textarea
                placeholder="Write your review..."
                value={reviewText}
                onChange={(e) => setReviewText(e.target.value)}
                className="bg-black border border-white/20 p-3 rounded text-white h-28"
              />

              <button
                onClick={submitReview}
                className="bg-[#d7ff00] text-black font-semibold py-3 rounded hover:scale-[1.01] transition cursor-pointer"
              >
                Submit Review
              </button>
            </div>
          </div>

          {/* REVIEWS LIST */}

          <div className="space-y-6 max-h-[420px] overflow-y-auto pr-2">
            {reviews.length === 0 && (
              <p className="text-gray-400">No reviews yet.</p>
            )}

            {(showAllReviews ? reviews : reviews.slice(0, 3)).map((r, i) => (
              <div
                key={i}
                className="bg-[#15171c] border border-white/10 p-5 rounded-xl"
              >
                <div className="flex items-center justify-between">
                  <p className="text-white font-semibold text-sm">
                    {r.name || "Anonymous"}
                  </p>

                  <div className="text-yellow-400 text-sm">
                    {"★".repeat(Number(r.rating))}
                    {"☆".repeat(5 - Number(r.rating))}
                  </div>
                </div>

                <p className="text-gray-300 text-sm leading-relaxed mt-2">
                  {r.review || "No review text"}
                </p>
                <p className="text-gray-500 text-xs">
                  {new Date(r.createdAt).toLocaleDateString()}
                </p>
              </div>
            ))}
          </div>
          {reviews.length > 3 && !showAllReviews && (
            <button
              onClick={() => setShowAllReviews(true)}
              className="text-[#d7ff00] text-sm hover:underline cursor-pointer mb-4"
            >
              View all reviews
            </button>
          )}
        </div>

        {/* RELATED PRODUCTS */}
        {related.length > 0 && (
          <div className="mt-20">
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-10">
              Related Products
            </h2>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {related.map((p) => (
                <div
                  key={p.id}
                  onClick={() => router.push(`/product/${p._id}`)}
                  className="
            bg-[#15171c]
            p-6
            rounded-xl
            border border-white/10
            cursor-pointer
            transition
            hover:border-[#d7ff00]
            hover:scale-[1.05]
          "
                >
                  <div className="h-40 flex items-center justify-center mb-4">
                    <Image
                      src={p.img}
                      alt={`${p.title} - fitness product online India best price`}
                      width={200}
                      height={200}
                      loading="lazy"
                      className="max-h-full object-contain"
                    />
                  </div>

                  <p className="text-gray-400 text-sm">{p.cat}</p>

                  <p className="text-white mt-1 font-medium line-clamp-2">
                    {p.title}
                  </p>

                  <p className="text-[#d7ff00] font-bold mt-2">
                    ₹ {p.unitPrice}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* SMALL COMPONENT */
function Nutrition({ label, value }) {
  return (
    <div className="flex items-center gap-2 bg-[#15171c] border border-white/10 p-3 rounded-lg text-gray-300">
      <Zap size={14} className="text-[#d7ff00]" />
      <span>{label}:</span>
      <span className="font-semibold text-white">{value}</span>
    </div>
  );
}
