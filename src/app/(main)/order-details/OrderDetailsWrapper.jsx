"use client";

import { useSearchParams } from "next/navigation";
import OrderDetails from "../../../components/Orders/OrderDetails";

export default function OrderDetailsWrapper() {
  const searchParams = useSearchParams();
  const id = searchParams.get("id");

  return <OrderDetails id={id} />;
}