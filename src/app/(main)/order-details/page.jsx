import { Suspense } from "react";
import OrderDetailsWrapper from "./OrderDetailsWrapper";

export default function Page() {
  return (
    <Suspense fallback={<div>Loading order...</div>}>
      <OrderDetailsWrapper />
    </Suspense>
  );
}