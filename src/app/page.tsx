import React, { Suspense } from "react";
import { connection } from "next/server";
import { db } from "@/lib/db";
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

async function DynamicHero() {
  await connection(); // ambil data terbaru setiap halaman dibuka

  let slides: { id: string; imageUrl: string }[] = [];

  try {
    const client = db as unknown as {
      orm: {
        public: {
          HeroSlide: { all: () => Promise<Array<Record<string, unknown>>> };
        };
      };
    };

    const rows = await client.orm.public.HeroSlide.all();

    slides = rows
      .filter((row) => row.status === "PUBLISHED")
      .sort((a, b) => Number(a.displayOrder) - Number(b.displayOrder))
      .map((row) => ({
        id: String(row.id),
        imageUrl: String(row.imageUrl),
      }));
  } catch (error) {
    console.error("Gagal mengambil hero slide:", error);
  }

  return <HeroSection slides={slides} />;
}

async function DynamicLatestNews() {
  const latestNews = await getLatestNews(2);
  return <LatestNewsSection articles={latestNews} />;
}

export default function ProfilHomePage() {
  return (
    <>
      {/* 1. Hero: gambar latar dari database */}
      <Suspense fallback={<HeroSection />}>
        <DynamicHero />
      </Suspense>

      {/* 2. Profil, Visi & Misi */}
      <ProfileVisionSection />

      {/* 3. Layanan */}
      <ServicesHighlightSection />

      {/* 4. Maksimal 2 Berita Terbaru */}
      <Suspense fallback={<NewsSectionFallback />}>
        <DynamicLatestNews />
      </Suspense>

      {/* 5. Peta Alamat */}
      <LocationMapSection />
    </>
  );
}