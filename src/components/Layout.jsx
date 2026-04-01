import { Outlet } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";
import MobileBottomBar from "./MobileBottomBar";
import ScrollToTop from "./ScrollToTop";

export default function Layout() {
  return (
    <div className="relative min-h-screen">
      <Header />
      <ScrollToTop />

      <main>
        <Outlet />
      </main>

      {/* 🔥 FORCE VISIBLE BUTTON */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        style={{
          position: "fixed",
          bottom: "100px",
          right: "20px",
          width: "50px",
          height: "50px",
          background: "red",
          zIndex: 999999,
        }}
      >
        TEST
      </button>

      <Footer />
      {!hideMobileBar && <MobileBottomBar />}
    </div>
  );
}
