// components/FeaturedProducts.tsx
import { getProducts } from "@/app/actions/products";
import ProductCard from "@/components/ProductCard";

export default async function FeaturedProducts() {
  const products = await getProducts();
  const featured = products.slice(0, 6);

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {featured.map((product: any) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
