import { notFound } from "next/navigation";
import { SiteLayout } from "@/components/layout/site-layout";
import { findProduct } from "@/data/products";
import { ProductDetail } from "./product-detail";

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) { const { slug } = await params; const product = findProduct(slug); if (!product) notFound(); return <SiteLayout><ProductDetail product={product} /></SiteLayout>; }
