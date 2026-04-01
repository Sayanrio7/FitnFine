"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import Image from "next/image";

export default function MyOrders() {
  const router = useRouter();

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const ordersPerPage = 5;

  const [user, setUser] = useState(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("user");
      setUser(saved ? JSON.parse(saved) : null);
    }
  }, []);

  const userId = user?._id;

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        setLoading(true);

        const res = await axios.get(
          `https://fitnfinenode.apdux.online/api/orderById/${userId}`,
        );

        if (res.data?.msg) {
          setOrders(res.data.msg);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    if (userId) {
      fetchOrders();
    }
  }, [userId]);

  // 🔍 Search by Order ID OR Product Name
  const filteredOrders = orders.filter((order) => {
    const orderMatch = order._id.toLowerCase().includes(search.toLowerCase());

    const productMatch = order.items?.some((item) =>
      (item.productName || "").toLowerCase().includes(search.toLowerCase()),
    );

    return orderMatch || productMatch;
  });

  // 📄 Pagination Logic
  const indexOfLast = currentPage * ordersPerPage;
  const indexOfFirst = indexOfLast - ordersPerPage;
  const currentOrders = filteredOrders.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(filteredOrders.length / ordersPerPage);

  if (!user) {
    return (
      <div className="bg-[#0f1115] flex flex-col items-center justify-center text-white gap-4">
        <p>You are not logged in</p>

        <button
          onClick={() => router.push("/auth")}
          className="bg-[#d7ff00] text-black px-6 py-2 rounded font-semibold cursor-pointer"
        >
          Go to Login
        </button>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="bg-[#0f1115] min-h-screen flex items-center justify-center text-white">
        Loading your orders...
      </div>
    );
  }

  return (
    <div className="bg-[#0f1115] min-h-screen text-white py-16 px-6">
      <div className="max-w-6xl mx-auto">
        {/* HEADER */}
        <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-6 mb-10">
          <h1 className="text-4xl font-bold tracking-wide">My Orders</h1>

          <input
            type="text"
            placeholder="Search by Order ID or Product name..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setCurrentPage(1);
            }}
            className="w-full md:w-96 p-3 bg-[#1a1c21] border border-gray-700 rounded text-white focus:outline-none focus:border-[#d7ff00]"
          />
        </div>

        {currentOrders.length === 0 ? (
          <div className="text-center text-gray-400 py-20">
            No orders found.
          </div>
        ) : (
          <>
            <div className="space-y-6">
              {currentOrders.map((order) => {
                const firstItemImage =
                  order.items?.[0]?.product?.singleImage?.split(",")[0] || null;

                const firstProductName =
                  order.items?.[0]?.productName || "Product";

                const moreCount =
                  order.items?.length > 1
                    ? ` + ${order.items.length - 1} more`
                    : "";

                return (
                  <div
                    key={order._id}
                    className="bg-[#1a1c21] border border-gray-700 rounded-xl p-6 hover:shadow-lg hover:shadow-black transition"
                  >
                    <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-6">
                      {/* LEFT */}
                      <div className="flex gap-6 items-center">
                        {firstItemImage && (
                          <div className="w-[120px] h-[120px] bg-[#2a2d33] rounded-md overflow-hidden">
                            <Image
                              src={firstItemImage}
                              alt={`${firstProductName} - ordered fitness product`}
                              width={120}
                              height={120}
                              loading="lazy"
                              className="w-full h-full object-contain"
                            />
                          </div>
                        )}

                        <div>
                          <p className="text-sm opacity-60">Order ID</p>
                          <p className="font-medium">{order._id}</p>

                          <p className="text-gray-400 text-sm mt-1">
                            {new Date(order.createdAt).toLocaleString()}
                          </p>

                          <p className="mt-2 font-medium">
                            {firstProductName}
                            <span className="text-gray-400 text-sm">
                              {moreCount}
                            </span>
                          </p>

                          <p className="mt-1">₹ {order.totalPrice}</p>
                        </div>
                      </div>

                      {/* RIGHT */}
                      <div className="flex flex-col lg:items-end gap-4">
                        <span
                          className={`px-4 py-1 rounded-full text-sm font-medium
                            ${
                              order.orderStatus === "Delivered"
                                ? "bg-green-600/20 text-green-400"
                                : order.orderStatus === "Cancelled"
                                  ? "bg-red-600/20 text-red-400"
                                  : "bg-yellow-500/20 text-yellow-400"
                            }`}
                        >
                          {order.orderStatus}
                        </span>

                        <button
                          onClick={() =>
                            router.push(`/order-details?id=${order._id}`)
                          }
                          className="bg-[#d7ff00] text-black px-6 py-2 font-semibold rounded-md hover:opacity-80 transition cursor-pointer"
                        >
                          View Details
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* PAGINATION */}
            {totalPages > 1 && (
              <div className="flex justify-center gap-4 mt-12">
                <button
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage((prev) => prev - 1)}
                  className="px-4 py-2 bg-[#1a1c21] border border-gray-700 rounded disabled:opacity-40 cursor-pointer"
                >
                  Prev
                </button>

                <span className="px-4 py-2">
                  Page {currentPage} of {totalPages}
                </span>

                <button
                  disabled={currentPage === totalPages}
                  onClick={() => setCurrentPage((prev) => prev + 1)}
                  className="px-4 py-2 bg-[#1a1c21] border border-gray-700 rounded disabled:opacity-40 cursor-pointer"
                >
                  Next
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
