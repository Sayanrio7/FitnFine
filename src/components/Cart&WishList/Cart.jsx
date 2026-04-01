"use client";

import { X, Minus, Plus } from "lucide-react";
import { useCart } from "../../context/CartContext";
import { useRouter } from "next/navigation";
import Image from "next/image";

export default function Cart() {
  const { cart, removeFromCart, updateQty } = useCart();

  const subtotal = cart.reduce(
    (sum, item) => sum + item.unitPrice * item.qty,
    0,
  );

  const router = useRouter();

  return (
    <div className="bg-[#0f1115] min-h-screen">
      {/* HEADER */}
      <div className="bg-[#21242b86] text-gray-200 border-b-0">
        <div className="max-w-[1200px] mx-auto px-2 py-12">
          <h1 className="text-3xl md:text-4xl font-extrabold text-white text-center">
            SHOPPING CART
          </h1>
        </div>
      </div>

      {/* CONTENT */}
      <div className="max-w-[1200px] mx-auto px-6 py-16">
        {cart.length === 0 ? (
          <div className="bg-[#0f1115] rounded-sm p-16 text-center">
            <p className="text-xl text-white mb-6">
              Your cart is currently empty.
            </p>
            <button
              onClick={() => window.history.back()}
              className="border border-white text-white px-10 py-4 text-sm tracking-widest hover:bg-black hover:text-white transition cursor-pointer"
            >
              RETURN TO SHOP
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_420px] gap-12">
            {/* CART ITEMS */}
            <div className="space-y-6">
              {cart.map((item) => {
                const lineTotal = item.unitPrice * item.qty;

                return (
                  <div
                    key={item.id}
                    className="bg-[#0f1115] rounded-sm border border-white p-6 flex flex-col sm:flex-row gap-6 items-center"
                  >
                    {/* IMAGE */}
                    <Image
                      src={item.img}
                      alt={`${item.title} - buy fitness product online in India at best price`}
                      width={160}
                      height={160}
                      loading="lazy"
                      sizes="(max-width: 768px) 100vw, 160px"
                      className="w-full sm:w-[160px] h-full object-cover rounded bg-gray-200 transition-transform duration-300 hover:scale-105"
                    />

                    {/* INFO */}
                    <div className="flex-1 w-full">
                      <div className="flex justify-between items-start">
                        <h3 className="font-semibold text-lg text-white">
                          {item.title}
                        </h3>

                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="text-white hover:text-[#d7ff00] cursor-pointer"
                        >
                          <X />
                        </button>
                      </div>

                      <p className="text-sm text-gray-300 mt-1">
                        ₹ {item.unitPrice.toFixed(2)} each
                      </p>

                      {/* QTY + TOTAL */}
                      <div className="flex items-center justify-between mt-5">
                        {/* QTY CONTROL */}
                        <div className="flex items-center border rounded">
                          <button
                            disabled={item.qty === 1}
                            onClick={() => updateQty(item.id, item.qty - 1)}
                            className={`px-3 py-2 ${
                              item.qty === 1
                                ? "bg-black text-white cursor-not-allowed"
                                : "bg-black text-white cursor-pointer"
                            }`}
                          >
                            <Minus size={14} />
                          </button>

                          <span className="px-4 text-sm font-medium text-white">
                            {item.qty}
                          </span>

                          <button
                            onClick={() => updateQty(item.id, item.qty + 1)}
                            className="px-3 py-2 bg-black text-white cursor-pointer"
                          >
                            <Plus size={14} />
                          </button>
                        </div>

                        {/* LINE TOTAL */}
                        <p className="font-semibold text-lg text-white">
                          ₹ {lineTotal.toFixed(2)}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* SUMMARY */}
            <div className="bg-[#0f1115] rounded-sm border border-white p-8 h-fit sticky top-28 shadow-sm">
              <h2 className="text-xl font-semibold tracking-wide mb-8 text-white">
                CART TOTALS
              </h2>

              <div className="flex justify-between mb-4 text-sm">
                <span className="text-gray-100">Subtotal</span>
                <span className="font-medium text-gray-100">
                  ₹ {subtotal.toFixed(2)}
                </span>
              </div>

              <div className="flex justify-between mb-6 text-sm text-gray-100">
                <span>Shipping</span>
                <span>Calculated at checkout</span>
              </div>

              <div className="flex justify-between text-lg font-semibold border-t pt-5 mb-8 text-white">
                <span>Total</span>
                <span>₹ {subtotal.toFixed(2)}</span>
              </div>

              <button
                onClick={() => {
                  router.push("/checkout?fromCart=true");
                }}
                className="w-full bg-black text-white py-4 tracking-widest hover:bg-[#d7ff00] hover:text-black transition cursor-pointer"
              >
                PROCEED TO CHECKOUT
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
