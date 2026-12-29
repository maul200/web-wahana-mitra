import type { Metadata } from "next";
import BeritaShowcase from "@/components/berita/BeritaShowcase";
import { contohBerita } from "@/data/berita";

export const metadata: Metadata = {
  title: "Berita Wahana Mitra Indonesia",
  description:
    "Informasi terbaru, perkembangan proyek, dan berita perusahaan Wahana Mitra Indonesia.",
};

export default function BeritaPage() {
  return <BeritaShowcase berita={contohBerita} />;
}