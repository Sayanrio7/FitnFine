import { Suspense } from "react";
import OrderSuccess from "../../../components/Orders/OrderSuccess";

export default function OrderSuccessPage() {
  return (
    <Suspense fallback={<div>Loading order details...</div>}>
      <OrderSuccess />
    </Suspense>
  );
}