import type { Metadata } from "next";
import { Signika } from "next/font/google";
import "./globals.css";
import { config } from "@/lib/config";
import { SiteFrame } from "@/components/site-frame";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-shell";
import { MuiProvider } from "@/components/mui-provider";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v16-appRouter";

const signika = Signika({ subsets: ["latin"], weight: ["300", "400", "500", "600", "700"], variable: "--font-signika", display: "swap" });

export const metadata: Metadata = { metadataBase: new URL(config.siteUrl), title: { default: "Dhruv Finserve | Your Personal Financial Services Partner", template: "%s | Dhruv Finserve" }, description: "Clear, approachable information across insurance, mutual funds, planning and lending. Speak with Dhruv Finserve to discuss your enquiry.", openGraph: { title: "Dhruv Finserve", description: "Your Personal Financial Services Partner", type: "website" } };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
 return <html lang="en" className={signika.variable}><body className={signika.className}><AppRouterCacheProvider options={{enableCssLayer:true}}><MuiProvider><SiteFrame header={<SiteHeader/>} footer={<SiteFooter/>}>{children}</SiteFrame></MuiProvider></AppRouterCacheProvider></body></html>;
}

