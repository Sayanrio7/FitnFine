export const dynamic = "force-static"; // ✅ ADD THIS

export default function robots() {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
      },
    ],
    sitemap: "https://fitnfine.apdux.online/sitemap.xml",
    host: "https://fitnfine.apdux.online",
  };
}