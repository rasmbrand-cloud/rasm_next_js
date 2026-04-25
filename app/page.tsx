import FeaturedProducts from "@/components/page/home/FeaturedProducts";
import FeaturedProductsSkeleton from "@/components/page/home/FeaturedProductsSkeleton";
import HomePage from "@/components/page/home/HomePage";
import { Suspense } from "react";

export default function Home() {
  return (
    <HomePage>
      <Suspense fallback={<FeaturedProductsSkeleton />}>
        <FeaturedProducts />
      </Suspense>
    </HomePage>
  );
}
