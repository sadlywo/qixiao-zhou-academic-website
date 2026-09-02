import type { Metadata } from "next";

import "./globals.css";

import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { defaultLocale } from "@/data/home-copy";
import { profile } from "@/data/profile";

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: {
    default: `${profile.chineseName} | ${profile.name}`,
    template: `%s | ${profile.name}`
  },
  description:
    "周琦骁的个人学术主页，研究方向包括鲁棒本体感知、惯性数据建模、物理信息时序学习、多传感器融合与复杂环境智能监测。",
  keywords: [
    "Qixiao Zhou",
    "Zhejiang University",
    "Intelligent Sensor Networks",
    "Robust Proprioception",
    "IMU",
    "MEMS",
    "Missing Data Imputation",
    "Physics-Informed Temporal Learning",
    "Multi-Sensor Fusion",
    "Marine Monitoring"
  ],
  icons: {
    icon: "/favicon.svg"
  },
  openGraph: {
    title: `${profile.chineseName} | ${profile.name}`,
    description:
      "Academic portfolio on robust proprioception, inertial sensing, physics-informed temporal learning, multi-sensor fusion, and marine monitoring.",
    url: profile.siteUrl,
    siteName: `${profile.name} Academic Portfolio`,
    locale: "zh_CN",
    type: "website"
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" data-lang={defaultLocale} data-scroll-behavior="smooth" suppressHydrationWarning>
      <body className="min-h-screen" suppressHydrationWarning>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
