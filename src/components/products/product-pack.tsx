import { Sparkles } from "lucide-react";
import type { Product } from "@/types/product";

export function ProductPack({ product, small = false }: { product: Product; small?: boolean }) {
  const orange = product.tone === "orange";
  return <div aria-label={`${product.name} illustrated pack`} className={`relative mx-auto grid aspect-[.72] ${small ? "w-36" : "w-52 sm:w-60"} place-items-center`}>
    <span className={`absolute top-4 left-0 h-12 w-12 rounded-full border-2 border-ink ${orange ? "bg-yellow" : "bg-orange"}`} />
    <span className={`absolute right-0 bottom-8 h-8 w-8 rounded-full border-2 border-ink ${orange ? "bg-orange" : "bg-yellow"}`} />
    <div className={`relative z-10 flex h-[88%] w-[76%] flex-col overflow-hidden rounded-[1.25rem_1.25rem_2rem_2rem] border-2 border-ink p-3 text-center shadow-[5px_6px_0_#201c18] ${orange ? "bg-orange" : "bg-[#b7e5c6]"}`}>
      <div className="mx-auto h-3 w-2/3 rounded-b-full border-x-2 border-b-2 border-ink bg-cream" />
      <p className="mt-3 text-[8px] font-extrabold tracking-[.23em]">POPFOX</p>
      <div className="my-auto">
        <span className="display block text-2xl leading-[.8]">{orange ? "PERI" : "SALT"}</span>
        <span className="display block text-2xl leading-[.9]">{orange ? "PERI" : "& PEPPER"}</span>
        <p className="mt-2 text-[8px] font-bold uppercase tracking-[.15em]">Roasted makhana</p>
      </div>
      <div className={`grid aspect-square place-items-center rounded-full border-2 border-ink ${orange ? "bg-yellow" : "bg-cream"}`}><Sparkles size={30} strokeWidth={2.5} /></div>
    </div>
  </div>;
}
