export const dynamic = "force-static";

import products from "@/data/products.json";

export default function sitemap() {
  const productUrls = products.map((p) => ({
    url: `https://fitnfine.apdux.online/product/${p._id}`,
    lastModified: new Date(),
  }));

  return [
    {
      url: "https://fitnfine.apdux.online",
      lastModified: new Date(),
    },
    {
      url: "https://fitnfine.apdux.online/shop",
      lastModified: new Date(),
    },
    ...productUrls,
  ];
}