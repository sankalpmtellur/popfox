import type { Metadata } from "next";
import "./globals.css";
import { CartDrawer } from "@/components/layout/cart-drawer";

export const metadata: Metadata = {
  title: { default: "POPFOX — Big Crunch. Little Guilt.", template: "%s | POPFOX" },
  description: "Flavoured roasted makhana crafted in India for everyday munching.",
  openGraph: { title: "POPFOX — Big Crunch. Little Guilt.", description: "Flavoured roasted makhana crafted in India for everyday munching.", type: "website" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}<CartDrawer /></body></html>;
}
