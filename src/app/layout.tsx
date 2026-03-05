import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import ClientLayout from "./ClientLayout";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "传道图库 - 免费高清图片素材下载",
  description: "传道图库提供海量高清图片、手机屏保、图片素材下载服务。涵盖风景、人物、动漫、艺术等分类资源。",
  keywords: "图库,手机屏保,图片素材,高清图片,免费图片下载",
  authors: [{ name: "传道图库" }],
  openGraph: {
    title: "传道图库 - 免费高清图片素材下载",
    description: "传道图库提供海量高清图片、手机屏保、图片素材下载服务",
    type: "website",
    locale: "zh_CN",
    siteName: "传道图库",
  },
  alternates: {
    canonical: "https://image.chdaoai.com",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        {/* Google Analytics */}
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-0ST3RDGV7V"></script>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-0ST3RDGV7V');
            `,
          }}
        />
      </head>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased bg-gradient-to-br from-slate-50 via-white to-indigo-50 min-h-screen`}>
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
