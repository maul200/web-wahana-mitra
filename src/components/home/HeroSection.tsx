"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { PhoneCall, ChevronLeft, ChevronRight } from "lucide-react";
import { COMPANY_PROFILE } from "@/data/companyProfile";
import { SplitTextHeading } from "@/components/motion/MotionPrimitives";

export interface HeroSlideItem {
  id: string;
  imageUrl: string;
}

interface HeroSectionProps {
  backgroundImageUrl?: string;
  slides?: HeroSlideItem[];
}

const arrowClass =
  "absolute top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/30 text-white backdrop-blur-[2px] transition-colors hover:bg-black/55 sm:h-12 sm:w-12";

export default function HeroSection({
  backgroundImageUrl = "/images/hero1.webp",
  slides = [],
}: HeroSectionProps) {
  const { companyName, taglines } = COMPANY_PROFILE;

  const isUsingDefaultHero = slides.length === 0;

  // Maksimal 3 slide dari database
  const activeSlides: HeroSlideItem[] = !isUsingDefaultHero
    ? slides.slice(0, 3)
    : [{ id: "default-hero", imageUrl: backgroundImageUrl }];

  const total = activeSlides.length;
  const [currentIndex, setCurrentIndex] = useState(0);
  const hasMultipleSlides = total > 1;
  const safeIndex = currentIndex >= total ? 0 : currentIndex;

  const nextSlide = () => setCurrentIndex((safeIndex + 1) % total);
  const prevSlide = () => setCurrentIndex((safeIndex - 1 + total) % total);

  // Ganti otomatis tiap 5 detik; hitungan diulang setelah foto berganti
  useEffect(() => {
    if (total <= 1) return;

    const timer = setTimeout(() => {
      setCurrentIndex((safeIndex + 1) % total);
    }, 2500);

    return () => clearTimeout(timer);
  }, [safeIndex, total]);

  return (
    <section
      aria-label="Banner Utama Perusahaan"
      className="relative bg-[var(--color-bg-surface)]"
    >
      <div className="relative overflow-hidden bg-[var(--color-primary-hover)] text-[var(--color-text-inverse)]">
        {/* Gambar latar */}
        {activeSlides.map((slide, idx) => (
          <div
            key={slide.id}
            className={`absolute inset-0 bg-cover bg-center bg-no-repeat transition-opacity duration-1000 ease-in-out ${
              idx === safeIndex ? "opacity-100" : "pointer-events-none opacity-0"
            }`}
            style={{ backgroundImage: `url('${slide.imageUrl}')` }}
            aria-hidden="true"
          />
        ))}

        <div
          className="absolute inset-0 bg-gradient-to-r from-[var(--color-text-primary)]/85 via-[var(--color-text-primary)]/50 to-transparent"
          aria-hidden="true"
        />

        <div className="relative mx-auto flex min-h-[480px] max-w-7xl flex-col justify-center px-14 pt-28 pb-20 sm:min-h-[540px] sm:px-16 sm:pt-32 sm:pb-24 lg:min-h-[620px] lg:px-20 lg:pt-36">
          <div className="max-w-3xl">
            <div className="mb-5 h-1 w-14 bg-[var(--color-accent)]" />
            <SplitTextHeading immediate splitBy="words" delay={0.1}>
              <h1 className="font-[family-name:var(--font-heading)] text-4xl font-extrabold uppercase leading-[1.12] tracking-tight text-[var(--color-text-inverse)] sm:text-5xl lg:text-[3.5rem]">
                {companyName}
              </h1>
            </SplitTextHeading>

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

        {/* Panah kiri dan kanan */}
        {hasMultipleSlides && (
          <>
            <button
              type="button"
              onClick={prevSlide}
              aria-label="Foto sebelumnya"
              className={`${arrowClass} left-2 sm:left-4`}
            >
              <ChevronLeft className="h-6 w-6" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={nextSlide}
              aria-label="Foto berikutnya"
              className={`${arrowClass} right-2 sm:right-4`}
            >
              <ChevronRight className="h-6 w-6" aria-hidden="true" />
            </button>
          </>
        )}
      </div>

      {/* Tombol aksi khusus mobile */}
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