"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, MessageCircle } from "lucide-react";

export default function ProductDetails({ product }: any) {
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState<string | null>(null);

  if (!product) {
    return (
      <div className="min-h-screen bg-background">
        <div className="max-w-7xl mx-auto flex min-h-[50vh] flex-col items-center justify-center text-center">
          <h1 className="font-display text-3xl font-bold">Product Not Found</h1>

          <Button asChild variant="outline" className="mt-6">
            <Link href="/collection">Back to Collection</Link>
          </Button>
        </div>
      </div>
    );
  }

  const whatsappMessage = encodeURIComponent(
    `Hi! I'm interested in the "${product.name}"${
      selectedSize ? ` (Size: ${selectedSize})` : ""
    }. Can you share more details?`,
  );

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto py-8">
        <Link
          href="/collection"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Collection
        </Link>

        <div className="mt-8 grid gap-10 lg:grid-cols-2">
          {/* Images */}
          <div>
            <div className="aspect-[3/4] overflow-hidden rounded-lg border border-border bg-muted">
              <img
                src={product.images[selectedImage]}
                alt={product.name}
                width={700}
                height={900}
                className="h-full w-full object-cover"
              />
              {/* <Image
                src={product.images[selectedImage]}
                alt={product.name}
                width={700}
                height={900}
                className="h-full w-full object-cover"
              /> */}
            </div>

            {product.images.length > 1 && (
              <div className="mt-4 flex gap-3">
                {product.images.map((img: string, i: number) => (
                  <button
                    key={i}
                    onClick={() => setSelectedImage(i)}
                    className={`h-20 w-20 overflow-hidden rounded border-2 transition-colors ${
                      i === selectedImage ? "border-primary" : "border-border"
                    }`}
                  >
                    {/* <Image
                      src={img}
                      alt=""
                      width={100}
                      height={100}
                      className="h-full w-full object-cover"
                    /> */}
                    <img
                      src={img}
                      alt=""
                      width={100}
                      height={100}
                      className="h-full w-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Details */}
          <div>
            <Badge
              variant="secondary"
              className="rounded-none text-xs uppercase tracking-widest"
            >
              {product.category}
            </Badge>

            <h1 className="mt-3 font-display text-3xl font-bold md:text-4xl">
              {product.name}
            </h1>

            <p className="mt-2 text-2xl font-bold text-primary">
              ৳ {product.price.toLocaleString()}
            </p>

            <p className="mt-6 leading-relaxed text-muted-foreground">
              {product.description}
            </p>

            {/* Sizes */}
            <div className="mt-8">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-sm font-semibold uppercase tracking-wider">
                  Select Size
                </h3>

                <Link
                  href="/size-guide"
                  className="text-xs text-primary hover:underline"
                >
                  Size Guide
                </Link>
              </div>

              <div className="mt-3 flex gap-3">
                {product.sizes.map((size: string) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`flex h-12 w-12 items-center justify-center border text-sm font-medium transition-colors ${
                      selectedSize === size
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border hover:border-primary"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* CTA */}
            <Button
              asChild
              size="lg"
              className="mt-10 w-full rounded-none bg-accent text-accent-foreground hover:bg-accent/90 py-6 text-sm uppercase tracking-widest"
            >
              <a
                href={`https://wa.me/8801632963486?text=${whatsappMessage}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="mr-2 h-5 w-5" />
                Contact to Order
              </a>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
