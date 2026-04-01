import axios from "axios";

export default async function addReview(data) {
  try {
    const res = await axios.post(
      "https://fitnfinenode.apdux.online/api/review/insert",
      data
    );

    return res.data;
  } catch (err) {
    throw err.response?.data || { msg: "Failed to submit review" };
  }
}