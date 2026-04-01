"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-hot-toast";
import { useRef } from "react";
// import html2pdf from "html2pdf.js";
import InvoiceTemplate from "../Invoice/InvoiceTemplate";
import Image from "next/image";

export default function OrderDetails({ id }) {
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  const [showExchangeModal, setShowExchangeModal] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [exchangeReason, setExchangeReason] = useState("");
  const [exchangeLoading, setExchangeLoading] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const [showReturnModal, setShowReturnModal] = useState(false);
  const [returnReason, setReturnReason] = useState("");
  const [returnLoading, setReturnLoading] = useState(false);
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [cancelReason, setCancelReason] = useState("");
  const [cancelLoading, setCancelLoading] = useState(false);
  const [showBankModal, setShowBankModal] = useState(false);
  const [refundType, setRefundType] = useState(null);
  const [savedBanks, setSavedBanks] = useState([]);
  const [bankDetails, setBankDetails] = useState({
    accountHolder: "",
    accountNumber: "",
    ifsc: "",
    bankName: "",
    isDefault: true,
  });
  const [bankLoading, setBankLoading] = useState(false);

  const menuRef = useRef();
  const invoiceRef = useRef();

  useEffect(() => {
    fetchOrder();
  }, [id]);

  const downloadInvoice = async () => {
    const element = invoiceRef.current;

    if (!element) return;

    // ✅ dynamic import (client only)
    const html2pdf = (await import("html2pdf.js")).default;

    const opt = {
      margin: 0.5,
      filename: `Invoice_${order._id}.pdf`,
      image: { type: "jpeg", quality: 0.98 },
      html2canvas: { scale: 2 },
      jsPDF: { unit: "in", format: "a4", orientation: "portrait" },
    };

    html2pdf().set(opt).from(element).save();
  };

  const fetchOrder = async () => {
    try {
      const res = await axios.get(
        `https://fitnfinenode.apdux.online/api/specificOrder/${id}`,
      );

      if (!res.data?.msg) return;

      const orderData = res.data.msg;

      const exchangeRes = await axios.get(
        `https://fitnfinenode.apdux.online/api/getExchangeData/${id}`,
      );

      const returnRes = await axios.get(
        `https://fitnfinenode.apdux.online/api/returnDataById/${id}`,
      );

      const bankRes = await axios.get(
        `https://fitnfinenode.apdux.online/api/bank/order/${id}`,
      );

      const exchangeData = exchangeRes.data?.data || [];
      const returnData = returnRes.data?.data || [];
      const selectedBank = bankRes.data?.data || null;

      const updatedItems = orderData.items.map((item) => {
        const exchangeFound = exchangeData.find(
          (ex) => ex.productid === item._id,
        );

        const returnFound = returnData.find(
          (ret) => ret.productId === item._id,
        );

        return {
          ...item,
          exchangeData: exchangeFound || null,
          returnData: returnFound || null,
        };
      });

      setOrder({
        ...orderData,
        items: updatedItems,
        selectedBank, // 🔥 UPDATED
      });
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const fetchUserBanks = async () => {
    try {
      const userId = JSON.parse(localStorage.getItem("user"))._id;

      const res = await axios.get(
        `https://fitnfinenode.apdux.online/api/bank/user/${userId}`,
      );

      setSavedBanks(res.data.data || []);
    } catch (err) {
      console.error(err);
    }
  };

  // CANCEL ORDER
  const handleCancel = async () => {
    if (order.paymentMethod !== "COD") {
      setRefundType("cancel");
      setShowCancelModal(false);
      await fetchUserBanks();
      setShowBankModal(true);
      return;
    }

    await processCancel();
  };

  const processCancel = async () => {
    try {
      setCancelLoading(true);

      await axios.put(
        `https://fitnfinenode.apdux.online/api/orderCancelledByUser/${order._id}`,
        {
          orderStatus: "Cancelled",
          cancelReason: cancelReason || "Cancelled by user",
        },
      );

      toast.success("Order cancelled successfully ✅");

      await fetchOrder();

      setCancelReason("");
      setRefundType(null);
    } catch (err) {
      toast.error("Cancel failed ❌");
    } finally {
      setCancelLoading(false);
    }
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setShowMenu(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // EXCHANGE SINGLE ITEM
  const handleExchange = async () => {
    try {
      setExchangeLoading(true);

      const res = await axios.put(
        `https://fitnfinenode.apdux.online/api/orderExchange/${order._id}`,
        {
          id: selectedItem._id,
          reason: exchangeReason,
        },
      );

      // ✅ Update only selected item
      setOrder((prev) => ({
        ...prev,
        items: prev.items.map((item) =>
          item._id === selectedItem._id
            ? {
                ...item,
                exchangeData: {
                  status: "processing",
                  exchangRequestAt: new Date(),
                },
              }
            : item,
        ),
      }));

      setShowExchangeModal(false);
      setExchangeReason("");
      setSelectedItem(null);
    } catch (err) {
      alert(err.response?.data?.message || "Exchange failed");
    } finally {
      setExchangeLoading(false);
    }
  };

  const handleReturn = async (item) => {
    if (order.paymentMethod !== "COD") {
      setRefundType("return");
      setShowReturnModal(false);
      await fetchUserBanks();
      setShowBankModal(true);
      return;
    }

    await processReturn(item);
  };

  const processReturn = async () => {
    try {
      setReturnLoading(true);

      await axios.post("https://fitnfinenode.apdux.online/api/returnPost", {
        userId: JSON.parse(localStorage.getItem("user"))._id,
        orderId: order._id,
        productId: selectedItem._id,
        reason: returnReason,
      });

      toast.success("Return submitted ✅");

      await fetchOrder(); // 🔥 UPDATED

      setReturnReason("");
      setRefundType(null); // 🔥 UPDATED
    } catch (err) {
      toast.error("Return failed ❌");
    } finally {
      setReturnLoading(false);
    }
  };

  const handleBankSaveAndProceed = async () => {
    try {
      setBankLoading(true);

      const userId = JSON.parse(localStorage.getItem("user"))._id;

      await axios.post("https://fitnfinenode.apdux.online/api/bank/save", {
        userId,
        orderId: order._id,
        ...bankDetails,
      });

      toast.success("Bank details saved ✅");

      setShowBankModal(false);

      if (refundType === "cancel") {
        await processCancel();
      }

      if (refundType === "return") {
        await processReturn();
      }
    } catch (err) {
      toast.error("Bank save failed ❌");
    } finally {
      setBankLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="bg-[#0f1115] min-h-screen flex items-center justify-center text-gray-400">
        Loading order details...
      </div>
    );
  }

  if (!order) {
    return (
      <div className="bg-[#0f1115] min-h-screen flex items-center justify-center text-gray-400">
        Order not found.
      </div>
    );
  }

  const statusColor =
    order.orderStatus === "Delivered"
      ? "bg-green-500"
      : order.orderStatus === "Cancelled"
        ? "bg-red-500"
        : "bg-yellow-500";

  return (
    <div className="bg-[#0f1115] min-h-screen text-white py-8 sm:py-12 md:py-14 px-4 sm:px-6 md:px-10">
      <div className="max-w-6xl mx-auto space-y-10">
        {/* HEADER */}
        <div className="bg-[#1a1c21] rounded-2xl p-5 sm:p-6 md:p-8 border border-gray-700">
          {/* 🔥 TOP ROW (Mobile: title + actions same row) */}
          <div className="flex justify-between items-start gap-4">
            {/* LEFT: Order Info */}
            <div>
              <h1 className="text-lg sm:text-2xl font-bold break-all">
                Order #{order._id}
              </h1>
              <p className="text-gray-400 text-sm mt-1">
                {new Date(order.createdAt).toLocaleString()}
              </p>
            </div>

            {/* RIGHT: Invoice + Menu */}
            <div className="flex items-center gap-2">
              <button
                onClick={downloadInvoice}
                className="bg-[#d7ff00] text-black px-3 sm:px-6 py-2 sm:py-3 rounded-lg text-xs sm:text-base font-semibold hover:scale-105 transition cursor-pointer whitespace-nowrap"
              >
                🧾 <span>Download Invoice</span>
              </button>

              {["Pending", "Processing"].includes(order.orderStatus) &&
                !order.items.some(
                  (item) => item.exchangeData || item.returnData,
                ) && (
                  <div className="relative" ref={menuRef}>
                    <button
                      onClick={() => setShowMenu(!showMenu)}
                      className="text-xl px-2 py-2 hover:bg-[#2a2d33] rounded-lg cursor-pointer"
                    >
                      ⋮
                    </button>

                    {showMenu && (
                      <div className="absolute right-0 top-full mt-2 bg-[#1f2228] border border-gray-700 rounded-lg shadow-lg w-44 z-50">
                        <button
                          onClick={() => {
                            setShowCancelModal(true);
                            setShowMenu(false);
                          }}
                          className="w-full text-center px-4 py-3 hover:bg-[#2a2d33] text-red-400 cursor-pointer"
                        >
                          Cancel Order
                        </button>
                      </div>
                    )}
                  </div>
                )}
            </div>
          </div>

          {/* 🔥 SECOND ROW (Order meta info) */}
          <div className="mt-4">
            <p className="text-sm">Total: ₹ {order.totalPrice}</p>
            <p className="text-sm">Payment: {order.paymentMethod}</p>

            <div
              className={`inline-block mt-4 px-4 py-1 rounded-full text-sm ${statusColor}`}
            >
              {order.orderStatus}
            </div>
          </div>
        </div>

        {/* SHIPPING ADDRESS */}
        {order.shippingDetails && (
          <div className="bg-[#1a1c21] rounded-2xl p-6 border border-gray-700">
            <h2 className="text-lg font-semibold mb-4">📍 Shipping Address</h2>

            <p>{order.shippingDetails.fullName}</p>
            <p>{order.shippingDetails.address}</p>
            <p>
              {order.shippingDetails.city}, {order.shippingDetails.state} -{" "}
              {order.shippingDetails.pincode}
            </p>
            <p>Phone: {order.shippingDetails.phone}</p>
          </div>
        )}

        {/* ITEMS */}
        <div className="bg-[#1a1c21] rounded-2xl p-8 border border-gray-700">
          <h2 className="text-lg font-semibold mb-8">📦 Order Items</h2>

          <div className="space-y-8">
            {order.items.map((item) => {
              const image = item.product?.singleImage
                ? item.product.singleImage.split(",")[0]
                : "/placeholder.png"; // fallback image

              return (
                <div
                  key={item._id}
                  className="flex flex-col md:flex-row justify-between items-center border-b border-gray-700 pb-6 gap-6"
                >
                  {/* LEFT SIDE */}
                  <div className="flex gap-6 items-center w-full md:w-auto">
                    {/* PRODUCT IMAGE */}
                    <div className="w-24 h-24 bg-[#2a2d33] rounded-lg flex items-center justify-center overflow-hidden">
                      <Image
                        src={image}
                        alt={`${item.productName} - ordered fitness product`}
                        width={96}
                        height={96}
                        loading="lazy"
                        className="w-full h-full object-contain"
                      />
                    </div>

                    {/* PRODUCT INFO */}
                    <div>
                      <p className="font-semibold text-lg">
                        {item.productName}
                      </p>

                      <p className="text-gray-400 text-sm">
                        Quantity: {item.quantity}
                      </p>

                      <p className="text-gray-400 text-sm">
                        ₹ {item.salePriceAmount}
                      </p>
                    </div>
                  </div>

                  {/* RIGHT SIDE BUTTONS */}
                  <div className="flex gap-4 items-center">
                    {/* SHOW EXCHANGE BUTTON */}
                    {order.orderStatus === "Delivered" &&
                      !item.exchangeData &&
                      !item.returnData && (
                        <button
                          onClick={() => {
                            setSelectedItem(item);
                            setShowExchangeModal(true);
                          }}
                          className="px-4 py-2 bg-yellow-600 hover:bg-yellow-700 rounded-lg cursor-pointer transition"
                        >
                          Exchange
                        </button>
                      )}

                    {/* SHOW RETURN BUTTON */}
                    {order.orderStatus === "Delivered" &&
                      !item.exchangeData &&
                      !item.returnData && (
                        <button
                          onClick={() => {
                            setSelectedItem(item);
                            setShowReturnModal(true);
                          }}
                          className="px-4 py-2 bg-red-600 hover:bg-red-700 rounded-lg cursor-pointer transition"
                        >
                          Return
                        </button>
                      )}

                    {/* EXCHANGE STATUS DISPLAY */}
                    {item.exchangeData && (
                      <span className="px-4 py-2 bg-blue-600 rounded-lg text-sm">
                        Exchange {item.exchangeData.status}
                      </span>
                    )}

                    {item.returnData && (
                      <span
                        className={`px-4 py-2 rounded-lg text-sm font-medium
    ${
      item.returnData.status === "approved"
        ? "bg-green-600"
        : item.returnData.status === "processing"
          ? "bg-yellow-600"
          : item.returnData.status === "completed"
            ? "bg-blue-600"
            : "bg-red-700"
    }
  `}
                      >
                        Return {item.returnData.status}
                      </span>
                    )}

                    {/* ITEM LEVEL REFUND */}
                    {item.returnData && order.paymentMethod !== "COD" && (
                      <div className="mt-4 bg-[#111827] p-4 rounded-lg text-sm space-y-2 w-full sm:w-auto">
                        <p className="font-semibold text-red-400">
                          💰 Refund Timeline
                        </p>

                        <div className="flex flex-wrap gap-4 sm:gap-6 text-xs">
                          <span className="text-yellow-400">Requested</span>

                          <span
                            className={
                              item.returnData.status === "processing" ||
                              item.returnData.status === "approved"
                                ? "text-green-400"
                                : "text-gray-500"
                            }
                          >
                            Approved
                          </span>
                          <p className="text-gray-400 text-sm mt-4">
                            Refund will be credited within 5-7 business days.
                          </p>
                        </div>
                      </div>
                    )}

                    {item.exchangeData && (
                      <div className="mt-4 bg-[#111827] p-4 rounded-lg text-sm space-y-2 w-full sm:w-auto">
                        <p className="font-semibold text-blue-400">
                          🔄 Exchange Timeline
                        </p>

                        <div className="flex flex-wrap gap-4 sm:gap-6 text-xs">
                          <span
                            className={
                              item.exchangeData.exchangRequestAt
                                ? "text-green-400"
                                : "text-gray-500"
                            }
                          >
                            Requested
                          </span>

                          <span
                            className={
                              item.exchangeData.processingAt
                                ? "text-green-400"
                                : "text-gray-500"
                            }
                          >
                            Processing
                          </span>

                          <span
                            className={
                              item.exchangeData.shippedAt
                                ? "text-green-400"
                                : "text-gray-500"
                            }
                          >
                            Shipped
                          </span>

                          <span
                            className={
                              item.exchangeData.deliveredAt
                                ? "text-green-400"
                                : "text-gray-500"
                            }
                          >
                            Delivered
                          </span>
                        </div>
                      </div>
                    )}

                    {/* ORDER CANCELLED */}
                    {order.orderStatus === "Cancelled" && (
                      <span className="px-4 py-2 bg-red-600 rounded-lg text-sm">
                        Order Cancelled
                      </span>
                    )}
                    {/* REFUND TIMELINE */}
                    {order.orderStatus === "Cancelled" &&
                      order.paymentMethod !== "COD" && (
                        <div className="mt-4 bg-[#111827] p-4 rounded-lg text-sm space-y-2 w-full sm:w-auto">
                          <p className="font-semibold text-red-400">
                            Refund Timeline
                          </p>

                          <div className="flex flex-wrap gap-4 sm:gap-6 text-xs">
                            <span className="text-yellow-400">Cancelled</span>

                            <span
                              className={
                                order.orderStatus === "Cancelled"
                                  ? "text-green-400"
                                  : "text-gray-500"
                              }
                            >
                              Processing
                            </span>

                            <span
                              className={
                                order.refundStatus === "completed"
                                  ? "text-green-400"
                                  : order.refundStatus === "processing"
                                    ? "text-yellow-400"
                                    : "text-gray-500"
                              }
                            >
                              Refunded
                            </span>
                          </div>

                          <p className="text-gray-400 text-sm mt-2">
                            Refund will be credited within 5-7 business days.
                          </p>
                        </div>
                      )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* EXCHANGE MODAL */}
      {showExchangeModal && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 animate-fadeIn2">
          <div className="bg-[#1a1c21] w-[95%] sm:w-full max-w-md rounded-2xl p-5 sm:p-8 border border-gray-700 transform animate-scaleIn">
            <h3 className="text-xl font-semibold mb-6">Request Exchange</h3>

            <select
              value={exchangeReason}
              onChange={(e) => setExchangeReason(e.target.value)}
              className="w-full bg-[#2a2d33] border border-gray-600 rounded-lg p-3 mb-6"
            >
              <option value="">Select reason</option>
              <option>Wrong item received</option>
              <option>Damaged product</option>
              <option>Defective item</option>
              <option>Quality not as expected</option>
            </select>

            <div className="flex justify-end gap-4">
              <button
                onClick={() => setShowExchangeModal(false)}
                className="px-4 py-2 bg-gray-600 rounded-lg cursor-pointer"
              >
                Close
              </button>

              <button
                disabled={!exchangeReason || exchangeLoading}
                onClick={handleExchange}
                className="px-4 py-2 bg-yellow-500 hover:bg-yellow-600 rounded-lg disabled:opacity-50 cursor-pointer"
              >
                {exchangeLoading ? "Processing..." : "Confirm"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* RETURN MODAL */}
      {showReturnModal && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 animate-fadeIn2">
          <div className="bg-[#1a1c21] w-[95%] sm:w-full max-w-md rounded-2xl p-5 sm:p-8 border border-gray-700 transform animate-scaleIn">
            <h3 className="text-xl font-semibold mb-6">Request Return</h3>

            <select
              value={returnReason}
              onChange={(e) => setReturnReason(e.target.value)}
              className="w-full bg-[#2a2d33] border border-gray-600 rounded-lg p-3 mb-6"
            >
              <option value="">Select reason</option>
              <option>Product damaged</option>
              <option>Wrong item delivered</option>
              <option>Not satisfied with quality</option>
              <option>Size issue</option>
            </select>

            <div className="flex justify-end gap-4">
              <button
                onClick={() => setShowReturnModal(false)}
                className="px-4 py-2 bg-gray-600 rounded-lg cursor-pointer"
              >
                Close
              </button>

              <button
                disabled={!returnReason || returnLoading}
                onClick={handleReturn}
                className="px-4 py-2 bg-red-600 hover:bg-red-700 rounded-lg disabled:opacity-50 cursor-pointer"
              >
                {returnLoading ? "Processing..." : "Confirm"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* CANCEL ORDER MODAL */}
      {showCancelModal && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 animate-fadeIn2">
          <div className="bg-[#1a1c21] w-[95%] sm:w-full max-w-md rounded-2xl p-5 sm:p-8 border border-gray-700 transform animate-scaleIn">
            <h3 className="text-xl font-semibold mb-6 text-red-400">
              Cancel Order
            </h3>

            <select
              value={cancelReason}
              onChange={(e) => setCancelReason(e.target.value)}
              className="w-full bg-[#2a2d33] border border-gray-600 rounded-lg p-3 mb-6"
            >
              <option value="">Select reason</option>
              <option>Ordered by mistake</option>
              <option>Found better price elsewhere</option>
              <option>Shipping taking too long</option>
              <option>Changed my mind</option>
            </select>

            <div className="flex justify-end gap-4">
              <button
                onClick={() => setShowCancelModal(false)}
                className="px-4 py-2 bg-gray-600 rounded-lg cursor-pointer"
              >
                Close
              </button>

              <button
                disabled={!cancelReason || cancelLoading}
                onClick={handleCancel}
                className="px-4 py-2 bg-red-600 hover:bg-red-700 rounded-lg disabled:opacity-50 cursor-pointer"
              >
                {cancelLoading ? "Cancelling..." : "Confirm"}
              </button>
            </div>
          </div>
        </div>
      )}

      {showBankModal && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-[#1a1c21] p-6 rounded-xl w-full max-w-md border border-gray-700">
            <h2 className="mb-4 text-lg font-semibold">Enter Bank Details</h2>

            {/* SAVED BANKS */}
            {savedBanks.length > 0 && (
              <div className="mb-4">
                <p className="text-sm text-gray-400 mb-2">Select Saved Bank</p>
                {savedBanks.map((bank) => (
                  <div
                    key={bank._id}
                    onClick={() =>
                      setBankDetails({
                        accountHolder: bank.accountHolder,
                        accountNumber: bank.accountNumber,
                        ifsc: bank.ifsc,
                        bankName: bank.bankName,
                        isDefault: bank.isDefault,
                      })
                    }
                    className="bg-[#2a2d33] p-3 rounded mb-2 cursor-pointer hover:bg-[#33363d]"
                  >
                    <p className="font-medium">{bank.bankName}</p>
                    <p className="text-xs text-gray-400">
                      {bank.accountNumber}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {/* ACCOUNT HOLDER */}
            <input
              type="text"
              placeholder="Account Holder Name"
              value={bankDetails.accountHolder}
              onChange={(e) =>
                setBankDetails({
                  ...bankDetails,
                  accountHolder: e.target.value,
                })
              }
              className="w-full mb-3 p-3 bg-[#2a2d33] rounded border border-gray-600"
            />

            {/* ACCOUNT NUMBER */}
            <input
              type="text"
              placeholder="Account Number"
              value={bankDetails.accountNumber}
              onChange={(e) =>
                setBankDetails({
                  ...bankDetails,
                  accountNumber: e.target.value,
                })
              }
              className="w-full mb-3 p-3 bg-[#2a2d33] rounded border border-gray-600"
            />

            {/* IFSC */}
            <input
              type="text"
              placeholder="IFSC Code"
              value={bankDetails.ifsc}
              onChange={(e) =>
                setBankDetails({ ...bankDetails, ifsc: e.target.value })
              }
              className="w-full mb-3 p-3 bg-[#2a2d33] rounded border border-gray-600"
            />

            {/* BANK NAME */}
            <input
              type="text"
              placeholder="Bank Name"
              value={bankDetails.bankName}
              onChange={(e) =>
                setBankDetails({ ...bankDetails, bankName: e.target.value })
              }
              className="w-full mb-3 p-3 bg-[#2a2d33] rounded border border-gray-600"
            />

            <button
              disabled={bankLoading}
              onClick={handleBankSaveAndProceed}
              className="w-full bg-green-600 hover:bg-green-700 px-4 py-3 rounded font-semibold cursor-pointer"
            >
              {bankLoading ? "Saving..." : "Save & Proceed"}
            </button>
          </div>
        </div>
      )}
      <div style={{ display: "none" }}>
        <InvoiceTemplate ref={invoiceRef} order={order} />
      </div>
    </div>
  );
}
