"use client";

import { usePathname } from "next/navigation";
import Footer from "@/components/layout/Footer";

export default function FooterWrapper() {
  const pathname = usePathname();

  if (pathname === "/kontak") {
    return null;
  }

  return <Footer />;
}