"use client";

import { useState, useEffect } from "react";
import ProductCard from "@/components/ProductCard";
import { getProductsByCategory } from "@/lib/products";
// import {
//   fetchProductsByCategory,
//   hasProductsInSupabase,
// } from "@/lib/publicData";
import { Product } from "@/lib/products";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

const categories = [
  { value: "all", label: "All" },
  { value: "casual", label: "Casual" },
  { value: "festive", label: "Festive" },
  { value: "premium", label: "Premium" },
];

const Collection = () => {
  const [category, setCategory] = useState("all");
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [useSupabase, setUseSupabase] = useState(false);

  // useEffect(() => {
  //   const loadProducts = async () => {
  //     try {
  //       // Check if we have data in Supabase
  //       const hasSupabaseData = await hasProductsInSupabase();

  //       if (hasSupabaseData) {
  //         setUseSupabase(true);
  //         const data = await fetchProductsByCategory(category);
  //         setProducts(data);
  //       } else {
  //         // Fall back to hardcoded data
  //         const data = getProductsByCategory(category);
  //         setProducts(data);
  //       }
  //     } catch (error) {
  //       console.error("Error loading products:", error);
  //       // Fallback to hardcoded data on error
  //       const data = getProductsByCategory(category);
  //       setProducts(data);
  //     } finally {
  //       setLoading(false);
  //     }
  //   };

  //   setLoading(true);
  //   loadProducts();
  // }, [category]);

  // const filtered = products;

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
        <div className="mb-8 flex justify-center">
          <Tabs value={category} onValueChange={setCategory}>
            <TabsList className="rounded-none bg-muted">
              {categories.map((cat) => (
                <TabsTrigger
                  key={cat.value}
                  value={cat.value}
                  className="rounded-none text-xs uppercase tracking-widest"
                >
                  {cat.label}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </div>

        {loading ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="animate-pulse bg-muted rounded-lg h-96" />
            ))}
          </div>
        ) : (
          <>
            {/* <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>

            {filtered.length === 0 && (
              <p className="py-20 text-center text-muted-foreground">
                No products found in this category.
              </p>
            )} */}
          </>
        )}
      </section>
    </div>
  );
};

export default Collection;
