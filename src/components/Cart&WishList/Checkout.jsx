"use client";

import { useEffect, useState } from "react";
import { useCart } from "../../context/CartContext";
import { Check, Truck, CreditCard, Eye, ShieldCheck, Lock } from "lucide-react";
import { useSearchParams } from "next/navigation";
import axios from "axios";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import Image from "next/image";

export default function PremiumCheckout() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const saved = localStorage.getItem("user");
    if (saved) {
      setUser(JSON.parse(saved));
    }
  }, []);
  const userId = user?._id;

  const router = useRouter();

  const [addresses, setAddresses] = useState([]);
  const [selectedAddress, setSelectedAddress] = useState(null);
  const [showNewForm, setShowNewForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState(null);
  const [placing, setPlacing] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    address: "",
    street: "",
    city: "",
    state: "",
    pincode: "",
    country: "",
    default: false,
  });

  const [errors, setErrors] = useState({});
  const [isEditing, setIsEditing] = useState(false);

  const validateForm = () => {
    const newErrors = {};

    Object.entries(formData).forEach(([key, value]) => {
      if (key === "default") return;

      if (!String(value).trim()) {
        newErrors[key] = "This field is required";
      }
    });

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const fetchAddress = async () => {
    if (!userId) return;

    try {
      const res = await axios.get(
        `https://fitnfinenode.apdux.online/api/address/${userId}`,
      );

      if (res.data.success && Array.isArray(res.data.data)) {
        const addressList = res.data.data;
        setAddresses(addressList);

        const defaultAddr =
          addressList.find((a) => a.default) || addressList[0] || null;

        setSelectedAddress(defaultAddr);
      } else {
        setAddresses([]);
        setSelectedAddress(null);
      }
    } catch (err) {
      console.error("Address fetch error:", err);
      setAddresses([]);
      setSelectedAddress(null);
    }
  };

  useEffect(() => {
    fetchAddress();
  }, [userId]);

  const handleSaveAddress = async () => {
    if (!validateForm()) {
      toast.error("Please fill all required fields");
      return;
    }

    try {
      if (editingId) {
        await axios.put(
          `https://fitnfinenode.apdux.online/api/address/update/${editingId}`,
          { ...formData, user: userId },
        );

        toast.success("Address updated successfully");
      } else {
        await axios.post(
          "https://fitnfinenode.apdux.online/api/address/create",
          { ...formData, user: userId },
        );

        toast.success("Address added successfully");
      }

      setShowNewForm(false);
      setEditingId(null);

      setFormData({
        name: "",
        phone: "",
        address: "",
        street: "",
        city: "",
        state: "",
        pincode: "",
        country: "",
        default: false,
      });

      await fetchAddress();
    } catch (err) {
      console.error(err);
      toast.error("Failed to save address");
    }
  };

  const handleDeleteAddress = async (id) => {
    try {
      await axios.delete(
        `https://fitnfinenode.apdux.online/api/address/delete/${id}`,
      );

      toast.success("Address deleted successfully");
      await fetchAddress();
    } catch (err) {
      console.error(err);
      toast.error("Failed to delete address");
    }
  };

  const handleSetDefault = async (addr) => {
    try {
      await axios.put(
        `https://fitnfinenode.apdux.online/api/address/update/${addr._id}`,
        {
          ...addr,
          default: true,
          user: userId,
        },
      );

      toast.success("Default address updated");
      await fetchAddress();
    } catch (err) {
      console.error(err);
      toast.error("Failed to update default address");
    }
  };

  const handleEditAddress = (addr) => {
    setEditingId(addr._id);
    setFormData({
      name: addr.name,
      phone: addr.phone,
      address: addr.address,
      street: addr.street,
      city: addr.city,
      state: addr.state,
      pincode: addr.pincode,
      country: addr.country,
      default: addr.default,
    });
    setShowNewForm(true);
  };

  const { cart, buyNowItem, clearBuyNow, clearCart } = useCart();
  const searchParams = useSearchParams();
  const isFromCart = searchParams.get("fromCart") === "true";
  const checkoutItems =
    isFromCart || !buyNowItem
      ? Array.isArray(cart)
        ? cart
        : []
      : [buyNowItem];

  const checkoutSubtotal = Array.isArray(checkoutItems)
    ? checkoutItems.reduce((sum, item) => sum + item.unitPrice * item.qty, 0)
    : 0;

  // useEffect(() => {
  //   return () => clearBuyNow();
  // }, [clearBuyNow]);

  const handleReviewOrder = () => {
    if (!paymentMethod) {
      toast.error("Please select payment method");
      return;
    }

    next();
  };

  const [step, setStep] = useState(1);

  // ✅ COUPON STATES
  const [coupon, setCoupon] = useState("");
  const [discount, setDiscount] = useState(0);
  const [couponError, setCouponError] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [showCoupons, setShowCoupons] = useState(false);
  const [availableCoupons, setAvailableCoupons] = useState([]);

  const shipping = checkoutSubtotal > 500 ? 0 : 40;
  const total = checkoutSubtotal + shipping - discount;

  const loadRazorpayScript = () => {
    return new Promise((resolve) => {
      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };

  const next = () => setStep((prev) => prev + 1);
  const back = () => setStep((prev) => prev - 1);

  const removeCoupon = () => {
    setCoupon("");
    setAppliedCoupon(null);
    setDiscount(0);
    setCouponError("");

    localStorage.removeItem("appliedCoupon");

    toast.success("Coupon removed");
  };

  const fetchCoupons = async () => {
    try {
      const res = await axios.get(
        "https://fitnfinenode.apdux.online/api/promo-retrieve",
      );

      setAvailableCoupons(res.data?.data || []);
    } catch (err) {
      console.error(err);
    }
  };

  // ✅ COUPON ENGINE
  const applyCoupon = async (codeInput) => {
    const code = String(codeInput || coupon || "")
      .trim()
      .toUpperCase();

    if (!code) {
      setCouponError("Enter coupon code");
      return;
    }

    try {
      // 1️⃣ fetch all promo codes
      const res = await axios.get(
        "https://fitnfinenode.apdux.online/api/promo-retrieve",
      );

      const promos = res.data?.data || [];

      const promo = promos.find(
        (p) => String(p.code_name).trim().toUpperCase() === code,
      );

      if (!promo) {
        setDiscount(0);
        setCouponError("Invalid promo code");
        return;
      }

      // 2️⃣ check date validity
      const now = new Date();
      const start = new Date(promo.start_date);
      const end = new Date(promo.end_date);

      if (now < start || now > end) {
        setDiscount(0);
        setCouponError("Promo expired or not active");
        return;
      }

      // 3️⃣ minimum purchase validation
      if (checkoutSubtotal < promo.minimum_purchase_amount) {
        setDiscount(0);
        setCouponError(
          `Minimum purchase ₹${promo.minimum_purchase_amount} required`,
        );
        return;
      }

      // 4️⃣ check user usage
      const usageRes = await axios.post(
        "https://fitnfinenode.apdux.online/api/promousage-retrieveuser",
        {
          userid: userId,
          promo_code_name: code,
        },
      );

      const used = usageRes.data?.data?.length || 0;

      if (used >= promo.use_time) {
        setDiscount(0);
        setCouponError("Promo usage limit reached");
        return;
      }

      // 5️⃣ calculate discount
      let discountAmount = 0;

      if (promo.discount_type === "Percentage") {
        const percent = Number(promo.discount_percentage || 0);
        discountAmount = (checkoutSubtotal * percent) / 100;
      }

      if (promo.discount_type === "Fixed Amount") {
        discountAmount = Number(promo.discount_amount || 0);
      }

      discountAmount = Math.min(discountAmount, checkoutSubtotal);

      setDiscount(discountAmount);
      setAppliedCoupon(code);

      localStorage.setItem(
        "appliedCoupon",
        JSON.stringify({
          code,
          discount: discountAmount,
          subtotal: checkoutSubtotal,
        }),
      );
      setCouponError("");

      toast.success("Promo applied successfully 🎉");
    } catch (err) {
      console.error(err);
      setCouponError("Failed to apply coupon");
    }
  };

  const handlePlaceOrder = async () => {
    if (!selectedAddress) {
      toast.error("Please select an address");
      return;
    }

    if (!paymentMethod) {
      toast.error("Please select payment method");
      return;
    }

    if (!checkoutItems.length) {
      toast.error("Cart is empty");
      return;
    }

    try {
      setPlacing(true);

      // =============================
      // 🟡 RAZORPAY FLOW
      // =============================
      if (paymentMethod === "UPI/CARD") {
        const isLoaded = await loadRazorpayScript();

        if (!isLoaded) {
          toast.error("Razorpay failed to load");
          return;
        }

        // 👉 Create order from YOUR backend
        const orderRes = await axios.post(
          "https://fitnfinenode.apdux.online/api/razorpay/create-order",
          {
            amount: total,
            currency: "INR",
          },
        );

        console.log("ORDER RESPONSE:", orderRes.data);

        const orderData = orderRes.data; // ✅ FIXED

        const options = {
          key: "rzp_test_S2rQEzB98OTe96",
          amount: orderData.amount,
          currency: orderData.currency,
          order_id: orderData.id,

          name: "FitnFine",
          description: "Order Payment",

          handler: async function (response) {
            try {
              const verifyRes = await axios.post(
                "https://fitnfinenode.apdux.online/api/payment-verification",
                {
                  payment_id: response.razorpay_payment_id,
                  order_id: response.razorpay_order_id,
                  signature: response.razorpay_signature,

                  userId,
                  email: user.email,

                  items: JSON.stringify(
                    checkoutItems.map((item) => ({
                      product: item.id,
                      productId: item.id,
                      productName: item.title,
                      quantity: item.qty,
                      salePriceAmount: item.unitPrice,
                    })),
                  ),
                },
              );

              if (verifyRes.status === 200) {
                toast.success("Payment successful 🎉");

                clearCart();
                clearBuyNow?.();

                router.push("/order-success");
              } else {
                toast.error("Payment verification failed ❌");
              }
            } catch (err) {
              console.error(err);
              toast.error("Payment failed");
            }
          },

          prefill: {
            name: user?.name,
            email: user?.email,
          },

          theme: {
            color: "#22c55e",
          },
        };

        const rzp = new window.Razorpay(options);
        rzp.open();
        rzp.on("payment.failed", function () {
          toast.error("Payment failed");
        });

        setPlacing(false);
        return;
      }

      // =============================
      // 🟢 COD FLOW (unchanged)
      // =============================
      await placeOrderAfterPayment(null);
    } catch (err) {
      console.error(err);
      toast.error("Failed to place order");
      setPlacing(false);
    }
  };

  const placeOrderAfterPayment = async (paymentId) => {
    try {
      const orderPayload = {
        userId,
        email: user.email,

        items: checkoutItems.map((item) => ({
          product: item.id,
          productId: item.id,
          productName: item.title,
          quantity: item.qty,
          salePriceAmount: item.unitPrice,
        })),

        shippingDetails: selectedAddress._id,
        totalPrice: total,
        buyNow: !isFromCart,
        paymentMethod,
        paymentId, // 🔥 optional but useful
      };

      const res = await axios.post(
        "https://fitnfinenode.apdux.online/api/placeorder",
        orderPayload,
      );

      if (!res.data.success) {
        throw new Error("Order failed");
      }

      const createdOrderId =
        res.data.order?._id || res.data.data?._id || res.data.orderId;

      // ✅ Save coupon usage
      if (coupon && discount > 0) {
        await axios.post(
          "https://fitnfinenode.apdux.online/api/promousage-create",
          {
            userid: userId,
            promo_code_name: coupon.toUpperCase(),
          },
        );
      }

      toast.success("Order placed successfully 🎉");

      clearCart();
      clearBuyNow?.();

      router.push(`/order-success?orderId=${createdOrderId}`);
    } catch (err) {
      console.error(err);
      toast.error("Order failed after payment");
    } finally {
      setPlacing(false);
    }
  };

  useEffect(() => {
    const savedCoupon = localStorage.getItem("appliedCoupon");

    if (!savedCoupon) return;

    try {
      const parsed = JSON.parse(savedCoupon);

      if (
        parsed?.code &&
        typeof parsed.discount === "number" &&
        parsed?.subtotal === checkoutSubtotal
      ) {
        setCoupon(parsed.code);
        setAppliedCoupon(parsed.code);
        setDiscount(parsed.discount);
      }
    } catch (err) {
      console.warn("Invalid coupon storage");
    }
  }, [checkoutSubtotal]);

  return (
    <div className="bg-[#f6f7fb] min-h-screen">
      {/* HEADER */}
      <div className="bg-white border-b">
        <div
          className="
  max-w-[1500px] mx-auto
  px-4 sm:px-6
  py-10 sm:py-14
  grid
  lg:grid-cols-[1fr_420px]
  gap-8 lg:gap-14
"
        >
          {/* TOP ROW */}
          <div className="flex flex-col gap-6">
            {/* TITLE */}
            <h1 className="text-3xl sm:text-3xl md:text-4xl font-bold tracking-tight">
              Checkout
            </h1>

            {/* TRUST BADGES */}
            <div className="flex flex-wrap gap-3 sm:gap-5 text-xs sm:text-sm text-gray-600">
              <div className="flex items-center gap-2 bg-gray-50 px-3 py-2 rounded-md">
                <Lock size={16} className="text-green-600" />
                <span>Secure checkout</span>
              </div>

              <div className="flex items-center gap-2 bg-gray-50 px-3 py-2 rounded-md">
                <Truck size={16} className="text-blue-600" />
                <span>Fast delivery</span>
              </div>

              <div className="flex items-center gap-2 bg-gray-50 px-3 py-2 rounded-md">
                <ShieldCheck size={16} className="text-purple-600" />
                <span>Buyer protection</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ================= STEP BAR ================= */}

      <div className="max-w-[900px] mx-auto mt-10 sm:mt-12 px-10 sm:px-6">
        <div className="flex items-center justify-between relative">
          {/* PROGRESS LINE */}
          <div className="absolute top-5 left-0 w-full h-[5px] bg-gray-200">
            <div
              className="h-full bg-green-500 transition-all duration-500"
              style={{
                width: step === 1 ? "0%" : step === 2 ? "50%" : "100%",
              }}
            />
          </div>

          {["Shipping", "Payment", "Preview"].map((label, i) => (
            <div key={i} className="flex flex-col items-center z-10">
              <div
                className={`
                  w-12 h-12 rounded-full
                  flex items-center justify-center
                  text-sm font-semibold
                  transition-all duration-300
                  ${
                    step > i + 1
                      ? "bg-green-500 text-white scale-110"
                      : step === i + 1
                        ? "bg-black text-white scale-110"
                        : "bg-gray-300"
                  }
                `}
              >
                {step > i + 1 ? <Check size={16} /> : i + 1}
              </div>

              <span className="text-xs sm:text-sm mt-2 text-gray-600 text-center">
                {label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* ================= GRID ================= */}

      <div
        className="
    max-w-[1500px] mx-auto
    px-4 sm:px-6
    py-10 sm:py-14

    grid
    grid-cols-1
    lg:grid-cols-[minmax(0,1fr)_420px]

    gap-8 lg:gap-14
    items-start
  "
      >
        {/* LEFT SIDE */}
        <div className="space-y-8">
          {/* STEP 1 — SHIPPING */}
          {step === 1 && (
            <div className="premiumCard">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold">Select Address</h2>

                <button
                  onClick={() => setShowNewForm(!showNewForm)}
                  className="text-md bg-black text-white px-4 py-2.5 cursor-pointer"
                >
                  + Add Address
                </button>
              </div>

              {/* SAVED ADDRESSES */}
              <div className="space-y-5">
                {addresses.length === 0 && (
                  <div className="border border-dashed border-gray-300 p-6 text-center text-gray-500 rounded-lg">
                    No saved addresses found. Please add a new address.
                  </div>
                )}

                {addresses.map((addr) => {
                  const isSelected = selectedAddress?._id === addr._id;

                  return (
                    <div
                      key={addr._id}
                      className={`relative border rounded-xl p-5 transition-all duration-300 shadow-sm hover:shadow-md ${
                        isSelected
                          ? "border-black bg-gray-50"
                          : "border-gray-200 bg-white"
                      }`}
                    >
                      {/* DEFAULT BADGE */}
                      {addr.default && (
                        <span className="absolute top-3 right-3 text-xs bg-green-600 text-white px-2 py-1 rounded">
                          Default
                        </span>
                      )}

                      {/* ADDRESS CLICK AREA */}
                      <div
                        onClick={() => setSelectedAddress(addr)}
                        className="cursor-pointer space-y-1"
                      >
                        <p className="font-semibold text-lg">{addr.name}</p>

                        <p className="text-sm text-gray-600">
                          {addr.address}, {addr.street}
                        </p>

                        <p className="text-sm text-gray-600">
                          {addr.city}, {addr.state}, {addr.country} –{" "}
                          {addr.pincode}
                        </p>

                        <p className="text-sm text-gray-500">📞 {addr.phone}</p>
                      </div>

                      {/* ACTION BUTTONS */}
                      <div className="flex flex-wrap gap-4 mt-4 text-sm">
                        {!addr.default && (
                          <button
                            onClick={() => handleSetDefault(addr)}
                            className="text-green-600 hover:underline cursor-pointer"
                          >
                            Set as Default
                          </button>
                        )}

                        <button
                          onClick={() => handleEditAddress(addr)}
                          className="text-blue-600 hover:underline cursor-pointer"
                        >
                          Edit
                        </button>

                        <button
                          onClick={() => handleDeleteAddress(addr._id)}
                          className="text-red-600 hover:underline cursor-pointer"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* NEW ADDRESS FORM */}
              <div
                className={`overflow-hidden transition-all duration-500 ${
                  showNewForm
                    ? "max-h-[1000px] opacity-100 mt-6"
                    : "max-h-0 opacity-0"
                }`}
              >
                <div className="space-y-4">
                  <input
                    placeholder="Full Name*"
                    className="premiumInput"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                  />

                  <input
                    placeholder="Phone*"
                    className="premiumInput"
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({ ...formData, phone: e.target.value })
                    }
                  />

                  <input
                    placeholder="Address*"
                    className="premiumInput"
                    value={formData.address}
                    onChange={(e) =>
                      setFormData({ ...formData, address: e.target.value })
                    }
                  />

                  <input
                    placeholder="Street*"
                    className="premiumInput"
                    value={formData.street}
                    onChange={(e) =>
                      setFormData({ ...formData, street: e.target.value })
                    }
                  />

                  <input
                    placeholder="City*"
                    className="premiumInput"
                    value={formData.city}
                    onChange={(e) =>
                      setFormData({ ...formData, city: e.target.value })
                    }
                  />

                  <input
                    placeholder="State*"
                    className="premiumInput"
                    value={formData.state}
                    onChange={(e) =>
                      setFormData({ ...formData, state: e.target.value })
                    }
                  />

                  <input
                    placeholder="Pincode*"
                    className="premiumInput"
                    value={formData.pincode}
                    onChange={(e) =>
                      setFormData({ ...formData, pincode: e.target.value })
                    }
                  />

                  <input
                    placeholder="Country*"
                    className="premiumInput"
                    value={formData.country}
                    onChange={(e) =>
                      setFormData({ ...formData, country: e.target.value })
                    }
                  />

                  <button
                    onClick={handleSaveAddress}
                    className="premiumBtn w-full"
                  >
                    {editingId ? "Update Address" : "Save Address"}
                  </button>
                </div>
              </div>

              <button
                disabled={!selectedAddress}
                onClick={next}
                className="premiumBtn mt-8 cursor-pointer"
              >
                Continue to Payment →
              </button>
            </div>
          )}

          {/* STEP 2 — PAYMENT */}
          {step === 2 && (
            <div className="premiumCard">
              <div className="flex items-center gap-3 mb-6">
                <CreditCard />
                <h2 className="text-xl font-semibold">Payment Method</h2>
              </div>

              <div className="space-y-4">
                <label className="paymentOption">
                  <input
                    type="radio"
                    name="pay"
                    value="UPI/CARD"
                    checked={paymentMethod === "UPI/CARD"}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                  />
                  UPI / CARD
                </label>

                <label className="paymentOption">
                  <input
                    type="radio"
                    name="pay"
                    value="COD"
                    checked={paymentMethod === "COD"}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                  />
                  Cash on Delivery
                </label>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 mt-8">
                <button onClick={back} className="premiumBtn cursor-pointer">
                  ← Back
                </button>

                <button
                  onClick={handleReviewOrder}
                  className="premiumBtn cursor-pointer"
                >
                  Review Order →
                </button>
              </div>
            </div>
          )}

          {/* STEP 3 — REVIEW */}
          {step === 3 && (
            <div className="premiumCard">
              <div className="flex items-center gap-3 mb-6">
                <Eye />
                <h2 className="text-xl font-semibold">Review Order</h2>
              </div>

              <div className="space-y-4">
                {checkoutItems.map((item) => (
                  <div
                    key={item.id}
                    className="
    flex gap-3 sm:gap-4
    border-b pb-4
    items-center
  "
                  >
                    <Image
                      src={item.img}
                      alt={`${item.title} - fitness product online India`}
                      width={64}
                      height={80}
                      loading="lazy"
                      className="w-14 h-18 sm:w-16 sm:h-20 object-cover"
                    />

                    <div className="flex-1">
                      <p className="font-medium">{item.title}</p>
                      <p className="text-sm text-gray-500">Qty: {item.qty}</p>
                    </div>
                    <p className="font-semibold">
                      ₹ {(item.unitPrice * item.qty).toFixed(2)}
                    </p>
                  </div>
                ))}
              </div>
              <div className="flex gap-4 mt-8">
                <button
                  onClick={back}
                  className="premiumBtn mt-8 cursor-pointer"
                >
                  ← Back
                </button>

                <button
                  type="button"
                  disabled={placing}
                  onClick={handlePlaceOrder}
                  className="premiumBtn mt-8"
                >
                  {placing ? "Placing..." : "PLACE ORDER"}
                </button>
              </div>
            </div>
          )}
        </div>

        {/* RIGHT — SUMMARY */}
        <div
          className="
    premiumCard
    h-fit
    w-full

    mt-6 lg:mt-0

    lg:sticky lg:top-28

    rounded-xl
    shadow-sm
  "
        >
          <h2 className="text-xl font-semibold mb-6">Order Summary</h2>

          {/* COUPON */}
          <div className="flex flex-col sm:flex-row gap-2 mb-6">
            <input
              value={coupon}
              disabled={appliedCoupon}
              onChange={(e) => setCoupon(e.target.value)}
              placeholder="Coupon code"
              className="flex-1 border px-4 py-2 outline-none focus:border-black"
            />

            <button
              onClick={() => applyCoupon()}
              disabled={discount > 0}
              className="bg-black text-white px-5 py-2.5 hover:scale-105 transition cursor-pointer disabled:opacity-50"
            >
              Apply
            </button>
          </div>

          <button
            onClick={() => {
              fetchCoupons();
              setShowCoupons(!showCoupons);
            }}
            className="text-sm text-blue-600 hover:underline cursor-pointer py-2"
          >
            View available coupons
          </button>

          {couponError && (
            <p className="text-red-500 text-sm mb-4">{couponError}</p>
          )}

          {appliedCoupon && (
            <div className="bg-green-50 border border-green-300 p-3 rounded mb-4 flex justify-between items-center">
              <div>
                <p className="text-green-700 font-medium">
                  Coupon <span className="font-bold">{appliedCoupon}</span>{" "}
                  applied
                </p>

                <p className="text-green-600 text-sm">
                  Discount: ₹ {discount.toFixed(2)}
                </p>
              </div>

              <button
                onClick={removeCoupon}
                className="text-red-500 text-sm hover:underline cursor-pointer"
              >
                Remove
              </button>
            </div>
          )}

          {/* TOTALS */}
          <div className="space-y-3 text-sm">
            <Row label="Subtotal" value={`₹ ${checkoutSubtotal.toFixed(2)}`} />

            <Row
              label="Shipping"
              value={shipping === 0 ? "Free 🎉" : `₹ ${shipping}`}
            />

            {discount > 0 && (
              <Row
                label="Discount"
                value={`- ₹ ${discount.toFixed(2)}`}
                green
              />
            )}

            <div className="flex justify-between text-lg font-bold border-t pt-4">
              <span>Total</span>
              <span>₹ {total.toFixed(2)}</span>
            </div>
          </div>

          <p className="text-xs text-gray-500 mt-6">
            🔒 All transactions are secure and encrypted.
          </p>
        </div>
      </div>
      {showCoupons && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          {/* MODAL */}
          <div className="bg-white w-[520px] max-h-[600px] rounded-xl shadow-xl overflow-hidden">
            {/* HEADER */}
            <div className="flex justify-between items-center px-6 py-4 border-b">
              <h3 className="font-semibold text-xl">Available Coupons</h3>

              <button
                onClick={() => setShowCoupons(false)}
                className="text-gray-500 hover:text-black text-xl cursor-pointer"
              >
                ✕
              </button>
            </div>

            {/* COUPON LIST */}
            <div className="px-6 py-5 max-h-[500px] overflow-y-auto space-y-4">
              {availableCoupons.length === 0 && (
                <p className="text-sm text-gray-500 text-center">
                  No coupons available
                </p>
              )}

              {availableCoupons.map((c) => {
                const isApplied = appliedCoupon === c.code_name;

                return (
                  <div
                    key={c._id}
                    className={`border rounded-lg p-4 flex justify-between items-center transition
              ${isApplied ? "border-green-500 bg-green-50" : "hover:border-black"}`}
                  >
                    <div className="space-y-1">
                      <p className="font-semibold text-sm">{c.code_name}</p>

                      {c.discount_type === "Percentage" && (
                        <p className="text-sm text-gray-600">
                          {c.discount_percentage}% OFF
                        </p>
                      )}

                      {c.discount_type === "Fixed Amount" && (
                        <p className="text-sm text-gray-600">
                          ₹{c.discount_amount} OFF
                        </p>
                      )}

                      <p className="text-sm text-gray-400">
                        Min purchase ₹{c.minimum_purchase_amount}
                      </p>
                    </div>

                    {isApplied ? (
                      <span className="text-green-600 text-sm font-semibold">
                        Applied ✓
                      </span>
                    ) : (
                      <button
                        onClick={() => {
                          setCoupon(c.code_name);
                          applyCoupon(c.code_name);
                          setShowCoupons(false);
                        }}
                        className="bg-black text-white text-sm px-4 py-2 rounded hover:opacity-90 cursor-pointer"
                      >
                        Apply
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ================= SMALL COMPONENT ================= */

function Row({ label, value, green }) {
  return (
    <div className="flex justify-between">
      <span className="text-gray-600">{label}</span>
      <span className={green ? "text-green-600 font-semibold" : ""}>
        {value}
      </span>
    </div>
  );
}
