export interface Product {
  id: string;
  name: string;
  price: number;
  category: "casual" | "festive" | "premium";
  description: string;
  sizes: string[];
  images: string[];
  featured: boolean;
}

export const products: Product[] = [
  {
    id: "1",
    name: "Royal Embroidered Panjabi",
    price: 3500,
    category: "premium",
    description:
      "Handcrafted with intricate gold thread embroidery on premium cotton fabric. Perfect for weddings and grand celebrations.",
    sizes: ["S", "M", "L", "XL", "XXL"],
    images: [
      "https://i.ibb.co.com/JR4xpnZD/1.jpg",
      "https://i.ibb.co.com/6JRcDr3z/2.jpg",
      "https://i.ibb.co.com/Jwq5Sd5D/3.jpg",
    ],
    featured: true,
  },
  {
    id: "2",
    name: "Classic White Cotton Panjabi",
    price: 1800,
    category: "casual",
    description:
      "Timeless white cotton Panjabi with subtle stitching details. Breathable fabric ideal for everyday wear.",
    sizes: ["S", "M", "L", "XL"],
    images: [
      "https://i.ibb.co.com/QF8B9VK5/4.jpg",
      "https://i.ibb.co.com/9khFZHzq/5.jpg",
      "https://i.ibb.co.com/cXSyjD64/6.jpg",
    ],
    featured: true,
  },
  {
    id: "3",
    name: "Festive Silk Blend Panjabi",
    price: 4200,
    category: "festive",
    description:
      "Luxurious silk-cotton blend with ornamental buttons and contrast piping. A standout piece for Eid and weddings.",
    sizes: ["M", "L", "XL", "XXL"],
    images: [
      "https://i.ibb.co.com/XrtYM467/Gemini-Generated-Image-anw2bnanw2bnanw2.jpg",
      "https://i.ibb.co.com/N2xCFHYr/Gemini-Generated-Image-j0tqenj0tqenj0tq.jpg",
      "https://i.ibb.co.com/3y45ybtR/Gemini-Generated-Image-py8netpy8netpy8n.jpg",
    ],
    featured: true,
  },
  {
    id: "4",
    name: "Midnight Blue Panjabi",
    price: 2200,
    category: "casual",
    description:
      "Deep midnight blue with a modern slim fit. Features chest pocket and cuffed sleeves.",
    sizes: ["S", "M", "L", "XL"],
    images: [
      "https://i.ibb.co.com/vxSQs5X8/PR-08.jpg",
      "https://i.ibb.co.com/h1nCLynD/RO04.jpg",
      "https://i.ibb.co.com/27WLppdG/RP-01.jpg",
    ],
    featured: false,
  },
  {
    id: "5",
    name: "Heritage Jamdani Panjabi",
    price: 5500,
    category: "premium",
    description:
      "Authentic Jamdani weave Panjabi showcasing centuries-old Bengali craftsmanship.",
    sizes: ["M", "L", "XL"],
    images: [
      "https://i.ibb.co.com/v2Vdrxw/RP-03.jpg",
      "https://i.ibb.co.com/hF32Qddt/RP-06.jpg",
      "https://i.ibb.co.com/B2K4f8Tr/RP-01.jpg",
    ],
    featured: true,
  },
  {
    id: "6",
    name: "Olive Green Everyday Panjabi",
    price: 1600,
    category: "casual",
    description:
      "Comfortable olive green cotton Panjabi with relaxed fit. Perfect for daily wear.",
    sizes: ["S", "M", "L", "XL", "XXL"],
    images: [
      "https://i.ibb.co.com/whvb4fr3/RP01.jpg",
      "https://i.ibb.co.com/hFMmh166/RP-01.jpg",
      "https://i.ibb.co.com/HTSWFNYR/RP02.jpg",
    ],
    featured: false,
  },
  {
    id: "7",
    name: "Golden Celebration Panjabi",
    price: 4800,
    category: "festive",
    description:
      "Golden fabric with intricate paisley embroidery designed for special celebrations.",
    sizes: ["S", "M", "L", "XL"],
    images: [
      "https://i.ibb.co.com/XxmBp3Fr/RP03.jpg",
      "https://i.ibb.co.com/KzcC63f4/RP-03.jpg",
      "https://i.ibb.co.com/v47xV3vF/RP-04.jpg",
    ],
    featured: true,
  },
  {
    id: "8",
    name: "Charcoal Linen Panjabi",
    price: 2500,
    category: "casual",
    description:
      "Premium linen fabric in charcoal grey. Wrinkle-resistant and breathable.",
    sizes: ["M", "L", "XL", "XXL"],
    images: [
      "https://i.ibb.co.com/NnWySLtK/RP05.jpg",
      "https://i.ibb.co.com/B5crvB81/RP-05.jpg",
      "https://i.ibb.co.com/vCbdYvyT/RP06.jpg",
    ],
    featured: false,
  },
  {
    id: "9",
    name: "Maroon Velvet Panjabi",
    price: 6000,
    category: "premium",
    description:
      "Rich maroon velvet Panjabi with gold cufflinks and embroidered collar.",
    sizes: ["S", "M", "L", "XL"],
    images: [
      "https://i.ibb.co.com/vCkx7YqV/Rp08.jpg",
      "https://i.ibb.co.com/v6gVNHdM/Whats-App-Image-2026-03-02-at-11-55-05-PM.jpg",
      "https://i.ibb.co.com/9mfRCwQc/Whats-App-Image-2026-03-03-at-1-55-07-PM.jpg",
      "https://i.ibb.co.com/H9vM1zp/Whats-App-Image-2026-03-03-at-12-40-16-AM.jpg",
      "https://i.ibb.co.com/bjwKtNpj/Whats-App-Image-2026-03-06-at-10-31-40-PM.jpg",
    ],
    featured: true,
  },
];

export const getProductById = (id: string) => products.find((p) => p.id === id);
export const getFeaturedProducts = () => products.filter((p) => p.featured);
export const getProductsByCategory = (category: string) =>
  category === "all"
    ? products
    : products.filter((p) => p.category === category);
