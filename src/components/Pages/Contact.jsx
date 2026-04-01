"use client";

import { useState } from "react";
import axios from "axios";
const contactHero = "/images/shop-hero.avif";
import { Phone, Mail, MapPin, Send } from "lucide-react";
import { toast } from "react-hot-toast";
import Image from "next/image";

export default function Contact() {
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    subject: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      await axios.post("https://fitnfinenode.apdux.online/api/contact", form);

      toast.success("Message sent successfully");

      setForm({
        name: "",
        email: "",
        subject: "",
        message: "",
      });
    } catch (err) {
      console.log(err);
      toast.error("Failed to send message");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-[#0f1115] text-white overflow-hidden">
      {/* ================= HERO ================= */}

      <section className="relative h-[420px] md:h-[600px] flex items-center justify-center text-center">
        <Image
          src={contactHero}
          alt="Contact FitnFine - fitness store support for gym equipment and supplements in India"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-b from-black/90 via-black/70 to-[#0f1115]" />

        <div className="relative px-6 max-w-[900px]">
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-wider">
            Contact <span className="text-[#d7ff00]">Us</span>
          </h1>

          <p className="mt-6 text-gray-300 text-lg md:text-xl">
            Have questions about supplements, orders, or fitness gear? Our team
            is here to help you 24/7.
          </p>
        </div>
      </section>

      {/* ================= CONTACT INFO ================= */}

      <section className="max-w-[1300px] mx-auto px-6 py-24 grid md:grid-cols-3 gap-10">
        <InfoCard
          icon={<Phone size={34} />}
          title="Phone Support"
          text="+91 98765 43210"
        />

        <InfoCard
          icon={<Mail size={34} />}
          title="Email Address"
          text="support@fitnfine.com"
        />

        <InfoCard
          icon={<MapPin size={34} />}
          title="Our Location"
          text="Kolkata, India"
        />
      </section>

      {/* ================= FORM SECTION ================= */}

      <section className="max-w-[1300px] mx-auto px-6 pb-28 grid md:grid-cols-2 gap-20 items-start">
        <div>
          <p className="uppercase text-[#d7ff00] tracking-widest mb-4">
            Get In Touch
          </p>

          <h2 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
            Let’s Build Your Fitness Journey Together
          </h2>

          <p className="text-gray-300 text-lg">
            Whether you need product help, shipping info, or training advice —
            our FitnFine team is ready to assist you.
          </p>
        </div>

        {/* FORM */}

        <form
          onSubmit={handleSubmit}
          className="bg-[#15171c] border border-white/10 rounded-2xl p-10 space-y-6"
        >
          <div className="grid sm:grid-cols-2 gap-5">
            <input
              name="fullName"
              value={form.fullName}
              onChange={handleChange}
              placeholder="Full Name"
              required
              className="bg-transparent border border-white/10 px-4 py-3 outline-none focus:border-[#d7ff00] transition"
            />

            <input
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Email Address"
              required
              className="bg-transparent border border-white/10 px-4 py-3 outline-none focus:border-[#d7ff00] transition"
            />
          </div>

          <input
            name="subject"
            value={form.subject}
            onChange={handleChange}
            placeholder="Subject"
            required
            className="w-full bg-transparent border border-white/10 px-4 py-3 outline-none focus:border-[#d7ff00] transition"
          />

          <textarea
            name="message"
            value={form.message}
            onChange={handleChange}
            rows="5"
            placeholder="Your Message..."
            required
            className="w-full bg-transparent border border-white/10 px-4 py-3 outline-none focus:border-[#d7ff00] transition resize-none"
          />

          <button
            type="submit"
            disabled={loading}
            className="
              flex items-center justify-center gap-2
              bg-[#d7ff00]
              text-black
              px-10 py-4
              font-semibold
              rounded-xl
              hover:scale-[1.03]
              transition cursor-pointer
            "
          >
            <Send size={18} />

            {loading ? "Sending..." : "SEND MESSAGE"}
          </button>
        </form>
      </section>

      {/* ================= MAP SECTION ================= */}

      <section className="h-[350px] md:h-[420px] w-full">
        <iframe
          title="map"
          src="https://maps.google.com/maps?q=Kolkata&t=&z=13&ie=UTF8&iwloc=&output=embed"
          className="w-full h-full border-0 grayscale contrast-125"
        />
      </section>
    </div>
  );
}

/* ================= INFO CARD ================= */

function InfoCard({ icon, title, text }) {
  return (
    <div
      className="
      bg-[#15171c]
      border border-white/10
      rounded-2xl
      p-10
      text-center
      hover:border-[#d7ff00]
      hover:-translate-y-1
      transition
      cursor-pointer
    "
    >
      <div className="flex justify-center text-[#d7ff00] mb-4">{icon}</div>

      <h3 className="text-xl font-semibold mb-2">{title}</h3>

      <p className="text-gray-400">{text}</p>
    </div>
  );
}
