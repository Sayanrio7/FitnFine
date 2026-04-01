"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import { Eye, EyeOff } from "lucide-react";
import { toast } from "react-hot-toast";
import Image from "next/image";

const Pic1 = "/images/gymrat.avif";

export default function LoginModal({ open, onClose }) {
  const router = useRouter();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [showPass, setShowPass] = useState(false);

  const [user, setUser] = useState(null);

  useEffect(() => {
    const updateUser = () => {
      const saved = localStorage.getItem("user");
      setUser(saved ? JSON.parse(saved) : null);
    };

    updateUser();
    window.addEventListener("storage", updateUser);

    return () => window.removeEventListener("storage", updateUser);
  }, []);

  if (!open) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));

    if (name === "password") {
      if (value.length > 0 && value.length < 8) {
        setErrors((prev) => ({
          ...prev,
          password: "Password must be at least 8 characters",
        }));
      }
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    window.dispatchEvent(new Event("storage"));
    setUser(null);

    toast.success("Logged out successfully");

    onClose();
    router.push("/");
  };

  const validate = () => {
    let newErrors = {};

    if (!form.email.trim()) newErrors.email = "Email is required";

    if (!form.password.trim()) {
      newErrors.password = "Password is required";
    } else if (form.password.length < 8) {
      newErrors.password = "Password must be at least 8 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleLogin = async () => {
    if (user) {
      toast.error("Already logged in");
      return;
    }

    if (!validate()) return;

    try {
      setLoading(true);

      const res = await axios.post(
        "https://fitnfinenode.apdux.online/api/login",
        {
          email: form.email,
          password: form.password,
        },
      );

      const data = res.data;

      if (data.data) {
        localStorage.setItem("user", JSON.stringify(data.data));
        window.dispatchEvent(new Event("storage"));
        setUser(data.data);

        toast.success("Login Successful 🚀");

        setForm({
          email: "",
          password: "",
        });

        onClose();
        router.push("/");
      }
    } catch (err) {
      toast.error(err?.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-[999] px-4">
      <div
        className="
          bg-white
          w-full
          max-w-[500px]
          max-h-[90vh]
          shadow-2xl
          relative
          overflow-hidden
          flex flex-col
          animate-[fadeIn_0.3s_ease-out]
        "
      >
        {/* CLOSE BUTTON */}
        <button
          onClick={onClose}
          className="
            absolute right-3 top-3 z-10
            w-9 h-9
            flex items-center justify-center
            cursor-pointer
            group
            rounded-full
            bg-black/10 backdrop-blur-sm
          "
        >
          <span className="absolute w-5 h-[2px] bg-black rotate-45 group-hover:rotate-0 transition" />
          <span className="absolute w-5 h-[2px] bg-black -rotate-45 group-hover:rotate-0 transition" />
        </button>

        {/* IMAGE */}
        <div className="w-full h-[220px] sm:h-[220px] md:h-[260px]">
          <div className="relative w-full h-[220px] sm:h-[220px] md:h-[260px]">
            <Image
              src={Pic1}
              alt="Login fitness banner with gym workout motivation"
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
          </div>
        </div>

        {/* CONTENT */}
        <div className="p-6 sm:p-8 md:p-10 overflow-y-auto">
          <h2 className="text-lg sm:text-xl font-semibold tracking-widest mb-6 text-center">
            SIGN IN
          </h2>

          <div className="space-y-4 max-w-md mx-auto">
            <input
              name="email"
              onChange={handleChange}
              className={`w-full border px-4 py-3 outline-none ${
                errors.email ? "border-red-500" : ""
              }`}
              placeholder="Email Id*"
            />
            {errors.email && (
              <p className="text-red-500 text-sm -mt-2">{errors.email}</p>
            )}

            <div className="relative">
              <input
                type={showPass ? "text" : "password"}
                name="password"
                onChange={handleChange}
                className={`w-full border px-4 py-3 pr-12 outline-none transition ${
                  errors.password ? "border-red-500" : "focus:border-black"
                }`}
                placeholder="Password*"
              />

              <button
                type="button"
                onClick={() => setShowPass(!showPass)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 cursor-pointer"
              >
                {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>

            {errors.password && (
              <p className="text-red-500 text-sm -mt-2">{errors.password}</p>
            )}

            <Link
              href="/forgot-password"
              onClick={onClose}
              className="text-sm underline cursor-pointer text-center block"
            >
              Lost your password?
            </Link>

            <button
              onClick={handleLogin}
              disabled={loading}
              className="w-full bg-black text-white py-3 tracking-widest hover:bg-neutral-950 transition cursor-pointer"
            >
              {loading ? "Signing In..." : "SIGN IN"}
            </button>

            <Link
              href="/auth"
              onClick={onClose}
              className="
                block w-full text-center
                bg-gray-600 text-white
                py-3 tracking-widest
                hover:bg-gray-500 transition
              "
            >
              CREATE AN ACCOUNT
            </Link>
            {user && (
              <button
                onClick={handleLogout}
                className="
  w-full
  border border-red-500
  text-white bg-red-500
  py-3
  tracking-widest
  transition-all duration-300
  hover:bg-red-600 hover:text-white
  hover:shadow-md
  active:scale-[0.98]
  cursor-pointer
"
              >
                LOG OUT
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
