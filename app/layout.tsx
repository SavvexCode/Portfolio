import type { Metadata } from "next";
import "./globals.css";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
export const metadata: Metadata = { title:"Savestar Banda — Portfolio", description:"The personal portfolio of Savestar Banda, a BSIT student and technology builder at MUBAS." };
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="en"><body><div className="site-shell"><SiteNav/><main>{children}</main><SiteFooter/></div></body></html>; }