import { useEffect, useState } from "react";
import axios from "axios";

export default function useSingleProduct(id) {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!id) return;

    const fetchProduct = async () => {
      try {
        setLoading(true);

        const res = await axios.get(
          `https://fitnfinenode.apdux.online/api/products/${id}`,
        );

        const item = res.data;

        if (item && item._id) {
          const imagesArray = item.multipleImages
            ? item.multipleImages
                .split(",")
                .map((i) => i.trim())
                .filter(Boolean)
            : [];

          setProduct({
            _id: item._id,
            id: item._id,
            title: item.productName,
            type: item.productType,
            cat: item.category,
            price: item.salePriceAmount
              ? `₹ ${item.salePriceAmount}`
              : `₹ ${item.regularPrice}`,
            unitPrice: Number(item.salePriceAmount || item.regularPrice),
            img: item.singleImage,
            description: item.description || item.smallDescription || "",
            images: imagesArray,
          });
        } else {
          setError("Product not found");
        }
      } catch (err) {
        setError("Failed to load product");
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  return { product, loading, error };
}
