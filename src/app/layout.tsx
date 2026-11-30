import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";

export const metadata: Metadata = {
  title: "HAS#TAG CAFE — One Brand. Three Spaces. Two Destinations.",
  description:
    "Come for the food. Stay for the feeling. Visit HAS#TAG CAFE in Tumakuru, HERITAGE HAS#TAG CAFE in Mysuru, or enquire for the HAS#TAG Conference & Meeting Hall.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body id="top" className="min-h-screen flex flex-col bg-[#f5efe4] text-[#26382d]">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
