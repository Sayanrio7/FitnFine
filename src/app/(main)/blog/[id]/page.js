import BlogDetails from "../../../../components/Blog/BlogDetails";

// ✅ REQUIRED for static export
export const dynamicParams = false;

// ✅ Generate all blog IDs at build time
export async function generateStaticParams() {
  try {
    const res = await fetch(
      "https://fitnfinenode.apdux.online/api/blogs",
      { cache: "force-cache" }
    );

    const data = await res.json();

    return (data.blogs || []).map((blog) => ({
      id: blog._id.toString(),
    }));
  } catch (error) {
    console.error("Error generating blog params:", error);
    return [];
  }
}

// ✅ FIX: make page async + await params
export default async function BlogPage({ params }) {
  const { id } = await params;

  return <BlogDetails id={id} />;
}