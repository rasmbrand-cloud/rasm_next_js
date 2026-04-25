// components/CollectionProducts.tsx
import { getProducts } from "@/app/actions/products";
import { CollectionClient } from "@/app/collection/CollectionClient";

// async function delay(ms: number) {
//   return new Promise((resolve) => setTimeout(resolve, ms));
// }

export default async function CollectionProducts() {
  const products = await getProducts();

  return <CollectionClient products={products} />;
}
