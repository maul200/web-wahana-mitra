"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { PhoneCall } from "lucide-react";
import { COMPANY_PROFILE } from "@/data/companyProfile";
import { SplitTextHeading, RevealBlock } from "@/components/motion/MotionPrimitives";

export interface HeroSlideItem {
  id: string;
  imageUrl: string;
}

interface HeroSectionProps {
  backgroundImageUrl?: string;
  slides?: HeroSlideItem[];
}

export default function HeroSection({
  backgroundImageUrl = "/images/hero1.webp",
  slides = [],
}: HeroSectionProps) {
  const { companyName, taglines } = COMPANY_PROFILE;

  const isUsingDefaultHero = slides.length === 0;

  // Maksimal 3 slide dari database; jika belum ada unggahan admin, tetap pakai backgroundImageUrl (/images/hero1.webp)
  const activeSlides: HeroSlideItem[] = !isUsingDefaultHero
    ? slides.slice(0, 3)
    : [{ id: "default-hero", imageUrl: backgroundImageUrl }];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const hasMultipleSlides = activeSlides.length > 1;

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % activeSlides.length);
  }, [activeSlides.length]);

  useEffect(() => {
    if (!hasMultipleSlides || isPaused) return;

    const timer = setInterval(() => {
      nextSlide();
    }, 6000);

    return () => clearInterval(timer);
  }, [hasMultipleSlides, isPaused, nextSlide]);

  const safeIndex = currentIndex >= activeSlides.length ? 0 : currentIndex;

  return (
    <section
      aria-label="Banner Utama Perusahaan"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative bg-[var(--color-bg-surface)]"
    >
      {/* Area Gambar & Teks Utama */}
      <div className="relative overflow-hidden bg-[var(--color-primary-hover)] text-[var(--color-text-inverse)]">
        {/* Gambar Latar Tajam & Terlihat Jelas (Otomatis berganti jika slide > 1) */}
        {activeSlides.map((slide, idx) => {
          const isActive = idx === safeIndex;
          return (
            <div
              key={slide.id}
              className={`absolute inset-0 bg-cover bg-center bg-no-repeat transition-opacity duration-1000 ease-in-out ${
                isActive ? "opacity-100" : "pointer-events-none opacity-0"
              }`}
              style={{ backgroundImage: `url('${slide.imageUrl}')` }}
              aria-hidden="true"
            />
          );
        })}

        {/* Scrim Gelap Natural Hanya di Area Teks agar Gambar Tetap Cerah */}
        <div
          className="absolute inset-0 bg-gradient-to-r from-[var(--color-text-primary)]/85 via-[var(--color-text-primary)]/50 to-transparent"
          aria-hidden="true"
        />

        <div className="relative mx-auto flex min-h-[480px] max-w-7xl flex-col justify-center px-4 pt-28 pb-20 sm:min-h-[540px] sm:px-6 sm:pt-32 sm:pb-24 lg:min-h-[620px] lg:px-8 lg:pt-36">
          <div className="max-w-3xl">
            <div className="mb-5 h-1 w-14 bg-[var(--color-accent)]" />
            <SplitTextHeading immediate splitBy="words" delay={0.1}>
              <h1 className="font-[family-name:var(--font-heading)] text-4xl font-extrabold uppercase leading-[1.12] tracking-tight text-[var(--color-text-inverse)] sm:text-5xl lg:text-[3.5rem]">
                {companyName}
              </h1>
            </SplitTextHeading>
          
            {/* 3 Tagline Utama: Vertikal 3 Baris dengan Garis Vertikal Kuning di Kiri (Mobile) & Horizontal (Desktop) */}
            <div className="mt-6 flex flex-col items-start gap-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-text-inverse)]/95 sm:mt-5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-4 sm:gap-y-2 sm:text-sm">
              {taglines.map((item, idx) => (
                <React.Fragment key={item}>
                  <span className="inline-flex items-center gap-2.5">
                    <span
                      aria-hidden="true"
                      className="h-4 w-[3px] shrink-0 bg-[var(--color-accent)] sm:hidden"
                    />
                    <span>{item}</span>
                  </span>
                  {idx < taglines.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="hidden text-[var(--color-accent)] sm:inline"
                    >
                      |
                    </span>
                  )}
                </React.Fragment>
              ))}
            </div>

            {/* Tombol Aksi Khusus Tablet & Desktop */}
            <div className="mt-9 hidden flex-wrap items-center gap-4 sm:flex">
              <Link
                href="/produk"
                className="inline-flex items-center justify-center rounded-md bg-[var(--color-accent)] px-6 py-3.5 text-sm font-semibold text-[var(--color-text-primary)] shadow-sm transition-colors hover:bg-[var(--color-accent-hover)]"
              >
                Lihat Katalog Produk
              </Link>
              <Link
                href="/kontak"
                className="inline-flex items-center justify-center gap-2 rounded-md border border-[var(--color-text-inverse)]/50 bg-[var(--color-text-primary)]/40 px-6 py-3.5 text-sm font-semibold text-[var(--color-text-inverse)] backdrop-blur-[2px] transition-colors hover:bg-[var(--color-text-primary)]/60"
              >
                <PhoneCall
                  className="h-4 w-4 shrink-0 text-[var(--color-accent)]"
                  aria-hidden="true"
                />
                <span>Hubungi Kami</span>
              </Link>
            </div>
          </div>
        </div>

        
        {/* Kredit Sumber Khusus Foto Bawaa */}
        {isUsingDefaultHero && (
          <div className="pointer-events-none absolute inset-x-0 bottom-8 z-10 sm:bottom-3.5">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <p className="text-[8px] font-light leading-none tracking-wide text-[var(--color-text-inverse)]/35 sm:text-[11px] sm:text-[var(--color-text-inverse)]/45">
                Sumber foto:{" "}
                <a
                  href="https://www.allmachines.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pointer-events-auto underline decoration-[var(--color-text-inverse)]/20 underline-offset-2 transition-colors hover:text-[var(--color-text-inverse)]/75"
                >
                  allmachines.com
                </a>
              </p>
            </div>
          </div>
        )}

        {/* Indikator Slide (Hanya muncul otomatis jika slide > 1) */}
        {hasMultipleSlides && (
          <div
            role="tablist"
            aria-label="Pilih gambar latar utama"
            className="absolute bottom-5 right-4 z-20 flex items-center gap-2 sm:bottom-6 sm:right-6 lg:right-8"
          >
            {activeSlides.map((slide, idx) => {
              const isSelected = idx === safeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-label={`Tampilkan gambar latar ${idx + 1}`}
                  onClick={() => setCurrentIndex(idx)}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    isSelected
                      ? "w-8 bg-[var(--color-accent)]"
                      : "w-3 bg-white/45 hover:bg-white/75"
                  }`}
                />
              );
            })}
          </div>
        )}
      </div>

      {/* Tombol Aksi Khusus Mobile: Rata Tengah Layar & Tepat di Perbatasan Gambar dan Latar Putih */}
      <div className="relative z-10 -mt-6 flex items-center justify-center gap-3 px-4 sm:hidden">
        <Link
          href="/produk"
          className="inline-flex max-w-[185px] flex-1 items-center justify-center rounded-md bg-[var(--color-accent)] px-4 py-3.5 text-center text-sm font-semibold text-[var(--color-text-primary)] shadow-md transition-colors hover:bg-[var(--color-accent-hover)]"
        >
          Lihat Katalog Produk
        </Link>
        <Link
          href="/kontak"
          className="inline-flex max-w-[185px] flex-1 items-center justify-center gap-2 rounded-md border border-[var(--color-text-inverse)]/55 bg-[var(--color-primary)]/65 px-4 py-3.5 text-center text-sm font-semibold text-[var(--color-text-inverse)] shadow-md backdrop-blur-[2px] transition-colors hover:bg-[var(--color-primary)]"
        >
          <PhoneCall
            className="h-4 w-4 shrink-0 text-[var(--color-accent)]"
            aria-hidden="true"
          />
          <span>Hubungi Kami</span>
        </Link>
      </div>
    </section>
  );
}