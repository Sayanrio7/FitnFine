import { Outlet } from "react-router-dom";
import Header from "../Header";
import Footer from "../Footer";
import MobileBottomBar from "../MobileBottomBar";
import { useEffect, useState } from "react";
import { ArrowUp, ChevronUp } from "lucide-react";
import ScrollToTop from "../ScrollToTop";
import { useLocation } from "react-router-dom";

export default function MainLayout() {
  const [showScroll, setShowScroll] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScroll(window.scrollY > 350);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const location = useLocation();
  const hideMobileBar =
    location.pathname.startsWith("/auth") ||
    location.pathname.startsWith("/forgot-password");

  return (
    <>
      <Header />
      <ScrollToTop />

      <main className="min-h-[calc(100vh-160px)]">
        <Outlet />
      </main>

      {/* ⭐ PREMIUM SCROLL TO TOP BUTTON */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className={`
          fixed right-3 sm:right-4 bottom-23 sm:bottom-10
          w-11 h-11 sm:w-11 sm:h-11
          flex items-center justify-center
          bg-[#d7ff00]
          text-black
          shadow-[0_0_25px_rgba(215,255,0,0.15)]
          backdrop-blur-md
          transition-all duration-500
          hover:scale-110
          hover:shadow-[0_0_35px_rgba(215,255,0,0.25)]
          z-50 cursor-pointer
          ${showScroll ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6 pointer-events-none"}
        `}
      >
        <ArrowUp size={24} className="animate-bounce" />
      </button>

      <Footer />
      {!hideMobileBar && <MobileBottomBar />}
    </>
  );
}
