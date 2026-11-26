import { Footer } from "./footer";
import { Header } from "./header";

export function SiteLayout({ children }: { children: React.ReactNode }) { return <><Header /><main>{children}</main><Footer /></>; }
