import type { Product } from "@/types/product";

export const products: Product[] = [
  {
    slug: "classic-salt-pepper",
    name: "Classic Salt & Pepper Makhana",
    eyebrow: "Timeless crunch",
    description: "Crisp sea salt meets freshly cracked black pepper on light roasted lotus seeds.",
    price: 150,
    tone: "green",
    flavourNotes: ["Sea salt", "Cracked black pepper", "Roasted makhana"],
    available: true,
  },
  {
    slug: "peri-peri",
    name: "Peri Peri Makhana",
    eyebrow: "Bold & zesty",
    description: "Fiery chilli, tangy citrus, and aromatic herbs tossed over crunchy roasted makhana.",
    price: 150,
    tone: "orange",
    flavourNotes: ["Chilli", "Tangy citrus", "Aromatic herbs"],
    available: true,
  },
];

export const findProduct = (slug: string) => products.find((product) => product.slug === slug);
