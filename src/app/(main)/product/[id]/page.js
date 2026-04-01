import ProductPage from "../../../../components/Shop/ProductPage";

export const dynamicParams = false;

// ✅ STATIC PARAMS
export async function generateStaticParams() {
  try {
    const res = await fetch(
      "https://fitnfinenode.apdux.online/api/masterProduct/fetchAllProduct"
    );

    const data = await res.json();
    const products = data.products || data.msg || [];

    return products.map((p) => ({
      id: p._id.toString(),
    }));
  } catch (err) {
    console.error(err);
    return [];
  }
}

// 🔥 FETCH ALL → FIND ONE
async function getProduct(id) {
  try {
    const res = await fetch(
      "https://fitnfinenode.apdux.online/api/masterProduct/fetchAllProduct"
    );

    const data = await res.json();
    const products = data.products || data.msg || [];

    return products.find((p) => p._id.toString() === id) || null;
  } catch (err) {
    console.error("Fetch error:", err);
    return null;
  }
}

// 🔥 SEO METADATA (FIXED)
export async function generateMetadata({ params }) {
  const { id } = await params;

  const product = await getProduct(id);

  if (!product) {
    return {
      title: "Product | FitNFine",
      description: "Buy fitness products online in India.",
    };
  }

  return {
    description:
      product.description?.slice(0, 150) ||
      `Buy ${product.title} online in India at best price from FitNFine.`,
    openGraph: {
      title: product.title,
      description: product.description,
      images: [product.img || "/images/og-banner.png"], // ✅ FIXED
    },
  };
}

// ✅ PAGE
export default async function Page({ params }) {
  const { id } = await params;

  const product = await getProduct(id);

  return (
    <>
      {/* 🔥 PRODUCT SCHEMA */}
      {product && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org/",
              "@type": "Product",

              // ✅ FIXED FIELDS
              name: product.title,
              image: product.img,
              description: product.description,

              brand: {
                "@type": "Brand",
                name: "FitNFine",
              },

              // ⭐ RATING
              aggregateRating: {
                "@type": "AggregateRating",
                ratingValue: product.avgRating || 4.5,
                reviewCount: product.reviewCount || 1,
              },

              // 💰 PRICE
              offers: {
                "@type": "Offer",
                url: `https://fitnfine.apdux.online/product/${product._id}`,
                priceCurrency: "INR",
                price: product.unitPrice,
                availability: "https://schema.org/InStock",
              },
            }),
          }}
        />
      )}

      <ProductPage id={id} />
    </>
  );
}