import CollectionProducts from "@/components/page/collection/CollectionProducts";
import FeaturedProductsSkeleton from "@/components/page/home/FeaturedProductsSkeleton";
import { Suspense } from "react";

const page = () => {
  return (
    <div className="min-h-screen bg-background">
      <section className="bg-primary py-16 text-center text-primary-foreground">
        <h1 className="font-display text-4xl font-bold md:text-5xl">
          Our Collection
        </h1>
        <p className="mt-3 text-sm opacity-80 tracking-wide">
          Explore our range of handcrafted Panjabis
        </p>
      </section>

      <section className="max-w-7xl mx-auto py-12">
        <Suspense fallback={<FeaturedProductsSkeleton />}>
          <CollectionProducts />
        </Suspense>
      </section>
    </div>
  );
};

export default page;
