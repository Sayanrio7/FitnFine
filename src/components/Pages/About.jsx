"use client";

const aboutHero = "/images/shop-hero.avif";
const gymImgHover = "/images/gymrat.webp";
const gymImg = "/images/gymrat.avif";
import {
  Dumbbell,
  ShieldCheck,
  Truck,
  Sparkles,
  Users,
  Award,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import Image from "next/image";

export default function About() {
  const router = useRouter();
  const [hovered, setHovered] = useState(false);

  return (
    <div className="bg-[#0f1115] text-white overflow-hidden">
      {/* ================= HERO ================= */}
      <section className="relative h-[420px] md:h-[600px] flex items-center justify-center text-center">
        <Image
          src={aboutHero}
          alt="About FitnFine fitness store - gym equipment and supplements in India"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-b from-black/90 via-black/60 to-[#0f1115]" />

        <div className="relative max-w-[900px] px-6">
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-wider leading-tight">
            About <span className="text-[#d7ff00]">FitnFine</span>
          </h1>

          <p className="mt-6 text-gray-300 text-lg md:text-xl leading-relaxed">
            FitnFine is more than a fitness store — it's a movement. Designed
            for athletes who demand quality, performance, and results without
            compromise.
          </p>
        </div>
      </section>

      {/* ================= STORY ================= */}
      <section className="max-w-[1400px] mx-auto px-6 py-28 grid md:grid-cols-2 gap-20 items-center">
        <div>
          <p className="uppercase text-[#d7ff00] tracking-widest text-md mb-4">
            Our Mission
          </p>

          <h2 className="text-4xl md:text-5xl font-bold mb-8 leading-tight">
            Redefining the Future of Fitness Lifestyle
          </h2>

          <p className="text-gray-300 text-lg leading-relaxed mb-6">
            FitnFine was born from a simple idea — athletes deserve better.
            Better supplements. Better gear. Better results. Every product we
            offer is carefully selected to deliver real performance, not just
            marketing hype.
          </p>

          <p className="text-gray-300 text-lg">
            Whether you're stepping into the gym for the first time or pushing
            elite performance limits, FitnFine helps you train harder, recover
            smarter, and live stronger.
          </p>
        </div>

        <div
          className="relative group"
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
        >
          <div className="absolute -inset-2 bg-[#d7ff00]/20 blur-2xl opacity-0 group-hover:opacity-100 transition duration-500" />

          <Image
            src={hovered ? gymImgHover : gymImg}
            alt="Fitness training and gym lifestyle image"
            width={600}
            height={600}
            loading="lazy"
            className="
    relative
    rounded-2xl
    border border-white/10
    w-full h-full object-cover
    cursor-pointer
    transition-all duration-500
    scale-100 group-hover:scale-[1.03]
  "
          />
        </div>
      </section>

      {/* ================= STATS ================= */}
      <section className="bg-[#15171c] py-24 shadow-3xl">
        <div className="max-w-[1300px] mx-auto grid grid-cols-2 md:grid-cols-4 gap-10 px-6 cursor-pointer">
          <Stat
            icon={<Users size={34} />}
            value="50K+"
            label="Happy Customers"
          />
          <Stat
            icon={<Dumbbell size={34} />}
            value="120+"
            label="Premium Products"
          />
          <Stat
            icon={<Award size={34} />}
            value="8+"
            label="Years Experience"
          />
          <Stat
            icon={<Sparkles size={34} />}
            value="100%"
            label="Quality Guarantee"
          />
        </div>
      </section>

      {/* ================= FEATURES ================= */}
      <section className="max-w-[1400px] mx-auto px-6 py-28 shadow-3xl">
        <h2 className="text-center text-4xl md:text-5xl font-bold mb-16">
          Why Athletes Choose <span className="text-[#d7ff00]">FitnFine </span>?
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-12 cursor-pointer">
          <Feature
            icon={<ShieldCheck size={36} />}
            title="Trusted Quality"
            text="Every supplement and products are tested and verified for real performance results."
          />

          <Feature
            icon={<Truck size={36} />}
            title="Fast Delivery"
            text="Lightning fast dispatch and secure checkout for peace of mind."
          />

          <Feature
            icon={<Dumbbell size={36} />}
            title="Elite Gear"
            text="Premium training equipment designed for serious athletes."
          />
        </div>
      </section>

      {/* ================= CTA ================= */}
      <section className="relative py-32 text-center">
        <div className="absolute inset-0 bg-gradient-to-r from-[#d7ff00]/10 via-transparent to-[#d7ff00]/10" />

        <div className="relative max-w-3xl mx-auto px-6">
          <h3 className="text-4xl md:text-5xl font-bold mb-8">
            Upgrade Your Fitness Journey Today
          </h3>

          <p className="text-gray-300 text-lg mb-12">
            Discover supplements and gear designed to push your limits beyond
            expectations.
          </p>

          <button
            onClick={() => router.push("/shop")}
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
            SHOP NOW
          </button>
        </div>
      </section>
    </div>
  );
}

/* ================= COMPONENTS ================= */

function Stat({ icon, value, label }) {
  return (
    <div className="bg-[#0f1115]/60 backdrop-blur border border-white/10 rounded-2xl p-10 text-center hover:border-[#d7ff00] transition">
      <div className="flex justify-center text-[#d7ff00] mb-4">{icon}</div>
      <p className="text-4xl font-bold">{value}</p>
      <p className="text-gray-400 mt-2">{label}</p>
    </div>
  );
}

function Feature({ icon, title, text }) {
  return (
    <div className="bg-[#15171c] border border-white/10 p-10 rounded-2xl hover:border-[#d7ff00] hover:-translate-y-2 transition">
      <div className="text-[#d7ff00] mb-5">{icon}</div>
      <h4 className="font-semibold text-xl mb-3">{title}</h4>
      <p className="text-gray-400 leading-relaxed">{text}</p>
    </div>
  );
}
