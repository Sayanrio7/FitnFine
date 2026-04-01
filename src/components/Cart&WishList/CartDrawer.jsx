"use client";

import { X, Minus, Plus, Truck } from "lucide-react";
import { useCart } from "../../context/CartContext";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import Image from "next/image";

export default function CartDrawer() {
  const {
    cart,
    removeFromCart,
    updateQty,
    subtotal,
    isCartOpen,
    setIsCartOpen,
  } = useCart();

  const router = useRouter();

  const closeDrawer = () => setIsCartOpen(false);

  /* ✅ Prevent body scroll when drawer opens */
  useEffect(() => {
    if (isCartOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }

    return () => (document.body.style.overflow = "auto");
  }, [isCartOpen]);

  if (!isCartOpen) return null;

  const FREE_SHIPPING = 500;
  const remaining = Math.max(FREE_SHIPPING - subtotal, 0);
  const progress = Math.min((subtotal / FREE_SHIPPING) * 100, 100);

  return (
    <>
      {/* ================= OVERLAY ================= */}
      <div
        onClick={closeDrawer}
        className="
          fixed inset-0 
          bg-black/40 
          backdrop-blur-sm
          z-[999]
          animate-fadeIn
        "
      />

      {/* ================= DRAWER ================= */}
      <div
        className="
          fixed top-0 right-0
          w-[420px] max-w-full
          h-full
          bg-white
          z-[1000]
          flex flex-col
          shadow-2xl
          animate-slideInRight
        "
      >
        {/* ================= HEADER ================= */}
        <div className="flex items-center justify-between px-6 py-5 border-b">
          <h2 className="text-lg font-semibold tracking-widest">
            SHOPPING CART ({cart.length})
          </h2>

          {/* ELITE CLOSE BUTTON */}
          <button
            onClick={closeDrawer}
            className="
              relative w-10 h-10
              flex items-center justify-center
              group cursor-pointer
              rounded-full bg-gray-100
              hover:bg-gray-100
              transition
            "
          >
            {/* Cross → minus animation */}
            <span
              className="
                absolute w-5 h-[2px] bg-black
                rotate-45
                group-hover:rotate-0
                transition-all duration-300
              "
            />
            <span
              className="
                absolute w-5 h-[2px] bg-black
                -rotate-45
                group-hover:rotate-0
                transition-all duration-300
              "
            />
          </button>
        </div>

        {/* ================= CART ITEMS ================= */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">
          {cart.length === 0 && (
            <div className="text-center mt-45">
              <p className="text-gray-500 mb-6">Your cart is empty.</p>

              <button
                onClick={() => {
                  router.push("/shop");
                  closeDrawer();
                }}
                className="
                  border border-black
                  px-6 py-3
                  text-sm tracking-widest
                  hover:bg-black hover:text-white
                  transition cursor-pointer
                "
              >
                CONTINUE SHOPPING
              </button>
            </div>
          )}

          {cart.map((item) => (
            <div key={item.id} className="flex gap-4">
              <Image
                src={item.img}
                alt={`${item.title} - fitness product online India best price`}
                width={80}
                height={96}
                loading="lazy"
                className="w-20 h-24 object-cover bg-gray-100"
              />

              <div className="flex-1">
                <h4 className="font-medium">{item.title}</h4>

                <p className="text-sm text-gray-500 mt-1">
                  ₹ {item.unitPrice.toFixed(2)}
                </p>

                {/* QTY */}
                <div className="flex items-center gap-3 mt-3">
                  <button
                    onClick={() => updateQty(item.id, item.qty - 1)}
                    disabled={item.qty === 1}
                    className="border p-1 disabled:opacity-40 cursor-pointer"
                  >
                    <Minus size={14} />
                  </button>

                  <span>{item.qty}</span>

                  <button
                    onClick={() => updateQty(item.id, item.qty + 1)}
                    className="
                      border p-1
                      hover:bg-black hover:text-white
                      transition
                      cursor-pointer
                    "
                  >
                    <Plus size={14} />
                  </button>

                  <span className="ml-auto font-semibold">
                    ₹ {(item.unitPrice * item.qty).toFixed(2)}
                  </span>
                </div>

                <button
                  onClick={() => removeFromCart(item.id)}
                  className="
                    text-xs underline
                    mt-2
                    text-gray-500
                    hover:text-black cursor-pointer
                  "
                >
                  REMOVE
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* ================= FOOTER ================= */}
        <div className="border-t px-6 py-6 space-y-4 bg-white">
          {/* SUBTOTAL */}
          <div className="flex justify-between font-semibold">
            <span>Subtotal</span>
            <span>₹ {subtotal.toFixed(2)}</span>
          </div>

          {/* FREE SHIPPING */}
          {remaining > 0 ? (
            <>
              <p className="text-sm text-gray-600">
                Spend ₹ {remaining.toFixed(2)} more for FREE shipping 🚚
              </p>

              <div className="h-2 bg-gray-200 rounded overflow-hidden">
                <div
                  style={{ width: `${progress}%` }}
                  className="
                    h-full bg-[#d7ff00]
                    transition-all duration-500
                  "
                />
              </div>
            </>
          ) : (
            <p className="text-green-600 text-sm">
              🎉 You unlocked FREE shipping!
            </p>
          )}

          {/* BUTTONS */}
          <button
            onClick={() => {
              router.push("/cart");
              closeDrawer();
            }}
            className="
              w-full border border-black
              py-3 tracking-widest
              transition cursor-pointer
            "
          >
            VIEW CART
          </button>

          <button
            onClick={() => {
              router.push("/checkout", { state: { fromCart: true } });
              closeDrawer();
            }}
            className="
              w-full bg-black text-white
              py-4 tracking-widest
              hover:scale-[1.02]
              transition cursor-pointer
            "
          >
            CHECK OUT
          </button>
        </div>
      </div>
    </>
  );
}
