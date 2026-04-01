"use client";

import { useEffect } from "react";

const shopHero = "/images/shop-hero.avif";
const defaultImg = "/images/product1.png";
import Image from "next/image";

export default function ShopHero({ activeType, setActiveType, products = [] }) {
  // ✅ Extract unique product types safely
  const dynamicTypes = [
    ...new Set(products.map((p) => p.type).filter(Boolean)),
  ];

  // ✅ Auto-select first type if none selected
  useEffect(() => {
    if (!activeType && dynamicTypes.length > 0) {
      setActiveType(dynamicTypes[0]);
    }
  }, [dynamicTypes, activeType, setActiveType]);

  return (
    <div className="relative min-h-[400px] md:min-h-[420px] flex flex-col justify-center text-white mb-12 pt-10">
      {/* Background */}
      <Image
        src={shopHero}
        alt="Fitness supplements and gym equipment store banner - buy online in India"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />

      <div className="absolute inset-0 bg-black/60" />

      {/* Title */}
      <div className="relative text-center px-4">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold">
          Premium Supplements & Equipments
        </h1>

        <p className="mt-3 text-gray-200 text-sm sm:text-base">
          Fuel your body. Transform your life.
        </p>
      </div>

      {/* Dynamic Type Boxes */}
      <div
        className="
        relative
        mt-16 md:mt-20
        flex gap-5
        sm:gap-12
        px-6
        justify-start md:justify-center
        overflow-x-auto
        overflow-y-visible
        pb-6
        scroll-smooth
        "
      >
        {dynamicTypes.map((type) => {
          const typeProduct = products.find((p) => p.type === type);

          return (
            <button
              key={type}
              onClick={() => setActiveType(type)}
              className="flex flex-col items-center group shrink-0 py-1"
            >
              <div
                className={`
                  w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28
                  rounded-full
                  border-2
                  flex items-center justify-center
                  bg-white/10 backdrop-blur
                  transition-all duration-300
                  shadow-lg
                  cursor-pointer
                  origin-center md:origin-center
                  ${
                    activeType === type
                      ? "border-[#d7ff00] border-3 scale-105 shadow-[0_0_25px_#d7ff0040]"
                      : "border-white/30 border-2 group-hover:border-[#d7ff00]"
                  }
                `}
              >
                <Image
                  src={typeProduct?.img || defaultImg}
                  alt={`${type} fitness products - buy online in India at best price`}
                  width={80}
                  height={80}
                  loading="lazy"
                  className="w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 object-contain transition-transform duration-300
    group-hover:scale-110"
                />
              </div>

              <p className="mt-3 text-[10px] sm:text-xs md:text-sm uppercase tracking-wider text-gray-200 whitespace-nowrap">
                {type}
              </p>
            </button>
          );
        })}
      </div>
    </div>
  );
}
