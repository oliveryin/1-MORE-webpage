import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { brand } from "@/data/site";

export const metadata: Metadata = {
  title: {
    default: `${brand.name} | 深圳后海综合体能训练场馆`,
    template: `%s | ${brand.name}`
  },
  description:
    "顽魔健身深圳后海门店，提供 CrossFit、HYROX、力量训练、普拉提、瑜伽、运动表现提升与社群活动。",
  metadataBase: new URL("https://1-more-fitness.example.com"),
  openGraph: {
    title: `${brand.name} | 深圳后海综合体能训练场馆`,
    description: brand.description,
    images: ["/images/venue/venue-09.webp"]
  }
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="zh-CN">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
