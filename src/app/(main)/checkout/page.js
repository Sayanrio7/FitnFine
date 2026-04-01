import { Suspense } from "react";
import Checkout from "../../../components/Cart&WishList/Checkout";

export default function CheckoutPage() {
  return (
    <Suspense fallback={<div>Loading checkout...</div>}>
      <Checkout />
    </Suspense>
  );
}