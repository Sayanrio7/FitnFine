"use client";

import { useState } from "react";
const faqHero = "/images/shop-hero.avif";
import { ChevronDown } from "lucide-react";
import Image from "next/image";

const FAQ_DATA = [
  {
    q: "Are FitnFine supplements authentic?",
    a: "Yes. All products are sourced from trusted brands and verified for quality assurance before being listed on FitnFine.",
  },
  {
    q: "How long does delivery take?",
    a: "Most orders are dispatched within 24 hours and delivered within 3–5 working days depending on your location.",
  },
  {
    q: "Can I return a product?",
    a: "Yes, unused and sealed products can be returned within 7 days of delivery. Please check our return policy for full details.",
  },
  {
    q: "Do you offer Cash on Delivery?",
    a: "Yes, Cash on Delivery is available in selected regions during checkout.",
  },
  {
    q: "How do I track my order?",
    a: "Once shipped, you'll receive a tracking link via email and SMS to monitor delivery progress.",
  },
  {
    q: "Do you provide fitness equipment warranty?",
    a: "Most equipment comes with manufacturer warranty. Warranty information is shown on the product page.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (i) => {
    setOpenIndex(openIndex === i ? null : i);
  };

  return (
    <div className="bg-[#0f1115] text-white overflow-hidden">
      {/* ================= HERO ================= */}
      <section className="relative h-[420px] md:h-[600px] flex items-center justify-center text-center">
        <Image
          src={faqHero}
          alt="FAQ page banner for FitnFine fitness store India"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-b from-black/90 via-black/60 to-[#0f1115]" />

        <div className="relative px-6">
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-wider">
            FA<span className="text-[#d7ff00]">Q</span>
          </h1>

          <p className="mt-4 text-gray-300 text-xl">
            Everything you need to know about FitnFine
          </p>
        </div>
      </section>

      {/* ================= FAQ LIST ================= */}
      <section className="max-w-[1100px] mx-auto px-6 py-24">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
          Frequently Asked <span className="text-[#d7ff00]">Questions</span>
        </h2>

        <div className="space-y-6">
          {FAQ_DATA.map((item, i) => {
            const open = openIndex === i;

            return (
              <div
                key={i}
                className="
                  bg-[#15171c]
                  border border-white/10
                  rounded-2xl
                  overflow-hidden
                  transition
                  hover:border-[#d7ff00]
                "
              >
                {/* QUESTION */}
                <button
                  onClick={() => toggle(i)}
                  className="
                    w-full
                    flex
                    justify-between
                    items-center
                    text-left
                    px-8 py-6
                    text-lg md:text-xl
                    font-medium
                    cursor-pointer
                  "
                >
                  {item.q}

                  <ChevronDown
                    size={22}
                    className={`transition-transform duration-300 ${
                      open ? "rotate-180 text-[#d7ff00]" : ""
                    }`}
                  />
                </button>

                {/* ANSWER */}
                <div
                  className={`
                    px-8
                    transition-all duration-500 ease-in-out
                    ${
                      open
                        ? "max-h-[300px] pb-6 opacity-100"
                        : "max-h-0 opacity-0 overflow-hidden"
                    }
                  `}
                >
                  <p className="text-gray-400 leading-relaxed">{item.a}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ================= CTA ================= */}
      <section className="relative py-24 text-center">
        <div className="absolute inset-0 bg-gradient-to-r from-[#d7ff00]/10 via-transparent to-[#d7ff00]/10" />

        <div className="relative max-w-xl mx-auto px-6">
          <h3 className="text-3xl md:text-4xl font-bold mb-6">
            Still have questions?
          </h3>

          <p className="text-gray-300 mb-10">
            Our team is here to help you with any queries regarding products,
            orders or support.
          </p>

          <button
            onClick={() => (window.location.href = "/contact")}
            className="
              bg-[#d7ff00]
              text-black
              px-14 py-5
              text-lg
              font-semibold
              rounded-xl
              shadow-[0_0_30px_#d7ff0050]
              hover:scale-105
              transition cursor-pointer
            "
          >
            CONTACT SUPPORT
          </button>
        </div>
      </section>
    </div>
  );
}
