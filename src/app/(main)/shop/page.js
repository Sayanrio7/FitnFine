import { Suspense } from "react";
import Shop from "../../../components/Shop/Shop";

export const metadata = {
  title: "Shop Fitness Products Online in India | FitNFine",
  description:
    "Buy gym equipment, supplements, yoga mats, punching bags, and fitness accessories online in India at FitNFine.",
};

export default function ShopPage() {
  return (
    <Suspense fallback={<div>Loading Products...</div>}>
      <Shop />
    </Suspense>
  );
}
