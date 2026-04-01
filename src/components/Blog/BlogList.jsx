import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import axios from "axios";
import Image from "next/image";

export default function BlogList() {
  const router = useRouter();

  const [blogs, setBlogs] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);

  const blogsPerPage = 6;

  useEffect(() => {
    axios
      .get("https://fitnfinenode.apdux.online/api/blogs")
      .then((res) => {
        setBlogs(res.data.blogs);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, [currentPage]);

  // ================= PAGINATION =================

  const indexOfLastBlog = currentPage * blogsPerPage;
  const indexOfFirstBlog = indexOfLastBlog - blogsPerPage;

  const currentBlogs = blogs.slice(indexOfFirstBlog, indexOfLastBlog);

  const totalPages = Math.ceil(blogs.length / blogsPerPage);

  return (
    <section className="bg-[#0f1115] text-white min-h-screen">
      {/* ================= HERO ================= */}

      <div className="relative h-[260px] md:h-[340px] flex items-center justify-center text-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-black/90 via-black/70 to-[#0f1115]" />

        <h1 className="relative text-5xl md:text-5xl font-extrabold tracking-wide">
          Our<span className="text-[#d7ff00]"> Blogs</span>
        </h1>
      </div>

      {/* ================= BLOG GRID ================= */}

      <div className="max-w-[1500px] mx-auto px-6 py-6">
        <div className="grid gap-15 sm:grid-cols-2 lg:grid-cols-3">
          {currentBlogs.map((blog) => (
            <article
              key={blog._id}
              onClick={() => router.push(`/blog/${blog._id}`)}
              className="
                relative group cursor-pointer
                bg-[#15171c]
                border border-white/10
                rounded-2xl
                overflow-hidden
                transition-all duration-500
                hover:border-[#d7ff00]
                hover:-translate-y-2
              "
            >
              <div
                className="
                absolute inset-0 opacity-0 group-hover:opacity-100
                bg-[radial-gradient(circle_at_top,#d7ff0020,transparent_60%)]
                transition
              "
              />

              {/* IMAGE */}

              <div className="relative h-[240px] overflow-hidden">
                <Image
                  src={blog.image}
                  alt={blog.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="
      object-cover
      transition-transform duration-700
      group-hover:scale-110
    "
                />

                <span className="absolute top-4 left-4 bg-[#d7ff00] text-black text-[11px] px-3 py-1 font-semibold tracking-widest">
                  {blog.category}
                </span>
              </div>

              {/* TEXT */}

              <div className="p-6 relative z-10">
                <p className="text-xs text-gray-400 mb-3">
                  {new Date(blog.createdAt).toDateString()}
                </p>

                <h3 className="text-xl font-semibold mb-3 leading-snug group-hover:text-[#d7ff00] transition">
                  {blog.title}
                </h3>

                <p className="text-sm text-gray-400 leading-6">
                  {blog.excerpt}
                </p>

                <div className="mt-6 flex items-center justify-between">
                  <span className="text-sm tracking-widest text-[#d7ff00] font-semibold">
                    READ ARTICLE →
                  </span>

                  <span className="w-6 h-[2px] bg-[#d7ff00] group-hover:w-10 transition-all duration-300" />
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* ================= PAGINATION ================= */}

        <div className="flex justify-center gap-2 mt-14">
          <button
            disabled={currentPage === 1}
            onClick={() => setCurrentPage(currentPage - 1)}
            className="px-4 py-2 bg-[#15171c] border border-white/10 rounded hover:border-[#d7ff00] disabled:opacity-40 cursor-pointer"
          >
            Prev
          </button>

          {[...Array(totalPages)].map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentPage(i + 1)}
              className={`px-4 py-2 rounded border cursor-pointer ${
                currentPage === i + 1
                  ? "bg-[#d7ff00] text-black"
                  : "bg-[#15171c] border-white/10 hover:border-[#d7ff00]"
              }`}
            >
              {i + 1}
            </button>
          ))}

          <button
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage(currentPage + 1)}
            className="px-4 py-2 bg-[#15171c] border border-white/10 rounded hover:border-[#d7ff00] disabled:opacity-40 cursor-pointer"
          >
            Next
          </button>
        </div>
      </div>
    </section>
  );
}
