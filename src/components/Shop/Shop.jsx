"use client";

import { useState, useMemo, useEffect } from "react";
import { SlidersHorizontal } from "lucide-react";
import ShopHero from "./ShopHero";
import FilterSidebar from "./FilterSidebar";
import ProductCard from "./ProductCard";
import { useSearchParams } from "next/navigation";
import { useCart } from "../../context/CartContext";
import useProducts from "../../hooks/useProducts"; // ✅ import hook

export default function Shop() {
  const { products: allProducts, loading, error } = useProducts(); // ✅ use hook

  const [activeType, setActiveType] = useState("Supplements");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sort, setSort] = useState("default");
  const [priceRange, setPriceRange] = useState({ min: 0, max: 5000 });
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const searchParams = useSearchParams();
  const typeParam = searchParams.get("type");

  const { isCartOpen } = useCart();

  const [ratings, setRatings] = useState({});

  useEffect(() => {
    if (!typeParam) return;

    const decoded = decodeURIComponent(typeParam);

    const formatted = decoded.charAt(0).toUpperCase() + decoded.slice(1);

    setActiveType(formatted);
    setSelectedCategory("All");
  }, [typeParam]);

  useEffect(() => {
    const fetchRatings = async () => {
      const ratingMap = {};

      await Promise.all(
        allProducts.map(async (p) => {
          try {
            const res = await fetch(
              `https://fitnfinenode.apdux.online/api/review/product/${p._id}`,
            );

            const data = await res.json();
            const reviews = data.all_data || [];

            if (reviews.length > 0) {
              const avg =
                reviews.reduce((sum, r) => sum + Number(r.rating), 0) /
                reviews.length;

              ratingMap[p._id] = {
                avg,
                count: reviews.length,
              };
            } else {
              ratingMap[p._id] = { avg: 0, count: 0 };
            }
          } catch {
            ratingMap[p._id] = { avg: 0, count: 0 };
          }
        }),
      );

      setRatings(ratingMap);
    };

    if (allProducts.length) fetchRatings();
  }, [allProducts]);

  // ✅ FILTER BY TYPE
  const typeProducts = useMemo(() => {
    return allProducts.filter((p) => p.type === activeType);
  }, [allProducts, activeType]);

  // ✅ DYNAMIC CATEGORIES
  const dynamicCategories = useMemo(() => {
    const cats = [...new Set(typeProducts.map((p) => p.cat))];
    return ["All", ...cats];
  }, [typeProducts]);

  let filteredProducts = [...typeProducts];

  // CATEGORY FILTER
  if (selectedCategory !== "All") {
    filteredProducts = filteredProducts.filter(
      (p) => p.cat === selectedCategory,
    );
  }

  // PRICE FILTER
  filteredProducts = filteredProducts.filter(
    (p) =>
      Number(p.unitPrice) >= priceRange.min &&
      Number(p.unitPrice) <= priceRange.max,
  );

  // SORT
  if (sort === "low")
    filteredProducts.sort((a, b) => a.unitPrice - b.unitPrice);

  if (sort === "high")
    filteredProducts.sort((a, b) => b.unitPrice - a.unitPrice);

  return (
    <div className="bg-[#0f1115] min-h-screen relative">
      {/* MOBILE FILTER BUTTON */}
      {!isCartOpen && (
        <button
          onClick={() => setMobileFilterOpen(true)}
          className="lg:hidden fixed bottom-20 right-4 z-[9999] bg-[#d7ff00] text-black px-5 py-3 rounded-full flex items-center gap-2 shadow-2xl"
        >
          <SlidersHorizontal size={18} />
          Filter
        </button>
      )}

      <ShopHero
        activeType={activeType}
        setActiveType={(type) => {
          setActiveType(type);
          setSelectedCategory("All");
        }}
        products={allProducts}
      />

      <section className="max-w-[1700px] mx-auto px-6 mt-10 mb-6">
        <div className="bg-white/5 border border-white/10 rounded-xl px-6 py-6 backdrop-blur-md">
          <h1 className="text-xl sm:text-2xl font-semibold text-white mb-2">
            Buy Fitness Products & Gym Equipment Online in India
          </h1>

          <p className="text-gray-400 text-sm leading-relaxed max-w-[700px]">
            Shop supplements, yoga mats, punching bags, shaker bottles, and gym
            equipment at the best prices. Upgrade your home workout with
            FitNFine.
          </p>
        </div>
      </section>

      <div className="max-w-[1700px] mx-auto px-6">
        {/* LOADING STATE */}
        {loading && (
          <div className="text-center text-gray-400 py-20">
            Loading products...
          </div>
        )}

        {/* ERROR STATE */}
        {error && <div className="text-center text-red-500 py-20">{error}</div>}

        {!loading && !error && (
          <>
            {/* SORT BAR */}
            <div className="sticky top-2 z-20 mb-10 backdrop-blur-xl bg-white/5 border border-white/10 p-5 flex justify-between items-center rounded-xl">
              <p className="text-gray-300">
                Showing{" "}
                <span className="text-[#d7ff00] font-semibold">
                  {filteredProducts.length}
                </span>{" "}
                products
              </p>

              <select
                onChange={(e) => setSort(e.target.value)}
                className="bg-[#15171c] border border-white/10 px-4 py-2 rounded-lg text-gray-200 cursor-pointer"
              >
                <option value="default">Default</option>
                <option value="low">Price ↑ (Low to High)</option>
                <option value="high">Price ↓ (High to Low)</option>
              </select>
            </div>

            {mobileFilterOpen && (
              <>
                <div
                  onClick={() => setMobileFilterOpen(false)}
                  className="fixed inset-0 bg-black/60 z-[9998]"
                />

                <div className="fixed bottom-0 left-0 right-0 h-[85vh] bg-[#0f1115] z-[9999] rounded-t-2xl animate-slideUp overflow-y-auto">
                  <div className="flex justify-between items-center p-5 border-b border-white/10">
                    <h3 className="text-[#d7ff00] font-semibold">Filters</h3>
                    <button
                      onClick={() => setMobileFilterOpen(false)}
                      className="text-sm underline text-gray-300"
                    >
                      Close
                    </button>
                  </div>

                  <div className="p-6">
                    <FilterSidebar
                      products={typeProducts}
                      selectedCategory={selectedCategory}
                      setSelectedCategory={setSelectedCategory}
                      priceRange={priceRange}
                      setPriceRange={setPriceRange}
                    />
                  </div>

                  <div className="sticky bottom-0 p-4 bg-[#0f1115] border-t border-white/10">
                    <button
                      onClick={() => setMobileFilterOpen(false)}
                      className="w-full bg-[#d7ff00] text-black py-3 font-medium rounded-lg"
                    >
                      APPLY FILTERS
                    </button>
                  </div>
                </div>
              </>
            )}

            {/* GRID */}
            <div className="grid lg:grid-cols-[300px_1fr] gap-12">
              {/* DESKTOP FILTER */}
              <div className="hidden lg:block sticky top-32 h-fit pb-24 self-start">
                <FilterSidebar
                  products={typeProducts}
                  selectedCategory={selectedCategory}
                  setSelectedCategory={setSelectedCategory}
                  priceRange={priceRange}
                  setPriceRange={setPriceRange}
                  dynamicCategories={dynamicCategories}
                />
              </div>

              {/* PRODUCTS */}
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10 pb-24">
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product._id}
                    product={{
                      ...product,
                      avgRating: ratings[product._id]?.avg || 0,
                      reviewCount: ratings[product._id]?.count || 0,
                    }}
                  />
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
