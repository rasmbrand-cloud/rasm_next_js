import ProductDetailsServer from "@/components/page/productDetails/ProductDetailsServer";
import ProductDetailsSkeleton from "@/components/page/productDetails/ProductDetailsSkeleton";
import { Suspense } from "react";

const Page = async ({ params }: { params: Promise<{ slug: string }> }) => {
  const { slug } = await params;

  return (
    <div>
      <Suspense fallback={<ProductDetailsSkeleton />}>
        <ProductDetailsServer slug={slug} />
      </Suspense>
    </div>
  );
};

export default Page;
