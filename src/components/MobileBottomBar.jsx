import { useRouter } from "next/navigation";
import { useState } from "react";
import { Home, ShoppingBag, Heart, User, Search } from "lucide-react";
import SearchModal from "./SearchModal";
import { useWishlist } from "../context/WishlistContext";

export default function MobileBottomBar() {
  const router = useRouter();
  const [openSearch, setOpenSearch] = useState(false);
  const { wishlist } = useWishlist();

  return (
    <>
      <div
        className="
      md:hidden
      fixed bottom-0 left-0 right-0
      bg-gray-950 border-t
      z-50
      shadow-[0_-2px_10px_rgba(0,0,0,0.05)]
    "
      >
        <div className="flex justify-around py-3 text-[11px] text-white">
          <NavButton
            icon={<Home size={24} />}
            label="Home"
            onClick={() => router.push("/")}
          />

          <NavButton
            icon={<Search size={24} />}
            label="Search"
            onClick={() => setOpenSearch(true)}
          />

          <NavButton
            icon={<ShoppingBag size={24} />}
            label="Shop"
            onClick={() => router.push("/shop")}
          />

          <button
            onClick={() => router.push("/wishlist")}
            className="relative flex flex-col items-center gap-1 active:scale-90 transition"
          >
            <div className="relative">
              <Heart size={24} />

              {wishlist.length > 0 && (
                <span
                  className="
          absolute -top-2 -right-2
          bg-[#d7ff00] text-black
          text-[10px] font-bold
          px-1.5 py-[1px]
          rounded-full
          min-w-[16px]
          text-center
        "
                >
                  {wishlist.length}
                </span>
              )}
            </div>

            <span>Wishlist</span>
          </button>

          <NavButton
            icon={<User size={24} />}
            label="Account"
            onClick={() => router.push("/auth")}
          />
        </div>
      </div>
      <SearchModal open={openSearch} onClose={() => setOpenSearch(false)} />
    </>
  );
}

function NavButton({ icon, label, onClick }) {
  return (
    <button
      onClick={onClick}
      className="flex flex-col items-center gap-1 active:scale-90 transition"
    >
      {icon}
      <span>{label}</span>
    </button>
  );
}
