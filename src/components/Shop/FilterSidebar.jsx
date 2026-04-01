"use client";

import { useMemo, useEffect } from "react";

export default function FilterSidebar({
  products = [],
  selectedCategory,
  setSelectedCategory,
  priceRange = { min: 0, max: 0 },
  setPriceRange,
}) {
  const categories = ["All", ...new Set(products.map((p) => p.cat))];

  const MIN = 0;

  const MAX = useMemo(() => {
    return products.length
      ? Math.max(...products.map((p) => Number(p.unitPrice || 0)))
      : 5000;
  }, [products]);

  useEffect(() => {
    setPriceRange({
      min: MIN,
      max: MAX,
    });
  }, [MAX]);

  const handleMin = (e) => {
    const value = Math.min(
      Number(e.target.value),
      (priceRange?.max ?? MAX) - 10,
    );

    setPriceRange((prev) => ({
      ...prev,
      min: value,
    }));
  };

  const handleMax = (e) => {
    const value = Math.max(
      Number(e.target.value),
      (priceRange?.min ?? MIN) + 10,
    );

    setPriceRange((prev) => ({
      ...prev,
      max: value,
    }));
  };

  return (
    <div className="bg-[#15171c] p-7 rounded-2xl border border-white/10">
      <h2 className="text-lg font-semibold text-[#d7ff00] mb-6">Filters</h2>

      {/* CATEGORY */}
      <div className="mb-6">
        <p className="font-medium mb-4 text-amber-100">Category</p>

        <div className="space-y-1">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`
                block w-full text-left
                px-4 py-3
                rounded-lg
                transition font-medium cursor-pointer
                ${
                  selectedCategory === cat
                    ? "bg-[#d7ff00] text-black"
                    : "hover:bg-white/5 text-gray-300"
                }
              `}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* PRICE RANGE */}
      <div>
        <p className="font-medium mb-4 text-amber-100">Price Range</p>

        <div className="flex justify-between text-sm text-gray-400 mb-4">
          <span>₹ {priceRange.min}</span>
          <span>₹ {priceRange.max}</span>
        </div>

        <div className="relative h-6">
          {/* TRACK */}
          <div className="absolute top-2 h-[3px] w-full bg-white/10 rounded" />

          {/* ACTIVE TRACK */}
          <div
            className="absolute top-2 h-[3px] bg-[#d7ff00] rounded"
            style={{
              left: `${(priceRange.min / MAX) * 100}%`,
              width: `${((priceRange.max - priceRange.min) / MAX) * 100}%`,
            }}
          />

          {/* MIN */}
          <input
            type="range"
            min={MIN}
            max={MAX}
            value={priceRange.min}
            onChange={handleMin}
            className="rangeSlider"
          />

          {/* MAX */}
          <input
            type="range"
            min={MIN}
            max={MAX}
            value={priceRange.max}
            onChange={handleMax}
            className="rangeSlider"
          />
        </div>
      </div>
    </div>
  );
}
