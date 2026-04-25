"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import ProductCard from "@/components/ProductCard";
import { Gem, Shield, Scissors } from "lucide-react";
import { Button } from "@/components/ui/button";

const HomePage = ({ products, children }: any) => {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <section className="relative overflow-hidden bg-primary">
        {/* Scrolling background */}
        <div className="absolute inset-0 z-0 flex w-[200%] animate-[scrollBg_40s_linear_infinite]">
          <Image
            src="https://i.ibb.co/fV6pcrRJ/All.jpg"
            alt=""
            width={1200}
            height={800}
            className="w-1/2 h-full object-cover"
          />
          <Image
            src="https://i.ibb.co/1fY7BVG7/1.jpg"
            alt=""
            width={1200}
            height={800}
            className="w-1/2 h-full object-cover"
          />
        </div>

        {/* Green overlay */}
        <div className="absolute inset-0 bg-primary/80 z-10"></div>

        {/* Gold pattern */}
        <div className="absolute inset-0 opacity-10 z-10">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `repeating-linear-gradient(
                45deg,
                transparent,
                transparent 35px,
                hsl(var(--gold) / 0.15) 35px,
                hsl(var(--gold) / 0.15) 36px
              )`,
            }}
          />
        </div>

        {/* Content */}
        <div className="max-w-7xl mx-auto relative z-20 flex min-h-[90vh] flex-col items-center justify-center py-20 text-center text-primary-foreground">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="font-display text-5xl font-bold leading-tight md:text-7xl">
              Looking for
              <br />
              <span className="text-secondary">elegant panjabis</span>?
            </h1>

            <p className="mx-auto mt-6 max-w-lg text-lg leading-relaxed opacity-80">
              RASM is bringing a premium collection designed for style, comfort,
              and tradition.
            </p>

            <Button
              asChild
              size="lg"
              className="mt-8 bg-secondary text-secondary-foreground hover:bg-secondary/90 rounded-none px-10 py-6 text-sm tracking-widest uppercase"
            >
              <Link href="/collection">Browse Collection</Link>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Featured */}
      <section className="max-w-7xl mx-auto py-20">
        <div className="mb-12 text-center">
          <span className="text-sm font-medium uppercase tracking-[0.3em] text-secondary">
            Curated for You
          </span>

          <h2 className="mt-2 font-display text-3xl font-bold text-foreground md:text-4xl">
            Our Collection
          </h2>
        </div>

        {children}

        <div className="mt-12 text-center">
          <Button
            asChild
            variant="outline"
            className="rounded-none px-10 py-5 text-sm tracking-widest uppercase border-primary text-primary hover:bg-primary hover:text-primary-foreground"
          >
            <Link href="/collection">View All</Link>
          </Button>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="border-y border-border bg-card py-16">
        <div className="max-w-7xl mx-auto grid gap-8 md:grid-cols-3">
          {[
            {
              icon: Gem,
              title: "Premium Quality",
              desc: "Only the finest fabrics and materials",
            },
            {
              icon: Scissors,
              title: "Expert Craftsmanship",
              desc: "Handcrafted by skilled artisans",
            },
            {
              icon: Shield,
              title: "Heritage Design",
              desc: "Rooted in centuries of tradition",
            },
          ].map(({ icon: Icon, title, desc }) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex flex-col items-center text-center"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
                <Icon className="h-6 w-6 text-primary" />
              </div>

              <h3 className="mt-4 font-display text-lg font-semibold">
                {title}
              </h3>

              <p className="mt-2 text-sm text-muted-foreground">{desc}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default HomePage;
