import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Hemachandiran R — AI & Automation Terminal",
  description:
    "Interactive 3D portfolio of Hemachandiran R, B.Tech IT student. Explore academic projects, databases, data analysis, automation & AI skills, and contact info inside a futuristic developer room.",
  keywords: [
    "Hemachandiran R",
    "portfolio",
    "3D portfolio",
    "React Three Fiber",
    "Python automation",
    "AI",
    "data analysis",
  ],
  authors: [{ name: "Hemachandiran R" }],
  icons: {
    icon: "https://z-cdn.chatglm.cn/z-ai/static/logo.svg",
  },
  openGraph: {
    title: "Hemachandiran R — AI & Automation Terminal",
    description:
      "Interactive 3D portfolio. Click objects in a futuristic developer room to explore projects, databases, data analysis, AI skills, and contact info.",
    url: "https://chat.z.ai",
    siteName: "Hemachandiran R Portfolio",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hemachandiran R — AI & Automation Terminal",
    description: "Interactive 3D portfolio. Click to explore.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
