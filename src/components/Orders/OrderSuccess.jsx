"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { CheckCircle } from "lucide-react";
import axios from "axios";

export default function OrderSuccess() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [orderId, setOrderId] = useState(null);

  useEffect(() => {
    setOrderId(searchParams.get("orderId"));
  }, [searchParams]);
  const [loading, setLoading] = useState(false);

  const [userId, setUserId] = useState(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const user = JSON.parse(localStorage.getItem("user") || "{}");
      setUserId(user?._id || null);
    }
  }, []);

  useEffect(() => {
    // If coming from checkout normally → do nothing
    if (orderId) return;

    // If page refreshed → fetch latest order of user
    const fetchLatestOrder = async () => {
      if (!userId) return;

      setLoading(true);

      try {
        const res = await axios.get(
          `https://fitnfinenode.apdux.online/api/orderById/${userId}`,
        );

        // This route returns array of orders
        if (res.data?.msg?.length > 0) {
          setOrderId(res.data.msg[0]._id); // latest order
        }
      } catch (err) {
        console.error("Failed to fetch latest order:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchLatestOrder();
  }, [orderId, userId]);

  const handleViewOrder = () => {
    if (!orderId) return;
    router.push(`/order-details?id=${orderId}`);
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#f6f7fb] px-4">
      <div className="bg-white shadow-lg rounded-2xl p-10 text-center max-w-md w-full">
        <CheckCircle size={60} className="text-green-600 mx-auto mb-6" />

        <h2 className="text-2xl font-bold mb-4">
          Order Placed Successfully 🎉
        </h2>

        {loading ? (
          <p className="text-gray-500 mb-6">Fetching your order...</p>
        ) : orderId ? (
          <p className="text-gray-600 mb-6">
            Order ID: <strong>{orderId}</strong>
          </p>
        ) : (
          <p className="text-red-500 mb-6">Could not retrieve order.</p>
        )}

        <button
          disabled={!orderId}
          onClick={handleViewOrder}
          className="bg-black text-white px-6 py-3 rounded hover:scale-105 transition disabled:opacity-50 cursor-pointer"
        >
          View Order Details
        </button>
      </div>
    </div>
  );
}
