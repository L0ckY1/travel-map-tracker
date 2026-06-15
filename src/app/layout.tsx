import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "我的旅行地图",
  description: "记录并可视化你去过的国家和地区。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
