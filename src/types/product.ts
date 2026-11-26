export type Product = {
  slug: "classic-salt-pepper" | "peri-peri";
  name: string;
  eyebrow: string;
  description: string;
  price: number;
  tone: "green" | "orange";
  flavourNotes: string[];
  available: boolean;
};

export type CartItem = Product & { quantity: number };
