"use client";

import { useRouter } from "next/navigation";
import { CalendarDays, User, ArrowLeft } from "lucide-react";
import { useEffect, useState } from "react";
import Image from "next/image";
import axios from "axios";

export default function BlogDetails({ id }) {
  const router = useRouter();

  const [blog, setBlog] = useState(null);
  const [relatedBlogs, setRelatedBlogs] = useState([]);

  const API = "https://fitnfinenode.apdux.online/api";

  useEffect(() => {
    if (!id) return;

    const fetchBlog = async () => {
      const res = await axios.get(`${API}/blogs/${id}`);
      setBlog(res.data.blog);
    };

    const fetchBlogs = async () => {
      const res = await axios.get(`${API}/blogs`);
      setRelatedBlogs(res.data.blogs);
    };

    fetchBlog();
    fetchBlogs();
  }, [id]);

  if (!blog) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center text-gray-400">
        Loading blog...
      </div>
    );
  }

  return (
    <section className="bg-[#0f1115] text-white">
      {/* ================= HERO ================= */}

      <div className="relative h-[280px] sm:h-[360px] md:h-[480px]">
        <Image
          src={blog.image}
          alt={blog.title}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-[#0f1115]" />

        <div className="absolute inset-0 flex items-center">
          <div className="max-w-[1200px] mx-auto px-6">
            <button
              onClick={() => router.push("/blog-list")}
              className="flex items-center gap-2 text-sm mb-6 text-gray-300 hover:text-[#d7ff00] transition cursor-pointer"
            >
              <ArrowLeft size={22} />
            </button>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight max-w-4xl">
              {blog.title}
            </h1>

            {/* META */}

            <div className="flex flex-wrap gap-3 mt-6 text-sm">
              <span className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full">
                <User size={14} /> {blog.author}
              </span>

              <span className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full">
                <CalendarDays size={14} />{" "}
                {new Date(blog.createdAt).toDateString()}
              </span>

              <span className="bg-[#d7ff00] text-black px-4 py-2 rounded-full font-semibold">
                {blog.category}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* ================= ARTICLE ================= */}

      <article className="max-w-[820px] mx-auto px-6 py-16">
        <div
          className="
  prose prose-invert max-w-none
  prose-headings:text-white
  prose-p:text-gray-300
  prose-strong:text-white
  prose-a:text-[#d7ff00]
  prose-img:rounded-xl

  [&_ul]:list-disc
  [&_ul]:ml-6
  [&_ol]:list-decimal
  [&_ol]:ml-6
  [&_li]:mb-2
  [&_li]:text-gray-300
  "
          dangerouslySetInnerHTML={{ __html: blog.content }}
        />
      </article>

      {/* ================= RELATED ================= */}

      <div className="max-w-[1400px] mx-auto px-6 pb-24">
        <h2 className="text-2xl md:text-3xl font-bold mb-10">
          Related Articles
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {relatedBlogs
            .filter((b) => b._id !== blog._id)
            .slice(0, 3)
            .map((item) => (
              <div
                key={item._id}
                onClick={() => router.push(`/blog/${item._id}`)}
                className="
                  bg-[#15171c]
                  border border-white/10
                  rounded-2xl
                  overflow-hidden
                  cursor-pointer
                  hover:border-[#d7ff00]
                  hover:-translate-y-1
                  transition
                "
              >
                <div className="h-[200px] overflow-hidden">
                  <div className="relative h-[200px] overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                </div>

                <div className="p-6">
                  <span className="text-xs text-[#d7ff00] tracking-widest font-semibold">
                    {item.category}
                  </span>

                  <h3 className="mt-3 text-lg font-semibold leading-snug">
                    {item.title}
                  </h3>

                  <span className="inline-block mt-4 text-sm font-semibold text-[#d7ff00]">
                    READ ARTICLE →
                  </span>
                </div>
              </div>
            ))}
        </div>
      </div>
    </section>
  );
}
