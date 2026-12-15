import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import FooterWrapper from "@/components/layout/FooterWrapper";
import FloatingChatWidget from "@/components/layout/FloatingChatWidget";
import SmoothScrollProvider from "@/components/motion/SmoothScrollProvider";
import { COMPANY_PROFILE } from "@/data/companyProfile";
import MainContentWrapper from "@/components/layout/MainContentWrapper";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  style: ["normal", "italic"],
  variable: "--font-jakarta",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: COMPANY_PROFILE.companyName,
  description:
    "Wahana Mitra Indonesia Group: penyediaan, penyewaan, serta layanan alat berat dan mesin industri di seluruh Indonesia.",
  icons: {
    icon: "/images/logowmi2.png",
    shortcut: "/images/logowmi2.png",
    apple: "/images/logowmi2.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${jakarta.variable} ${inter.variable}`}>
      <body className="flex min-h-screen flex-col bg-[var(--color-bg-base)] text-[var(--color-text-primary)] antialiased">
        <SmoothScrollProvider>
          <Navbar companyName={COMPANY_PROFILE.companyName} />
          <MainContentWrapper>{children}</MainContentWrapper>
          <FloatingChatWidget />
          <FooterWrapper />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}