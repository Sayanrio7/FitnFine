"use client";
import { useRouter } from "next/navigation";
import {
  Globe2,
  RotateCcw,
  Lock,
  PhoneCall,
  Instagram,
  Facebook,
} from "lucide-react";
import Image from "next/image";

export default function Footer() {
  const router = useRouter();

  return (
    <footer className="bg-[#0a0a0a] text-white font-body">
      {/* BENEFIT STRIP */}
      <div className="bg-[#ebebeb] text-black">
        <div
          className="
      max-w-[1850px] mx-auto
      px-4 sm:px-6 lg:px-20
      py-10 sm:py-14 lg:py-16
      grid grid-cols-2 md:grid-cols-4
      gap-8 sm:gap-10 lg:gap-14
    "
        >
          {[
            { icon: Globe2, text: "Shipping all over India" },
            { icon: RotateCcw, text: "14 Days Return" },
            { icon: Lock, text: "Secure Shopping" },
            { icon: PhoneCall, text: "Shop Online 24 / 7" },
          ].map(({ icon: Icon, text }, i) => (
            <div
              key={i}
              className="
          flex flex-col sm:flex-row
          items-center sm:items-start
          text-center sm:text-left
          gap-4 sm:gap-5
          group cursor-pointer
        "
            >
              <Icon
                className="
            transition-transform duration-300
            group-hover:scale-110
            w-10 h-10 sm:w-11 sm:h-11 lg:w-[50px] lg:h-[50px]
          "
                strokeWidth={1.25}
              />

              <p className="text-sm sm:text-base lg:text-[20px] lg:mt-2 font-medium tracking-wide">
                {text}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* MAIN FOOTER */}
      <div className="max-w-[1850px] mx-auto px-6 lg:px-20 py-16 grid grid-cols-1 md:grid-cols-4 gap-12">
        {/* CONTACT */}
        <div>
          <h3 className="text-[15px] font-bold tracking-[3px] mb-8">
            CONTACT US
          </h3>

          <p className="text-[15px] leading-7">
            Bavabati, Baguiati,
            <br />
            Kolkata, India
          </p>

          <p className="text-[14px] mt-4">Email: fitnfine@gmail.com</p>
          <p className="text-[14px] mt-2">Phone: (+91) 98765 43210</p>

          <div className="flex gap-5 mt-6">
            {[Facebook, Instagram].map((Icon, i) => (
              <Icon
                key={i}
                size={20}
                strokeWidth={1.25}
                className="cursor-pointer hover:text-[#d7ff00] transition"
              />
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-[15px] font-bold tracking-[3px] mb-8">EXPLORE</h3>

          <ul className="space-y-3 text-[15px]">
            {[
              { label: "Home", path: "/" },
              { label: "Shop", path: "/shop" },
              { label: "Blog", path: "/blog-list" },
              { label: "Wishlist", path: "/wishlist" },
            ].map((item, i) => (
              <li
                key={i}
                onClick={() => router.push(item.path)}
                className="cursor-pointer block relative w-fit
    after:absolute after:left-0 after:-bottom-1
    after:h-[1px] after:w-full after:bg-[#d7ff00]
    after:scale-x-0 after:origin-left
    after:transition-transform after:duration-300
    hover:after:scale-x-100"
              >
                {item.label}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-[15px] font-bold tracking-[3px] mb-8">PAGES</h3>

          <ul className="space-y-3 text-[15px]">
            {[
              { label: "Orders", path: "/my-orders" },
              { label: "About Us", path: "/about-us" },
              { label: "Contact Us", path: "/contact" },
              { label: "FAQ", path: "/faq" },
            ].map((item, i) => (
              <li
                key={i}
                onClick={() => router.push(item.path)}
                className="cursor-pointer block relative w-fit
    after:absolute after:left-0 after:-bottom-1
    after:h-[1px] after:w-full after:bg-[#d7ff00]
    after:scale-x-0 after:origin-left
    after:transition-transform after:duration-300
    hover:after:scale-x-100"
              >
                {item.label}
              </li>
            ))}
          </ul>
        </div>

        {/* NEWSLETTER */}
        <div>
          <h3 className="text-[15px] font-bold tracking-[3px] mb-8">
            GET THE LATEST NEWS
          </h3>

          <p className="text-[15px] leading-7 mb-6">
            See our latest collections & exclusive offers before the crowd!
          </p>

          <div className="flex">
            <input
              placeholder="Your email..."
              className="px-5 py-4 w-full bg-white outline-none text-black text-[15px]"
            />
            <button className="bg-[#d7ff00] text-black px-6 text-[14px] font-semibold tracking-widest hover:brightness-110 transition cursor-pointer">
              SUBSCRIBE
            </button>
          </div>
        </div>
      </div>

      {/* BOTTOM STRIP */}
      <div className="bg-black py-8">
        <div className="max-w-[1850px] mx-auto px-6 lg:px-20 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-white text-[18px] tracking-wide">
            © FitnFine – All Rights Reserved.
          </p>

          <div className="flex gap-3 sm:gap-4">
            {[
              "https://upload.wikimedia.org/wikipedia/commons/b/b0/Apple_Pay_logo.svg",
              "https://upload.wikimedia.org/wikipedia/commons/f/f2/Google_Pay_Logo.svg",
              "https://upload.wikimedia.org/wikipedia/commons/0/04/Mastercard-logo.png",
              "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5c/Visa_Inc._logo_%282021%E2%80%93present%29.svg/3840px-Visa_Inc._logo_%282021%E2%80%93present%29.svg.png",
            ].map((src, i) => (
              <Image
                key={i}
                src={src}
                alt={
                  src.includes("Apple")
                    ? "Apple Pay payment method"
                    : src.includes("Google")
                      ? "Google Pay payment method"
                      : src.includes("Mastercard")
                        ? "Mastercard secure payment option"
                        : "Visa card payment method"
                }
                width={80}
                height={40}
                loading="lazy"
                className="
    h-8 sm:h-9
    w-auto
    bg-white
    px-2 sm:px-3
    py-1
    rounded
    object-contain
  "
              />
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
