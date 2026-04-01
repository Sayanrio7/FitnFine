"use client";

import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRouter } from "next/navigation";
import Image from "next/image";

const banners = [
  {
    img: "/images/banner6.png",
    subtitle: "TOP SELLING SUPPLEMENTS",
    title: "BOOST YOUR",
    highlight: "MUSCLE GAIN",
    desc: "Buy whey protein, creatine, and pre-workout supplements online in India at the best price.",
    products: ["/images/product4.webp"],
  },
  {
    img: "/images/banner1.png",
    subtitle: "FITNESS STORE INDIA",
    title: "BUY EQUIPMENTS",
    highlight: "ONLINE INDIA",
    desc: "Shop high-quality gym equipment, supplements, yoga mats, punching bags, and shaker bottles for your home workout.",
    products: ["/images/hanging.png"],
  },
  {
    img: "/images/banner7.jpeg",
    subtitle: "GYM SHAKERS & BOTTLES",
    title: "BUY SHAKERS",
    highlight: "ONLINE INDIA",
    desc: "Shop premium gym shaker bottles, protein mixers, and BPA-free water bottles for your workouts. Perfect for protein shakes and daily hydration.",
    products: ["/images/gallon.webp"],
  },
];

export default function BannerSlider() {
  const [current, setCurrent] = useState(0);

  const router = useRouter();

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % banners.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const prev = () =>
    setCurrent((current - 1 + banners.length) % banners.length);
  const next = () => setCurrent((current + 1) % banners.length);

  return (
    <section className="relative w-full h-[500px] md:h-[650px] overflow-hidden">
      {banners.map((slide, index) => {
        const active = index === current;

        return (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-700 ${
              active ? "opacity-100 z-10" : "opacity-0"
            }`}
          >
            {/* IMAGE WITH ZOOM */}
            <Image
              src={slide.img}
              alt={`${slide.subtitle} - ${slide.title} ${slide.highlight}`}
              fill
              priority={index === 0} // 🔥 first image fast load
              sizes="100vw"
              className={`object-cover transition-transform duration-[6000ms] ${
                active ? "scale-110" : "scale-100"
              }`}
            />

            {/* OVERLAY */}
            <div className="absolute inset-0 bg-black/20" />

            {/* TEXT CONTENT */}
            <div className="absolute inset-0 flex items-center">
              <div className="max-w-7xl mx-auto px-10 w-full">
                <div className="max-w-xl">
                  {/* SUBTITLE */}
                  <p
                    className={`text-[14px] tracking-widest font-semibold text-neutral-200 mb-4
                    transition-all duration-700 delay-100
                    ${
                      active
                        ? "opacity-100 translate-y-0"
                        : "opacity-0 translate-y-6"
                    }`}
                  >
                    {slide.subtitle}
                  </p>

                  {/* TITLE */}
                  <h1
                    className={`text-[42px] md:text-[56px] font-heading font-bold leading-tight mb-6 text-white
                    transition-all duration-700 delay-200
                    ${
                      active
                        ? "opacity-100 translate-y-0"
                        : "opacity-0 translate-y-6"
                    }`}
                  >
                    {slide.title} <br />
                    <span className="text-[#d7ff00]">{slide.highlight}</span>
                  </h1>

                  {/* DESCRIPTION */}
                  <p
                    className={`text-[18px] sm:text-[16px] leading-7 text-neutral-200 mb-8
                    transition-all duration-700 delay-300
                    ${
                      active
                        ? "opacity-100 translate-y-0"
                        : "opacity-0 translate-y-6"
                    }`}
                  >
                    {slide.desc}
                  </p>

                  {/* BUTTONS */}
                  <div
                    className={`flex gap-4 transition-all duration-700 delay-500
                    ${
                      active
                        ? "opacity-100 translate-y-0"
                        : "opacity-0 translate-y-6"
                    }`}
                  >
                    <button
                      onClick={() => {
                        router.push("/shop");
                      }}
                      className="bg-[#d7ff00] px-10 sm:px-10 py-4 sm:py-4 text-[13px] sm:text-[14px] font-semibold tracking-widest hover:brightness-110 transition cursor-pointer"
                    >
                      SHOP NOW
                    </button>

                    {/* <button className="border border-white text-white px-10 sm:px-10 py-4 sm:py-4 text-[13px] sm:text-[14px] font-semibold tracking-widest hover:bg-white hover:text-black transition cursor-pointer">
                      VIEW MORE
                    </button> */}
                  </div>
                </div>
              </div>
            </div>

            <div
              className={`
    absolute
    right-[32%] md:right-[38%]
    bottom-50
    hidden md:block
    transition-all duration-700
    ${active ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}
  `}
            >
              <Image
                src={slide.products[0]}
                alt={`${slide.highlight} fitness product - buy online in India at best price`}
                width={320}
                height={320}
                loading="lazy"
                className="
    w-[180px] sm:w-[220px] md:w-[260px] lg:w-[300px]
    h-auto
    drop-shadow-[0_5px_25px_rgba(120,120,120,0.45)]
    animate-[float_6s_ease-in-out_infinite]
    transition-transform duration-500
    hover:scale-105
  "
              />
            </div>
          </div>
        );
      })}

      {/* ARROWS */}
      <button
        onClick={prev}
        className="
    absolute left-2 sm:left-3
    top-1/2 -translate-y-1/2
    bg-black/40 hover:bg-white/10
    text-white z-20 cursor-pointer

    /* 👇 Mobile: larger tap area */
    w-12 h-12 sm:w-auto sm:h-auto
    flex items-center justify-center
    rounded-full

    sm:p-2
  "
      >
        <ChevronLeft size={26} />
      </button>

      <button
        onClick={next}
        className="
    absolute right-2 sm:right-6
    top-1/2 -translate-y-1/2
    bg-black/40 hover:bg-white/10
    text-white z-20 cursor-pointer

    /* 👇 Mobile: larger tap area */
    w-12 h-12 sm:w-auto sm:h-auto
    flex items-center justify-center
    rounded-full

    sm:p-2
  "
      >
        <ChevronRight size={26} />
      </button>

      {/* DOTS */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-20">
        {banners.map((_, i) => (
          <span
            key={i}
            onClick={() => setCurrent(i)}
            className={`w-3 h-3 rounded-full cursor-pointer transition ${
              current === i ? "bg-[#d7ff00]" : "bg-white/50"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
