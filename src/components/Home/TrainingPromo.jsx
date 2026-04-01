"use client";

const bannerLeft = "/images/training.png";
const bannerRight = "/images/energy.png";
import { useRouter } from "next/navigation";
import Image from "next/image";

export default function PromoSection() {
  const router = useRouter();
  return (
    <section className="max-w-[1850px] bg-[#0f1115] mx-auto px-4 lg:px-10 py-20">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* LEFT CARD */}
        <div className="relative h-[520px] group cursor-pointer">
          {/* IMAGE WRAPPER (clips image only) */}
          <div className="absolute inset-0 overflow-hidden">
            <Image
              src={bannerLeft}
              alt="Training nutrition plan and fitness supplements for muscle growth India"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </div>

          {/* CONTENT CARD (shadow visible) */}
          <div
            className="
      absolute bottom-[-60px] left-1/2 -translate-x-1/2
      bg-white
      w-[85%] max-w-[700px]
      px-10 py-10
      text-center
      z-20
      shadow-[0_20px_50px_rgba(0,0,0,0.1)]
      transition-shadow duration-300
      group-hover:shadow-[0_35px_80px_rgba(0,0,0,0.15)]
    "
          >
            <h3 className="text-[32px] font-extrabold tracking-wide leading-tight mb-6">
              TRAINING <br /> NUTRITION PLAN
            </h3>

            <button
              onClick={() => {
                router.push("/shop");
              }}
              className="group inline-flex items-center gap-2 text-[20px] tracking-widest font-medium cursor-pointer"
            >
              SHOP NOW
              <span className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </button>
          </div>
        </div>

        {/* RIGHT CARD */}
        <div className="relative h-[520px] group">
          {/* IMAGE WRAPPER (clips image only) */}
          <div className="absolute inset-0 overflow-hidden cursor-pointer">
            <Image
              src={bannerRight}
              alt="Energy boosting fitness supplements and workout products India"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </div>

          {/* CONTENT CARD */}
          <div
            className="
      absolute bottom-[-60px] left-1/2 -translate-x-1/2
      bg-white
      w-[85%] max-w-[600px]
      px-10 py-10
      text-center
      z-20
      shadow-[0_20px_50px_rgba(0,0,0,0.1)]
      transition-shadow duration-300
      group-hover:shadow-[0_35px_80px_rgba(0,0,0,0.15)]
    "
          >
            <h3 className="text-[32px] font-extrabold tracking-wide leading-tight mb-6">
              INCREASE <br /> ENERGY LEVELS
            </h3>

            <button
              onClick={() => {
                router.push("/shop");
              }}
              className="group inline-flex items-center gap-2 text-[20px] tracking-widest font-medium cursor-pointer"
            >
              SHOP NOW
              <span className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
