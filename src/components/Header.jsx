"use client";

import {
  Search,
  Heart,
  ShoppingCart,
  User,
  ChevronUp,
  ChevronDown,
  ChevronRight,
} from "lucide-react";
import { useState } from "react";
const Logo = "/images/logo.avif";
import { useRouter, usePathname } from "next/navigation";
import { useWishlist } from "../context/WishlistContext";
import { useCart } from "../context/CartContext";
import CartDrawer from "./Cart&WishList/CartDrawer";
import useProducts from "../hooks/useProducts";
import SearchModal from "./SearchModal";
import LoginModal from "./Auth/loginModal";
import Image from "next/image";

export default function Header() {
  const [openLogin, setOpenLogin] = useState(false);
  const [openMenu, setOpenMenu] = useState(null);
  const [openSearch, setOpenSearch] = useState(false);
  const pathname = usePathname();
  const { wishlist } = useWishlist();
  const { products: allProducts, loading } = useProducts();

  const getActiveTab = () => {
    if (pathname === "/") return "home";
    if (pathname.startsWith("/shop")) return "shop";
    if (pathname.startsWith("/product")) return "products";
    if (pathname.startsWith("/blog-list") || pathname.startsWith("/blog/"))
      return "blog";
    if (
      pathname.startsWith("/my-orders") ||
      pathname.startsWith("/about-us") ||
      pathname.startsWith("/contact") ||
      pathname.startsWith("/faq")
    )
      return "pages";

    return "";
  };

  const activeTab = getActiveTab();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileDropdown, setMobileDropdown] = useState(null);
  const { cart, isCartOpen, setIsCartOpen } = useCart();
  const router = useRouter();
  const isProductTab = pathname.startsWith("/product");
  const featuredProduct =
    allProducts?.find((p) => p.rating >= 4) || allProducts?.[0];

  return (
    <header>
      {/* STICKY AREA (DESKTOP ONLY) */}
      <div className="hidden md:block bg-[#0c0c0ce3] text-gray-300 text-[16px]">
        <div className="relative w-full px-8 py-4 flex items-center">
          <p className="flex items-center gap-2">
            Your order will be delivered free |
            <span
              onClick={() => router.push("/shop")}
              className="text-[#d7ff00] cursor-pointer hover:underline"
            >
              Quick Shop Now
            </span>
          </p>

          <div className="ml-auto flex gap-6">
            <span className="hover:text-white cursor-pointer">
              All over India shipping
            </span>

            <a
              href="https://fitnfine.apdux.online"
              className="hover:text-white transition"
            >
              fitnfine.com
            </a>
          </div>
        </div>
      </div>

      {/* MAIN HEADER */}
      <div className="sticky top-0 z-50 bg-black text-white">
        <div className="relative w-full px-4 md:px-8 py-4 flex items-center">
          {/* MOBILE HAMBURGER */}
          <button
            onClick={() => setMobileMenuOpen(true)}
            className="md:hidden text-2xl mr-3"
          >
            ☰
          </button>

          {/* LOGO */}
          <div
            onClick={() => {
              router.push("/");
            }}
            className="
    absolute left-1/2 -translate-x-1/2
    md:static md:translate-x-0
    flex items-center gap-1 md:gap-3 cursor-pointer
  "
          >
            <Image
              src={Logo}
              alt="FitNFine logo - fitness products store India"
              width={120}
              height={60}
              priority
              className="h-14 md:h-22 w-auto"
            />
            <span className="text-2xl font-extrabold tracking-wide">
              Fit<span className="text-[#d7ff00]">n</span>Fine
            </span>
          </div>

          {/* DESKTOP NAV — UNCHANGED */}
          <nav className="hidden md:flex gap-8 font-medium absolute text-xl left-1/2 -translate-x-1/2">
            {/* HOME */}
            <button
              onClick={() => {
                router.push("/");
              }}
              className={`
                relative cursor-pointer
                after:absolute after:left-0 after:-bottom-1
                after:h-[2px] after:bg-[#d7ff00]
                after:transition-all after:duration-300
                ${activeTab === "home" ? "after:w-full" : "after:w-0 hover:after:w-full"}
              `}
            >
              Home
            </button>

            <button
              onClick={() => {
                router.push("/shop");
              }}
              className={`
                relative cursor-pointer
                after:absolute after:left-0 after:-bottom-1
                after:h-[2px] after:bg-[#d7ff00]
                after:transition-all after:duration-300
                ${activeTab === "shop" ? "after:w-full" : "after:w-0 hover:after:w-full"}
              `}
            >
              Shop
            </button>

            <button
              onClick={() => {
                if (featuredProduct?.id) {
                  router.push(`/product/${featuredProduct.id}`);
                }
              }}
              className={`
    relative cursor-pointer
    after:absolute after:left-0 after:-bottom-1
    after:h-[2px] after:bg-[#d7ff00]
    after:transition-all after:duration-300
    ${
      activeTab === "products" ? "after:w-full" : "after:w-0 hover:after:w-full"
    }
  `}
            >
              Products
            </button>

            <button
              onClick={() => {
                router.push("/blog-list");
              }}
              className={`
                relative cursor-pointer
                after:absolute after:left-0 after:-bottom-1
                after:h-[2px] after:bg-[#d7ff00]
                after:transition-all after:duration-300
                ${activeTab === "blog" ? "after:w-full" : "after:w-0 hover:after:w-full"}
              `}
            >
              Blog
            </button>

            {["pages"].map((tab) => (
              <div
                key={tab}
                className="relative"
                onMouseEnter={() => setOpenMenu(tab)}
                onMouseLeave={() => setOpenMenu(null)}
              >
                <button
                  className={`
                    relative inline-flex items-center gap-1 cursor-pointer
                    after:absolute after:left-0 after:-bottom-1
                    after:h-[2px] after:bg-[#d7ff00]
                    after:transition-all after:duration-300
                    ${activeTab === tab ? "after:w-full" : "after:w-0 hover:after:w-full"}
                  `}
                >
                  {tab.charAt(0).toUpperCase() + tab.slice(1)}
                  {openMenu === tab ? (
                    <ChevronUp size={16} />
                  ) : (
                    <ChevronDown size={16} />
                  )}
                </button>

                <div className="absolute left-0 top-full h-3 w-full" />

                {openMenu === tab && (
                  <div className="absolute left-0 top-[calc(100%+12px)] bg-white text-black shadow-xl w-64 py-4 px-4 grid gap-3 animate-dropdown">
                    {[
                      { label: "My Orders", path: "/my-orders" },
                      { label: "About Us", path: "/about-us" },
                      { label: "Contact Us", path: "/contact" },
                      { label: "FAQ", path: "/faq" },
                    ].map((item) => (
                      <p
                        key={item.label}
                        onClick={() => {
                          router.push(item.path);
                          setOpenMenu(null);
                        }}
                        className="relative inline-block w-fit cursor-pointer py-1
        after:absolute after:left-0 after:-bottom-1
        after:h-[2px] after:w-0 after:bg-[#d7ff00]
        after:transition-all after:duration-300
        hover:after:w-full"
                      >
                        {item.label}
                      </p>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* RIGHT ICONS */}
          <div className="ml-auto flex gap-6 items-center">
            <Search
              onClick={() => setOpenSearch(true)}
              className="hidden md:block cursor-pointer"
            />

            <User
              onClick={() => setOpenLogin(true)}
              className="hidden md:block cursor-pointer"
            />

            <div
              className="relative cursor-pointer"
              onClick={() => router.push("/wishlist")}
            >
              <Heart />
              {wishlist.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-[#d7ff00] text-black text-xs px-1 rounded">
                  {wishlist.length}
                </span>
              )}
            </div>

            <div
              className="relative cursor-pointer"
              onClick={() => setIsCartOpen(true)}
            >
              <ShoppingCart />

              {cart.length > 0 && (
                <span
                  className="
        absolute -top-2 -right-2
        bg-[#d7ff00] text-black
        text-xs px-1 rounded
        min-w-[18px] text-center
        animate-[pop_0.3s_ease-out]
      "
                >
                  {cart.reduce((sum, item) => sum + item.qty, 0)}
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* MOBILE DRAWER */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 bg-black/60 z-[999]">
          <div className="absolute left-0 top-0 h-full w-[280px] bg-white p-6">
            {/* CLOSE */}
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="absolute right-4 top-4 text-xl"
            >
              ✕
            </button>

            <ul className="mt-10 space-y-5 text-black">
              {[
                { label: "Home", key: "home", path: "/" },
                {
                  label: "Shop",
                  key: "shop",
                  path: "/shop",
                },
                {
                  label: "Products",
                  key: "products",
                  path: featuredProduct?.id
                    ? `/product/${featuredProduct.id}`
                    : "/shop",
                },
                {
                  label: "Blog",
                  key: "blog",
                  path: "/blog-list",
                },
                {
                  label: "Pages",
                  key: "pages",
                  items: [
                    { label: "My Orders", path: "/my-orders" },
                    { label: "About Us", path: "/about-us" },
                    { label: "Contact Us", path: "/contact" },
                    { label: "FAQ", path: "/faq" },
                  ],
                },
              ].map(({ label, key, items, path }) => (
                <li key={key}>
                  {/* PARENT */}
                  <button
                    className="w-full flex justify-between items-center font-medium cursor-pointer"
                    onClick={() => {
                      if (items) {
                        setMobileDropdown(mobileDropdown === key ? null : key);
                      } else {
                        router.push(path);
                        setMobileMenuOpen(false);
                      }
                    }}
                  >
                    {label}
                    {items && (
                      <ChevronRight
                        size={16}
                        className={`transition-transform ${
                          mobileDropdown === key ? "rotate-90" : ""
                        }`}
                      />
                    )}
                  </button>

                  {/* CHILDREN */}
                  {mobileDropdown === key && items && (
                    <div className="ml-4 mt-3 space-y-2 text-gray-600">
                      {items.map((item, i) => {
                        const label =
                          typeof item === "string" ? item : item.label;
                        const path = item.path;

                        return (
                          <p
                            key={`${key}-${i}`}
                            onClick={() => {
                              router.push(path);
                              setMobileMenuOpen(false);
                            }}
                            className="cursor-pointer hover:text-black transition"
                          >
                            {label}
                          </p>
                        );
                      })}
                    </div>
                  )}
                </li>
              ))}
            </ul>

            {/* LOGIN */}
            <div className="absolute bottom-6 left-6 right-6">
              <button
                onClick={() => {
                  setOpenLogin(true);
                  setMobileMenuOpen(false);
                }}
                className="w-full border py-3 flex items-center justify-center gap-2 cursor-pointer"
              >
                <User size={16} /> Login / Register
              </button>
            </div>
          </div>
        </div>
      )}

      {/* YELLOW STRIP (NOT STICKY) */}
      <div className="bg-[#d7ff00] text-black text-md overflow-hidden">
        <div className="relative w-full">
          <div
            className="
        flex w-max gap-10
        whitespace-nowrap tracking-wide
        animate-marquee py-5
      "
          >
            {[
              "🏋️ Fitness goals? We've got you covered",
              "💰 Save up to 40% on top brands",
              "🚚 Same-day dispatch on in-stock items",
              "📱 Live chat support",
              "⭐ 100,000+ happy customers",
              "🔒 SSL secure payments",
              "📦 Eco-friendly packaging",
              "⚡ Lightning-fast delivery",
              "🎁 Free gifts with every order over ₹10,000",
            ]
              .concat([
                "🏋️ Fitness goals? We've got you covered",
                "💰 Save up to 40% on top brands",
                "🚚 Same-day dispatch on in-stock items",
                "📱 Live chat support",
                "⭐ 100,000+ happy customers",
                "🔒 SSL secure payments",
                "📦 Eco-friendly packaging",
                "⚡ Lightning-fast delivery",
                "🎁 Free gifts with every order over ₹10,000",
              ])
              .map((item, i) => (
                <span key={i}>{item}</span>
              ))}
          </div>
        </div>
      </div>
      <LoginModal open={openLogin} onClose={() => setOpenLogin(false)} />
      <CartDrawer open={isCartOpen} onClose={() => setIsCartOpen(false)} />
      <SearchModal open={openSearch} onClose={() => setOpenSearch(false)} />
    </header>
  );
}
