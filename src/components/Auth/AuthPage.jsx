"use client";

import { useState } from "react";
import { Eye, EyeOff, User, Mail, Lock, Smartphone } from "lucide-react";
const authBg = "/images/auth-bg.jpg";
import Link from "next/link";
import { useRouter } from "next/navigation";
import axios from "axios";
import { toast } from "react-hot-toast";

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(false);
  const [showPass, setShowPass] = useState(false);
  // const [passwordError, setPasswordError] = useState("");
  const [errors, setErrors] = useState({});

  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const router = useRouter();

  // ✅ HANDLE INPUT CHANGE
  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({ ...prev, [name]: value }));

    if (name === "password") {
      if (value.length < 8) {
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
    } else {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  // ✅ SUBMIT HANDLER (LOGIN + REGISTER)
  const handleSubmit = async () => {
    try {
      const url = isLogin
        ? "https://fitnfinenode.apdux.online/api/login"
        : "https://fitnfinenode.apdux.online/api/createProfile";

      let newErrors = {};

      if (!form.email) newErrors.email = "Email is required";
      if (!form.password) newErrors.password = "Password is required";

      if (!isLogin) {
        if (!form.name) newErrors.name = "Name is required";
        if (!form.phone) newErrors.phone = "Phone is required";
        if (!form.confirmPassword)
          newErrors.confirmPassword = "Please confirm your password";
      }

      if (Object.keys(newErrors).length > 0) {
        setErrors(newErrors);
        return;
      }

      if (!isLogin && form.password !== form.confirmPassword) {
        setErrors((prev) => ({
          ...prev,
          confirmPassword: "Passwords do not match",
        }));
        return;
      }

      const body = isLogin
        ? { email: form.email, password: form.password }
        : {
            userName: form.name,
            phone: form.phone,
            email: form.email,
            password: form.password,
          };

      const res = await axios.post(url, body);
      const data = res.data;

      // LOGIN
      if (isLogin && data.data) {
        localStorage.setItem("user", JSON.stringify(data.data));
        window.dispatchEvent(new Event("storage"));
        toast.success("Login Successful 🚀");
      }

      // REGISTER → AUTO LOGIN
      if (!isLogin) {
        const loginRes = await axios.post(
          "https://fitnfinenode.apdux.online/api/login",
          {
            email: form.email,
            password: form.password,
          },
        );

        if (loginRes.data.data) {
          localStorage.setItem("user", JSON.stringify(loginRes.data.data));
        }

        toast.success("Account Created 🎉");
      }

      setTimeout(() => {
        router.push("/");
      }, 1200);
    } catch (err) {
      console.log(err);

      toast.error(err?.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <div
      className="
        min-h-screen
        flex items-center justify-center
        bg-cover bg-center
        relative
        px-4 sm:px-6
        py-10
      "
      style={{ backgroundImage: `url(${authBg})` }}
    >
      {/* OVERLAY */}
      <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-black/60 to-black/80 backdrop-blur-[5px]" />

      {/* CARD */}
      <div
        className="
          relative w-full max-w-[1100px]
          bg-white shadow-2xl
          grid md:grid-cols-2
          rounded-xl md:rounded-2xl
          overflow-hidden
          animate-[fadeIn_.4s_ease]
        "
      >
        {/* LEFT PANEL (DESKTOP ONLY) */}
        <div className="hidden md:flex flex-col justify-center bg-black text-white p-12 lg:p-14">
          <h2 className="text-3xl lg:text-4xl font-bold mb-6 leading-tight">
            Welcome to <br /> FitNFine
          </h2>

          <p className="text-gray-300 mb-10 text-sm lg:text-base">
            Join India's fastest growing fitness store. Premium supplements.
            Elite results.
          </p>

          <div className="space-y-3 text-xs lg:text-sm text-gray-400">
            <p>✔ Trusted by 50,000+ athletes</p>
            <p>✔ Best Offers on Products</p>
            <p>✔ Quality Products</p>
            <p>✔ Fast delivery</p>
            <p>✔ Secure checkout</p>
          </div>
        </div>

        {/* RIGHT PANEL */}
        <div className="p-6 sm:p-8 md:p-12 lg:p-14">
          {/* TOGGLE */}
          <div className="flex bg-gray-100 rounded-lg p-1 mb-8">
            <button
              onClick={() => setIsLogin(true)}
              className={`flex-1 py-2 rounded-lg font-semibold transition cursor-pointer ${
                isLogin ? "bg-white shadow" : ""
              }`}
            >
              Sign In
            </button>

            <button
              onClick={() => setIsLogin(false)}
              className={`flex-1 py-2 rounded-lg font-semibold transition cursor-pointer ${
                !isLogin ? "bg-white shadow" : ""
              }`}
            >
              Sign Up
            </button>
          </div>

          {/* TITLE */}
          <h3 className="text-xl sm:text-2xl font-bold mb-6">
            {isLogin ? "Welcome Back 👋" : "Create Account 🚀"}
          </h3>

          {/* FORM */}
          <div className="space-y-4">
            {!isLogin && (
              <>
                <Input
                  icon={<User size={18} />}
                  placeholder="Full Name"
                  name="name"
                  onChange={handleChange}
                />
                {errors.name && (
                  <p className="text-red-500 text-sm -mt-2">{errors.name}</p>
                )}

                <Input
                  icon={<Smartphone size={18} />}
                  placeholder="Phone Number"
                  name="phone"
                  type="tel"
                  onChange={handleChange}
                />
                {errors.phone && (
                  <p className="text-red-500 text-sm -mt-2">{errors.phone}</p>
                )}
              </>
            )}

            <Input
              icon={<Mail size={18} />}
              placeholder="Email address"
              name="email"
              onChange={handleChange}
            />
            {errors.email && (
              <p className="text-red-500 text-sm -mt-2">{errors.email}</p>
            )}

            {/* PASSWORD */}
            <div className="relative">
              <div
                className={`flex items-center gap-3 border rounded-lg px-4 py-3 transition
        ${errors.password ? "border-red-500" : "focus-within:border-black"}`}
              >
                <span className="text-gray-400">
                  <Lock size={18} />
                </span>

                <input
                  type={showPass ? "text" : "password"}
                  name="password"
                  placeholder="Password"
                  onChange={handleChange}
                  className="w-full outline-none text-sm sm:text-base"
                />
              </div>

              <button
                type="button"
                onClick={() => setShowPass(!showPass)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 cursor-pointer"
              >
                {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>

            {/* PASSWORD ERRORS */}
            {errors.password && (
              <p className="text-red-500 text-sm -mt-2">{errors.password}</p>
            )}

            {!isLogin && (
              <>
                <Input
                  icon={<Lock size={18} />}
                  placeholder="Confirm Password"
                  name="confirmPassword"
                  type="password"
                  onChange={handleChange}
                />
                {errors.confirmPassword && (
                  <p className="text-red-500 text-sm -mt-2">
                    {errors.confirmPassword}
                  </p>
                )}
              </>
            )}
          </div>

          {/* FORGOT */}
          {isLogin && (
            <Link
              href="/forgot-password"
              className="text-sm text-right mt-2 text-gray-500 hover:text-black cursor-pointer"
            >
              Forgot Password?
            </Link>
          )}

          {/* BUTTON */}
          <button
            onClick={handleSubmit}
            className="w-full mt-6 bg-black text-white py-3 rounded-lg font-semibold hover:scale-[1.02] transition cursor-pointer"
          >
            {isLogin ? "Sign In" : "Create Account"}
          </button>

          {/* DIVIDER */}
          <div className="flex items-center gap-4 my-6">
            <div className="flex-1 h-[1px] bg-gray-200" />
            <span className="text-xs text-gray-400">OR</span>
            <div className="flex-1 h-[1px] bg-gray-200" />
          </div>

          {/* GOOGLE */}
          <button className="w-full border py-3 rounded-lg hover:bg-gray-50 transition cursor-pointer">
            Continue with Google
          </button>
        </div>
      </div>
    </div>
  );
}

/* INPUT COMPONENT */

function Input({ icon, placeholder, type = "text", name, onChange }) {
  return (
    <div className="flex items-center gap-3 border rounded-lg px-4 py-3 focus-within:border-black transition">
      <span className="text-gray-400">{icon}</span>

      <input
        type={type}
        name={name}
        placeholder={placeholder}
        onChange={onChange}
        className="w-full outline-none text-sm sm:text-base"
      />
    </div>
  );
}
