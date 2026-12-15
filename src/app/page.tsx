import React, { Suspense } from "react";
import { getLatestNews } from "@/lib/queries/home";
import HeroSection from "@/components/home/HeroSection";
import ProfileVisionSection from "@/components/home/ProfileVisionSection";
import ServicesHighlightSection from "@/components/home/ServicesHighlightSection";
import LatestNewsSection from "@/components/home/LatestNewsSection";
import LocationMapSection from "@/components/home/LocationMapSection";

function NewsSectionFallback() {
  return (
    <section className="border-b border-[var(--color-border)] bg-[var(--color-bg-surface)] py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="h-8 w-48 animate-pulse rounded bg-[var(--color-bg-subtle)]" />
        <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2">
          <div className="h-52 animate-pulse rounded-2xl bg-[var(--color-bg-subtle)]" />
          <div className="h-52 animate-pulse rounded-2xl bg-[var(--color-bg-subtle)]" />
        </div>
      </div>
    </section>
  );
}

async function DynamicLatestNews() {
  const latestNews = await getLatestNews(2);
  return <LatestNewsSection articles={latestNews} />;
}

export default function ProfilHomePage() {
  return (
    <>
      {/* 1. Hero dengan Latar Gambar & Overlay Nama Perusahaan + 3 Tagline */}
      <HeroSection />

      {/* 2. Penjelasan Profil, Visi & Misi, serta 2 Value (Profesional & Hal Terbaik) */}
      <ProfileVisionSection />

      {/* 3. Layanan (Highlight Layanan Utama + Layanan Tambahan) */}
      <ServicesHighlightSection />

      {/* 4. Maksimal 2 Berita Terbaru */}
      <Suspense fallback={<NewsSectionFallback />}>
        <DynamicLatestNews />
      </Suspense>

      {/* 5. Panel Besar Peta Alamat (Google Maps) */}
      <LocationMapSection />
    </>
  );
}