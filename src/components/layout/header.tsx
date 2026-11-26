"use client";

import Image from "next/image";
import Link from "next/link";
import { Menu, Search, ShoppingBag, X } from "lucide-react";
import { useState } from "react";
import { useCart } from "@/store/cart";

const links = [{ href: "/shop", label: "Shop" }, { href: "/story", label: "Our Story" }, { href: "/why-makhana", label: "Why Makhana" }, { href: "/contact", label: "Contact" }];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const { items, setOpen } = useCart();
  const count = items.reduce((sum, item) => sum + item.quantity, 0);
  return <><div className="border-b-2 border-ink bg-green px-4 py-2 text-center text-[10px] font-extrabold tracking-[.13em] text-cream sm:text-xs">ROASTED, NEVER FRIED <span className="hidden sm:inline">• MADE IN INDIA • </span><span className="sm:hidden">• </span>FREE SHIPPING ABOVE ₹499</div><header className="sticky top-0 z-40 border-b-2 border-ink bg-cream/95 backdrop-blur"><div className="shell flex h-[4.25rem] items-center justify-between gap-4 py-2"><button onClick={() => setMenuOpen((value) => !value)} aria-label="Toggle navigation" className="grid h-10 w-10 place-items-center rounded-full border-2 border-ink bg-white lg:hidden">{menuOpen ? <X size={19} /> : <Menu size={20} />}</button><Link href="/" className="relative flex h-10 w-32 items-center sm:w-37"><Image src="/images/popfox-logo.png" alt="Popfox" fill sizes="150px" className="object-contain object-left" priority /></Link><nav aria-label="Main navigation" className="hidden items-center gap-7 lg:flex">{links.map((link) => <Link key={link.href} href={link.href} className="text-sm font-extrabold transition-colors hover:text-orange">{link.label}</Link>)}</nav><div className="ml-auto flex items-center gap-2"><button onClick={() => setSearchOpen((value) => !value)} aria-label="Search flavours" className="grid h-10 w-10 place-items-center rounded-full border-2 border-ink bg-white"><Search size={19} /></button><button onClick={() => setOpen(true)} aria-label={`Open shopping bag, ${count} items`} className="relative grid h-10 w-10 place-items-center rounded-full border-2 border-ink bg-yellow shadow-[2px_2px_0_#201c18]"><ShoppingBag size={19} />{count > 0 && <span className="absolute -right-2 -top-2 grid min-h-5 min-w-5 place-items-center rounded-full border-2 border-ink bg-orange px-1 text-[10px] font-black">{count}</span>}</button></div></div>{searchOpen && <form action="/shop" className="border-t-2 border-ink bg-muted p-3"><div className="shell flex gap-2"><input name="q" value={query} onChange={(event) => setQuery(event.target.value)} aria-label="Search flavours" autoFocus placeholder="Search flavours…" className="min-w-0 grow rounded-full border-2 border-ink bg-white px-5 py-2 text-sm outline-none focus:ring-2 focus:ring-orange" /><button className="button bg-yellow px-5 text-sm">Search</button></div></form>}{menuOpen && <nav aria-label="Mobile navigation" className="shell flex flex-col gap-1 border-t-2 border-ink py-3 lg:hidden">{links.map((link) => <Link onClick={() => setMenuOpen(false)} key={link.href} href={link.href} className="rounded-xl px-3 py-2 text-base font-extrabold hover:bg-yellow">{link.label}</Link>)}<Link onClick={() => setMenuOpen(false)} href="/faq" className="rounded-xl px-3 py-2 text-base font-extrabold hover:bg-yellow">FAQs</Link></nav>}</header></>;
}
