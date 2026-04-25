import { getProduct, getProducts } from "@/app/actions/products";
import ProductDetails from "@/components/page/productDetails/ProductDetails";
import { Metadata } from "next";
import { notFound } from "next/navigation";

type Params = {
  slug: string;
};

type Product = {
  name: string;
  description?: string;
  images?: string[];
  slug: string;
};

// ✅ SEO Metadata
export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { slug } = params;
  const product: Product | null = await getProduct(slug);

  if (!product) {
    return {
      title: "Product Not Found | RASM",
      description: "This product does not exist.",
    };
  }

  const description =
    product.description?.slice(0, 160) ||
    "Premium handcrafted Panjabi from RASM collection.";

  const image = product.images?.[0];

  return {
    title: `${product.name} | RASM`,
    description,

    openGraph: {
      title: product.name,
      description,
      images: image ? [image] : [],
    },

    twitter: {
      card: "summary_large_image",
      title: product.name,
      description,
      images: image ? [image] : [],
    },
  };
}

// ✅ Static generation (SSG)
export async function generateStaticParams(): Promise<Params[]> {
  const products: Product[] = await getProducts();

  return products.map((product) => ({
    slug: product.slug,
  }));
}

// ✅ Server Component
export default async function ProductDetailsServer({ slug }: { slug: string }) {
  const product: Product | null = await getProduct(slug);

  if (!product) notFound();

  return <ProductDetails product={product} />;
}
