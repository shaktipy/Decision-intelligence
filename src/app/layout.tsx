import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

const outfit = Outfit({
  variable: "--font-display",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Nexus | Decision Intelligence",
  description: "AI-Powered Decision Intelligence Platform",
};

import AppLayout from "@/components/layout/AppLayout";
import AIChat from "@/components/AIChat";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${outfit.variable}`}>
      <body>
        <AppLayout>{children}</AppLayout>
        <AIChat />
      </body>
    </html>
  );
}
