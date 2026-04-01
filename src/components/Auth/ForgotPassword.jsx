"use client";

import { useState } from "react";
import { Mail, Lock, KeyRound } from "lucide-react";
const authBg = "/images/auth-bg.jpg";
import axios from "axios";
import { Eye, EyeOff } from "lucide-react";
import { toast } from "react-hot-toast";
import { useRouter } from "next/navigation";

export default function ForgotPassword() {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [userId, setUserId] = useState(null);
  const [errors, setErrors] = useState({});
  const [showNewPass, setShowNewPass] = useState(false);
  const [showConfirmPass, setShowConfirmPass] = useState(false);

  const router = useRouter();

  const [form, setForm] = useState({
    email: "",
    otp: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({ ...prev, [name]: value }));

    // Clear previous error for that field
    setErrors((prev) => ({ ...prev, [name]: "" }));

    if (name === "password") {
      if (value.length > 0 && value.length < 8) {
        setErrors((prev) => ({
          ...prev,
          password: "Password must be at least 8 characters",
        }));
      } else {
        setErrors((prev) => ({
          ...prev,
          password: "",
        }));
      }
    }
  };

  // ✅ STEP 1 — SEND OTP
  const handleSendOtp = async () => {
    try {
      setLoading(true);

      const res = await axios.post(
        "https://fitnfinenode.apdux.online/api/confirmemail",
        { email: form.email },
      );

      if (res.data.user) {
        setUserId(res.data.user._id);
        toast.success("OTP sent to your mail 📩");
        setStep(2);
      }
    } catch (err) {
      toast.error(err?.response?.data?.msg || "Failed to send OTP");
    } finally {
      setLoading(false);
    }
  };

  // ✅ STEP 2 — VERIFY OTP
  const handleVerifyOtp = async () => {
    try {
      setLoading(true);

      await axios.post("https://fitnfinenode.apdux.online/api/checkotp", {
        otp_g: form.otp,
        userid: userId,
      });

      toast.success("OTP Verified Successfully ✅");

      setStep(3);
    } catch (err) {
      toast.error(err?.response?.data?.msg || "Invalid OTP");
    } finally {
      setLoading(false);
    }
  };

  // ✅ STEP 3 — CHANGE PASSWORD
  const handleChangePassword = async () => {
    try {
      let newErrors = {};

      if (!form.password) {
        newErrors.password = "Password is required";
      } else if (form.password.length < 8) {
        newErrors.password = "Password must be at least 8 characters";
      }

      if (!form.confirmPassword) {
        newErrors.confirmPassword = "Please confirm your password";
      } else if (form.password !== form.confirmPassword) {
        newErrors.confirmPassword = "Passwords do not match";
      }

      if (Object.keys(newErrors).length > 0) {
        setErrors(newErrors);
        return;
      }

      setLoading(true);

      await axios.post("https://fitnfinenode.apdux.online/api/changepasswrod", {
        password: form.password,
        userid: userId,
      });

      toast.success("Password Updated Successfully 🎉");

      setTimeout(() => {
        router.push("/auth");
      }, 1200);
    } catch (err) {
      toast.error(err?.response?.data?.msg || "Reset failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="
        min-h-screen
        flex items-center justify-center
        bg-cover bg-center
        relative px-4
      "
      style={{ backgroundImage: `url(${authBg})` }}
    >
      {/* OVERLAY */}
      <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-black/60 to-black/80 backdrop-blur-[5px]" />

      {/* CARD */}
      <div
        className="
          relative
          w-full
          max-w-[520px]
          bg-white
          rounded-2xl
          shadow-2xl
          p-6 sm:p-10
          animate-[fadeIn_.4s_ease]
        "
      >
        {/* TITLE */}
        <h2 className="text-2xl sm:text-3xl font-bold text-center mb-6">
          Forgot Password 🔑
        </h2>

        {/* STEP INDICATOR */}
        <div className="flex justify-center gap-3 mb-8">
          {[1, 2, 3].map((s) => (
            <div
              key={s}
              className={`
                w-3 h-3 rounded-full
                ${step >= s ? "bg-black" : "bg-gray-300"}
              `}
            />
          ))}
        </div>

        {/* ===== STEP 1 — EMAIL ===== */}
        {step === 1 && (
          <div className="space-y-5">
            <Input
              icon={<Mail size={18} />}
              name="email"
              placeholder="Enter your Email"
              value={form.email}
              onChange={handleChange}
            />

            <button
              onClick={handleSendOtp}
              className="
                w-full bg-black text-white py-3 rounded-lg
                hover:scale-[1.02] transition cursor-pointer
              "
            >
              Send OTP
            </button>
          </div>
        )}

        {/* ===== STEP 2 — OTP ===== */}
        {step === 2 && (
          <div className="space-y-5">
            <Input
              icon={<KeyRound size={18} />}
              name="otp"
              placeholder="Enter OTP"
              value={form.otp}
              onChange={handleChange}
            />

            <button
              onClick={handleVerifyOtp}
              className="w-full bg-black text-white py-3 rounded-lg hover:scale-[1.02] transition cursor-pointer"
            >
              Verify OTP
            </button>
          </div>
        )}

        {/* ===== STEP 3 — RESET PASSWORD ===== */}
        {step === 3 && (
          <div className="space-y-5">
            {/* NEW PASSWORD */}
            <div className="relative">
              <div
                className={`flex items-center gap-3 border rounded-lg px-4 py-3 transition
        ${errors.password ? "border-red-500" : "focus-within:border-black"}`}
              >
                <span className="text-gray-400">
                  <Lock size={18} />
                </span>

                <input
                  type={showNewPass ? "text" : "password"}
                  name="password"
                  placeholder="New Password"
                  value={form.password}
                  onChange={handleChange}
                  className="w-full outline-none"
                />
              </div>

              <button
                type="button"
                onClick={() => setShowNewPass(!showNewPass)}
                className="absolute right-4 top-4 text-gray-500 cursor-pointer"
              >
                {showNewPass ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>

            {errors.password && (
              <p className="text-red-500 text-sm -mt-2">{errors.password}</p>
            )}

            {/* CONFIRM PASSWORD */}
            <div className="relative">
              <div
                className={`flex items-center gap-3 border rounded-lg px-4 py-3 transition
        ${errors.confirmPassword ? "border-red-500" : "focus-within:border-black"}`}
              >
                <span className="text-gray-400">
                  <Lock size={18} />
                </span>

                <input
                  type={showConfirmPass ? "text" : "password"}
                  name="confirmPassword"
                  placeholder="Confirm Password"
                  value={form.confirmPassword}
                  onChange={handleChange}
                  className="w-full outline-none"
                />
              </div>
            </div>

            {errors.confirmPassword && (
              <p className="text-red-500 text-sm -mt-2">
                {errors.confirmPassword}
              </p>
            )}

            <button
              onClick={handleChangePassword}
              className="w-full bg-black text-white py-3 rounded-lg hover:scale-[1.02] transition cursor-pointer"
            >
              Reset Password
            </button>
          </div>
        )}
      </div>
      {toast.show && (
        <div
          className={`
      fixed top-6 left-1/2 -translate-x-1/2 z-[9999]
      px-6 py-3 rounded-lg shadow-lg text-white
      animate-[fadeIn_.3s_ease]
      ${toast.type === "success" ? "bg-green-500" : "bg-red-500"}
    `}
        >
          {toast.message}
        </div>
      )}
    </div>
  );
}

/* INPUT COMPONENT */
function Input({ icon, className = "", ...props }) {
  return (
    <div
      className={`flex items-center gap-3 border rounded-lg px-4 py-3 transition
      ${className ? "border-red-500" : "focus-within:border-black"}`}
    >
      <span className="text-gray-400">{icon}</span>
      <input {...props} className="w-full outline-none" />
    </div>
  );
}
