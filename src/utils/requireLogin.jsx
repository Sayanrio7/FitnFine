import toast from "react-hot-toast";

export default function requireLogin(callback) {
  const user = JSON.parse(localStorage.getItem("user") || "null");

  if (!user) {
    toast.error("Please login first");
    return false;
  }

  if (callback) callback();

  return true;
}