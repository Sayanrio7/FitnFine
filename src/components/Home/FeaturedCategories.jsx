"use client";

const drink = "/images/drink.jpg";
const bodyfit = "/images/gymmat2.jpg";
const whey = "/images/whey.png";
const mats = "/images/mats.png";
const hanging = "/images/hanging.png";
const punch = "/images/punch1.webp";
import { useRouter } from "next/navigation";
import Image from "next/image";

export default function FeaturedCategories() {
  const router = useRouter();

  const cards = [
    {
      title: "Supplements",
      image: drink,
      product: whey,
      type: "Supplements",
    },
    {
      title: "Fitness\nMats",
      image: bodyfit,
      product: mats,
      type: "Fitness Mats",
    },
    {
      title: "Punching\nBags",
      image: punch,
      product: hanging,
      type: "Punching Bags",
    },
  ];

  return (
    <section className="w-full bg-[#0f1115] px-4 sm:px-6 lg:px-10 py-6 sm:py-20">
      <div className="grid grid-cols-1 md:grid-cols-3">
        {cards.map((card, i) => (
          <div key={i} className="relative group overflow-hidden h-[520px]">
            {/* ✅ BACKGROUND IMAGE */}
            <Image
              src={card.image}
              alt={`${card.title} fitness category - buy online in India`}
              fill
              priority={i === 0}
              sizes="(max-width: 768px) 100vw, 33vw"
              className="object-cover transition-transform duration-700 group-hover:scale-110"
            />

            {/* ✅ FLOATING PRODUCT */}
            <Image
              src={card.product}
              alt={`${card.title} product - best fitness product in India`}
              width={160}
              height={160}
              loading="lazy"
              className="
      absolute bottom-0 sm:bottom-1 right-0 sm:right-2
      w-32 md:w-36 lg:w-40
      drop-shadow-[0_25px_40px_rgba(120,120,120,0.45)]
      transition-transform duration-700
      group-hover:scale-105
      animate-[float_6s_ease-in-out_infinite]
      z-10
    "
            />

            {/* DARK OVERLAY */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/10" />

            {/* CONTENT */}
            <div className="absolute inset-0 flex flex-col justify-between p-8">
              <h3 className="text-white text-[32px] font-extrabold leading-tight tracking-wide whitespace-pre-line">
                {card.title}
              </h3>

              <div
                onClick={() => router.push(`/shop?type=${card.type}`)}
                className="flex items-center gap-2 text-white text-[14px] tracking-widest group-hover:text-[#d7ff00] transition cursor-pointer"
              >
                SHOP NOW
                <span className="text-lg inline-block transition-transform duration-300 group-hover:translate-x-2">
                  →
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
