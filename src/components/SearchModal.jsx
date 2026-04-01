"use client";

import { useState, useEffect } from "react";
import { Search, X } from "lucide-react";
import { useRouter } from "next/navigation";
import useProducts from "../hooks/useProducts";
import Image from "next/image";

export default function SearchModal({ open, onClose }) {
  const router = useRouter();
  const { products: allProducts } = useProducts();

  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);

  const [user, setUser] = useState(null);

  useEffect(() => {
    const saved = localStorage.getItem("user");
    if (saved) {
      setUser(JSON.parse(saved));
    }
  }, []);

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      return;
    }

    const filtered = allProducts.filter((p) =>
      p.title.toLowerCase().includes(query.toLowerCase()),
    );

    setResults(filtered);
  }, [query]);

  /* ================= ESC CLOSE ================= */

  useEffect(() => {
    const esc = (e) => e.key === "Escape" && onClose();
    if (open) window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[99999] flex items-start justify-center pt-20 px-4">
      {/* BACKDROP */}
      <div
        onClick={onClose}
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
      />

      {/* MODAL */}
      <div
        className="
          relative
          w-full max-w-3xl
          bg-[#15171c]
          border border-white/10
          rounded-2xl
          shadow-2xl
          overflow-hidden
          animate-fade-in
        "
      >
        {/* SEARCH BAR */}
        <div className="flex items-center gap-3 p-4 border-b border-white/10">
          <Search className="text-gray-400" size={18} />

          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by Product name..."
            className="
              flex-1
              bg-transparent
              outline-none
              text-white
              placeholder:text-gray-500
            "
          />

          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition cursor-pointer"
          >
            <X size={20} />
          </button>
        </div>

        {/* RESULTS */}
        <div className="max-h-[420px] overflow-y-auto">
          {query && results.length === 0 && (
            <p className="text-center text-gray-500 py-10">No products found</p>
          )}

          {results.map((item) => (
            <div
              key={item.id}
              onClick={() => {
                router.push(`/product/${item.id}`);
                onClose();
              }}
              className="
                flex items-center gap-4
                px-5 py-4
                border-b border-white/5
                hover:bg-[#0f1115]
                transition
                cursor-pointer
              "
            >
              <Image
                src={item.img}
                alt={`${item.title} - fitness product search result`}
                width={56}
                height={56}
                loading="lazy"
                className="w-14 h-14 object-contain"
              />

              <div className="flex-1">
                <p className="text-sm text-gray-400">{item.cat}</p>
                <h4 className="text-white font-medium">{item.title}</h4>
              </div>

              <span className="text-[#d7ff00] font-semibold">
                ₹ {item.unitPrice}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
