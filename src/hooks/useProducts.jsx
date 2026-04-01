import { useEffect, useState } from "react";
import axios from "axios";

export default function useProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get(
          "https://fitnfinenode.apdux.online/api/masterProduct/fetchAllProduct",
        );

        const data = res.data.products || res.data.msg || [];

        const formatted = data.map((item) => ({
          _id: item._id,
          id: item._id,
          type: item.productType || "General",
          cat: item.category || "General",
          title: item.productName,
          price: `₹ ${item.salePriceAmount || item.regularPrice}`,
          unitPrice: Number(item.salePriceAmount || item.regularPrice),
          img: item.singleImage || "",
          description: item.description || item.smallDescription || "",
          rating: item.rating || 4,
        }));

        setProducts(formatted);
      } catch (err) {
        setError("Failed to load products");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  return { products, loading, error };
}
