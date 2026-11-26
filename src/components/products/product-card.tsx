"use client";

import Link from "next/link";
import { ShoppingBag, ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { useCart } from "@/store/cart";
import type { Product } from "@/types/product";
import { ProductPack } from "./product-pack";

export function ProductCard({ product }: { product: Product }) {
  const [quantity, setQuantity] = useState(1);
  const add = useCart((state) => state.add);
  const warm = product.tone === "orange";
  return <article className={`outline-card flex h-full flex-col overflow-hidden p-5 sm:p-7 ${warm ? "bg-[#ffe0d5]" : "bg-[#c1ffdb]"}`}>
    <div className="flex items-start justify-between gap-3"><div><p className="text-xs font-extrabold uppercase tracking-[.17em]">{product.eyebrow}</p><h3 className="display mt-2 text-3xl sm:text-4xl">{product.name}</h3></div><span className="rounded-full border-2 border-ink bg-cream px-3 py-1 font-bold">₹{product.price}</span></div>
    <p className="mt-3 max-w-md text-sm leading-6">{product.description}</p>
    <Link href={`/products/${product.slug}`} className="mt-4 inline-flex items-center gap-1 text-sm font-extrabold underline underline-offset-4">Flavour details <ArrowUpRight size={15} /></Link>
    <div className="my-3 grow"><ProductPack product={product} /></div>
    <div className="flex flex-wrap items-center justify-between gap-3 border-t-2 border-ink pt-4"><div className="flex items-center rounded-full border-2 border-ink bg-cream p-1"><button aria-label="Decrease quantity" onClick={() => setQuantity((value) => Math.max(1, value - 1))} className="grid h-8 w-8 place-items-center rounded-full font-bold">−</button><span className="w-7 text-center text-sm font-extrabold">{quantity}</span><button aria-label="Increase quantity" onClick={() => setQuantity((value) => value + 1)} className="grid h-8 w-8 place-items-center rounded-full font-bold">+</button></div><button onClick={() => add(product, quantity)} className={`button flex-1 ${warm ? "bg-orange" : "bg-yellow"}`}><ShoppingBag size={17} /> Add to Bag</button></div>
  </article>;
}
