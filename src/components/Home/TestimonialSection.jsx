"use client";

import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
const testimonialBg = "/images/testimonial.svg";
import { useRouter } from "next/navigation";
import Image from "next/image";

export default function TestimonialSection() {
  const router = useRouter();

  const testimonials = [
    {
      text: "5-star rating 100%. So amazing and helpful. Stress-free and fun. Eileen was amazing. So wonderful.",
      name: "ANANA",
      role: "Photographer",
    },
    {
      text: "Absolutely incredible experience. The products and support exceeded my expectations.",
      name: "JACK",
      role: "Fitness Coach",
    },
  ];

  const [index, setIndex] = useState(0);
  const [animate, setAnimate] = useState(true);

  const prev = () => {
    setAnimate(false);
    setTimeout(() => {
      setIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
      setAnimate(true);
    }, 300);
  };

  const next = () => {
    setAnimate(false);
    setTimeout(() => {
      setIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
      setAnimate(true);
    }, 300);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setAnimate(false);
      setTimeout(() => {
        setIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
        setAnimate(true);
      }, 300);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <>
      {/* HERO BANNER */}
      <div className="relative w-full h-[70vh] md:h-screen bg-[#0f1115] overflow-hidden">
        <Image
          src={testimonialBg}
          alt="Fitness supplements and whey protein products promotion banner"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/35" />

        <div className="relative z-10 max-w-[1850px] mx-auto h-full flex items-center justify-end px-6 lg:px-20">
          <div className="max-w-xl text-white text-right">
            <p className="text-[20px] tracking-widest mb-4">
              SAVE UP TO 60% OFF
            </p>

            <h1 className="text-[48px] md:text-[64px] font-extrabold leading-tight mb-8">
              WHEY PROTEIN <br /> ISOLATE
            </h1>

            <button
              onClick={() => {
                router.push("/shop");
              }}
              className="group bg-[#d7ff00] text-black px-10 py-4 text-[18px] tracking-widest font-semibold hover:brightness-110 transition inline-flex items-center gap-2 cursor-pointer"
            >
              SHOP NOW
              <span className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* CATEGORY MARQUEE */}
      <div className="bg-[#d7ff00] overflow-hidden py-8">
        <div className="flex w-max gap-12 px-6 text-[20px] font-bold tracking-wide whitespace-nowrap animate-marquee">
          {[
            "PLANT BASED PROTEIN",
            "BODYTECH",
            "WORKOUT PLANS",
            "FEMALE HEALTH",
            "RETURNING TO EXERCISE",
            "KAGED MUSCLE",
            "WEIGHT MANAGEMENT",
          ]
            .concat([
              "PLANT BASED PROTEIN",
              "BODYTECH",
              "WORKOUT PLANS",
              "FEMALE HEALTH",
              "RETURNING TO EXERCISE",
              "KAGED MUSCLE",
              "WEIGHT MANAGEMENT",
            ])
            .map((item, i) => (
              <span key={i} className="cursor-pointer hover:opacity-70">
                {item}
              </span>
            ))}
        </div>
      </div>

      {/* TESTIMONIAL */}
      <section className="relative bg-[#0f1115] py-8 sm:py-20 text-white text-center">
        <div className="text-[80px] sm:text-[120px] font-bold">“</div>

        <p
          className={`
            max-w-4xl mx-auto text-[30px] sm:text-[45px] leading-relaxed px-6
            transition-all duration-500 ease-in-out
            ${animate ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}
          `}
        >
          {testimonials[index].text}
        </p>

        <div
          className={`
            mt-10 transition-all duration-500 delay-150
            ${animate ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}
          `}
        >
          <p className="text-xl font-bold tracking-widest">
            {testimonials[index].name}
          </p>
          <p className="text-xl text-gray-400 mt-1">
            {testimonials[index].role}
          </p>
        </div>

        {/* ARROWS */}
        <button
          onClick={prev}
          className="absolute left-1 sm:left-8 top-1/2 -translate-y-1/2 cursor-pointer"
        >
          <ChevronLeft size={30} />
        </button>

        <button
          onClick={next}
          className="absolute right-1 sm:right-8 top-1/2 -translate-y-1/2 cursor-pointer"
        >
          <ChevronRight size={30} />
        </button>
      </section>
    </>
  );
}
