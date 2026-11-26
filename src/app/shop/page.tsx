import { SiteLayout } from "@/components/layout/site-layout";
import { ProductCard } from "@/components/products/product-card";
import { PageHero } from "@/components/sections/page-hero";
import { products } from "@/data/products";

export default function ShopPage() { return <SiteLayout><PageHero eyebrow="The lineup" title="Pick your crunch." copy="Two feel-good flavours, each roasted for a big, airy bite." /><section className="shell py-16 sm:py-22"><div className="mb-8 flex flex-wrap items-center justify-between gap-3"><p className="font-extrabold">All flavours</p><span className="rounded-full border-2 border-ink bg-white px-4 py-2 text-xs font-bold">{products.length} products</span></div><div className="grid gap-8 md:grid-cols-2">{products.map((product) => <ProductCard key={product.slug} product={product} />)}</div></section></SiteLayout>; }
