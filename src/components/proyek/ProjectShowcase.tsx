"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import type { ProjectItem } from "@/data/projects";

interface ProjectShowcaseProps {
  projects: ProjectItem[];
}

/**
 * InvertedCorner SVG dengan ukuran 28x28px dan bleed 2px via path negatif
 * agar selalu menutup celah subpixel di scaling 125%/150% tanpa coakan.
 */
function InvertedCorner({
  className = "",
  rotate = 0,
}: {
  className?: string;
  rotate?: 0 | 90 | 180 | 270;
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 28 28"
      className={`pointer-events-none h-[28px] w-[28px] shrink-0 overflow-visible fill-[var(--color-bg-base)] ${className}`}
      style={{ transform: `rotate(${rotate}deg)` }}
    >
      <path d="M-2 -2H30V0C12.536 0 0 12.536 0 30H-2V-2Z" />
    </svg>
  );
}

/**
 * Menghitung jarak terpendek melingkar (circular offset) antara indeks kartu
 * dan indeks yang sedang berada di tengah agar carousel looping tanpa ujung kosong.
 */
function getCircularOffset(index: number, centerIndex: number, total: number) {
  let diff = index - centerIndex;
  const half = Math.floor(total / 2);
  if (diff > half) diff -= total;
  if (diff < -half) diff += total;
  return diff;
}

export default function ProjectShowcase({ projects }: ProjectShowcaseProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [focusedIndex, setFocusedIndex] = useState(0);
  const heroRef = useRef<HTMLElement>(null);

  const total = projects.length;
  const activeProject = projects[activeIndex] ?? projects[0];

  const handlePrev = () => {
    const nextIdx = (activeIndex - 1 + total) % total;
    setActiveIndex(nextIdx);
    setFocusedIndex(nextIdx);
  };

  const handleNext = () => {
    const nextIdx = (activeIndex + 1) % total;
    setActiveIndex(nextIdx);
    setFocusedIndex(nextIdx);
  };

  // Geser carousel bawah saja tanpa mengubah proyek aktif di hero atau scroll vertikal
  const handleCarouselPrev = () => {
    setFocusedIndex((prev) => (prev - 1 + total) % total);
  };

  const handleCarouselNext = () => {
    setFocusedIndex((prev) => (prev + 1) % total);
  };

  const handleSelectFromCard = (idx: number) => {
    setFocusedIndex(idx);
    setActiveIndex(idx);
    heroRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  if (!activeProject) return null;

  return (
    <div className="min-h-screen bg-[var(--color-bg-base)] font-[family-name:var(--font-body)] pt-24 pb-16 sm:pt-28 lg:pt-32">
      {/* =================================================================
          1. HERO ATAS (Lebar identik Navbar, tanpa outline abu, cutout presisi)
         ================================================================= */}
      <section
        ref={heroRef}
        className="w-full scroll-mt-24 px-3 sm:scroll-mt-28 sm:px-6 lg:px-8"
      >
        <div className="relative mx-auto max-w-7xl">
          {/* Kanvas Gambar Utama */}
          <div className="relative h-[460px] w-full overflow-hidden rounded-[1.75rem] bg-[var(--color-primary)] sm:h-[520px] lg:h-[590px]">
            <AnimatePresence mode="wait">
              <motion.img
                key={activeProject.id}
                src={activeProject.heroImage}
                alt={`${activeProject.title} - ${activeProject.unitSeries}`}
                initial={{ opacity: 0.25, scale: 1.04 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0.25, scale: 0.99 }}
                transition={{ duration: 0.45, ease: "easeOut" }}
                className="h-full w-full object-cover"
              />
            </AnimatePresence>

            {/* Scrim Gradient untuk keterbacaan overlay kiri bawah */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[var(--color-primary)]/90 via-[var(--color-primary)]/20 to-transparent"
            />

            {/* TOMBOL PANAH KIRI / KANAN KECIL DI TENGAH TEPI HERO */}
            <div className="absolute inset-x-3 top-1/2 z-20 flex -translate-y-1/2 items-center justify-between sm:inset-x-5">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Proyek sebelumnya"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-[var(--color-primary)]/60 text-white backdrop-blur-md transition-colors hover:border-[var(--color-accent)] hover:bg-[var(--color-primary)]/85 active:scale-95 sm:h-11 sm:w-11"
              >
                <svg
                  className="h-4 w-4 sm:h-5 sm:w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
              </button>

              <button
                type="button"
                onClick={handleNext}
                aria-label="Proyek berikutnya"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-[var(--color-primary)]/60 text-white backdrop-blur-md transition-colors hover:border-[var(--color-accent)] hover:bg-[var(--color-primary)]/85 active:scale-95 sm:h-11 sm:w-11"
              >
                <svg
                  className="h-4 w-4 sm:h-5 sm:w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </button>
            </div>

            {/* OVERLAY UTAMA KIRI BAWAH: Nama Proyek, Tempat & Rentang Waktu */}
            <div className="absolute right-0 bottom-0 left-0 z-10 p-6 pr-36 sm:p-8 sm:pr-52 lg:p-10 lg:pr-64">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeProject.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.35, ease: "easeOut" }}
                >
                  <p className="font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-accent)]">
                    {activeProject.period}
                  </p>
                  <h1 className="mt-1.5 font-[family-name:var(--font-heading)] text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
                    {activeProject.title}
                  </h1>
                  <p className="mt-1.5 text-sm font-medium text-white/85 sm:text-base lg:text-lg">
                    {activeProject.location}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* CUTOUT POJOK KIRI ATAS */}
          <div className="absolute -top-px -left-px z-20 rounded-br-[1.75rem] bg-[var(--color-bg-base)] pt-3 pr-6 pb-3.5 pl-5 ring-1 ring-[var(--color-bg-base)] sm:pt-3.5 sm:pr-7 sm:pb-4 sm:pl-6">
            <span className="font-[family-name:var(--font-heading)] text-xs font-extrabold uppercase tracking-[0.16em] text-[var(--color-primary)] sm:text-sm">
              {activeProject.serviceLabel}
            </span>
            <InvertedCorner
              className="absolute top-0 -right-[27px]"
              rotate={0}
            />
            <InvertedCorner
              className="absolute -bottom-[27px] left-0"
              rotate={0}
            />
          </div>

          {/* CUTOUT POJOK KANAN ATAS */}
          <div className="absolute -top-px -right-px z-20 rounded-bl-[1.75rem] bg-[var(--color-bg-base)] pt-3 pr-5 pb-3.5 pl-6 ring-1 ring-[var(--color-bg-base)] sm:pt-3.5 sm:pr-6 sm:pb-4 sm:pl-7">
            <span className="font-[family-name:var(--font-mono)] text-xs font-bold tracking-wider text-[var(--color-primary)] sm:text-sm">
              {activeProject.unitSeries}
            </span>
            <InvertedCorner
              className="absolute top-0 -left-[27px]"
              rotate={90}
            />
            <InvertedCorner
              className="absolute right-0 -bottom-[27px]"
              rotate={90}
            />
          </div>

          {/* CUTOUT POJOK KANAN BAWAH: Thumbnail Unit */}
          <div className="absolute -right-px -bottom-px z-20 rounded-tl-[1.75rem] bg-[var(--color-bg-base)] pt-3 pr-0 pb-0 pl-3 ring-1 ring-[var(--color-bg-base)] sm:pt-3.5 sm:pl-3.5">
            <InvertedCorner
              className="absolute -top-[27px] right-0"
              rotate={180}
            />
            <InvertedCorner
              className="absolute bottom-0 -left-[27px]"
              rotate={180}
            />
            <div className="relative h-24 w-28 overflow-hidden rounded-[1.25rem] bg-[var(--color-bg-surface)] sm:h-32 sm:w-40 lg:h-36 lg:w-48">
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeProject.id}
                  src={activeProject.unitImage}
                  alt={`Unit ${activeProject.unitSeries}`}
                  initial={{ opacity: 0, scale: 1.08 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35 }}
                  className="h-full w-full object-cover"
                />
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          2. BAGIAN TENGAH (Foto Unit selalu persegi 1:1 di desktop)
         ================================================================= */}
      <section className="mt-12 w-full px-3 sm:mt-16 sm:px-6 lg:px-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeProject.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="mx-auto flex max-w-7xl flex-col gap-8 rounded-[1.75rem] border border-[var(--color-border)] bg-[var(--color-bg-surface)] p-5 sm:p-8 lg:flex-row lg:items-center lg:gap-10 lg:p-9"
          >
            {/* Kiri: Foto Unit Persegi Murni (1:1 terkunci) */}
            <div className="relative aspect-square w-full shrink-0 overflow-hidden rounded-[1.25rem] bg-[var(--color-bg-subtle)] sm:max-w-[340px] lg:h-[320px] lg:w-[320px]">
              <img
                src={activeProject.unitImage}
                alt={`Detail unit ${activeProject.unitSeries}`}
                className="h-full w-full object-cover"
              />
              <div className="absolute bottom-3 left-3 rounded-lg bg-[var(--color-primary)]/90 px-3 py-1.5 backdrop-blur-sm">
                <span className="font-[family-name:var(--font-mono)] text-[11px] font-bold tracking-wider text-white">
                  {activeProject.unitSeries}
                </span>
              </div>
            </div>

            {/* Kanan: Judul, Deskripsi Singkat, Klien & Lingkup Pekerjaan */}
            <div className="flex flex-1 flex-col justify-center">
              <h2 className="font-[family-name:var(--font-heading)] text-2xl font-extrabold tracking-tight text-[var(--color-primary)] sm:text-3xl">
                {activeProject.title}, {activeProject.location}
              </h2>

              <p className="mt-3.5 text-sm leading-relaxed text-[var(--color-text-muted)] sm:text-base">
                {activeProject.shortDescription}
              </p>

              {/* Info Klien & Lingkup Pekerjaan */}
              <div className="mt-6 grid grid-cols-1 gap-4 border-t border-[var(--color-border)] pt-5 sm:grid-cols-2">
                <div>
                  <p className="font-[family-name:var(--font-mono)] text-[11px] font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">
                    Klien / Mitra
                  </p>
                  <p className="mt-1 text-sm font-bold text-[var(--color-text-primary)]">
                    {activeProject.client}
                  </p>
                </div>

                <div>
                  <p className="font-[family-name:var(--font-mono)] text-[11px] font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">
                    Lingkup Pekerjaan
                  </p>
                  <ul className="mt-1.5 space-y-2">
                    {activeProject.scope.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-xs font-medium leading-5 text-[var(--color-text-primary)] sm:text-sm"
                      >
                        <svg
                          aria-hidden="true"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="mt-[2px] h-[16px] w-[16px] shrink-0 text-[var(--color-accent)]"
                        >
                          {/* Boom (lengan miring naik) & Arm (lengan turun) */}
                          <path d="M3 18L11 6L17 12" />
                          {/* Sendi/pivot */}
                          <circle
                            cx="11"
                            cy="6"
                            r="1.5"
                            fill="currentColor"
                            stroke="none"
                          />
                          {/* Bucket (wadah pengeruk) */}
                          <path d="M14.5 13.5H20L19 18.5C18.5 19.5 17 20 15.5 19.5L13.5 18L14.5 13.5Z" />
                        </svg>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link
                  href="/kontak"
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--color-primary)] px-6 py-2.5 text-sm font-bold text-[var(--color-text-inverse)] transition-colors hover:bg-[var(--color-primary-hover)] active:scale-95"
                >
                  <span>Konsultasi Proyek Serupa</span>
                  <span aria-hidden="true">↗</span>
                </Link>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </section>

      {/* =================================================================
          3. BAGIAN BAWAH (Infinite Centered Coverflow Carousel)
             - Arrow selalu ada di tepi kiri & kanan layar (transparansi tipis)
             - Arrow di sisi kiri & kanan kartu tengah hanya tampil di desktop/tablet
         ================================================================= */}
      <section className="mt-16 overflow-x-clip border-t border-[var(--color-border)] bg-[var(--color-bg-subtle)]/65 py-14 sm:mt-20 sm:py-16">
        <div className="w-full px-3 sm:px-6 lg:px-8">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
            <h2 className="font-[family-name:var(--font-heading)] text-2xl font-extrabold tracking-tight text-[var(--color-primary)] sm:text-3xl">
              Proyek Lainnya
            </h2>
          </div>
        </div>

        {/* Panggung Coverflow Looping */}
        <div className="relative mt-10 flex h-[390px] w-full items-center justify-center sm:h-[420px]">
          {/* Arrow Tepi Kiri Layar (tampil di mobile & desktop, transparan tipis) */}
          <button
            type="button"
            onClick={handleCarouselPrev}
            aria-label="Geser proyek ke kiri"
            className="absolute top-1/2 left-2 z-40 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[var(--color-border)]/70 bg-[var(--color-bg-surface)]/70 text-[var(--color-primary)] backdrop-blur-sm transition-colors hover:border-[var(--color-primary)] hover:bg-[var(--color-bg-surface)]/95 active:scale-95 sm:left-4 sm:h-12 sm:w-12"
          >
            <svg
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>

          {/* Arrow Tepi Kanan Layar (tampil di mobile & desktop, transparan tipis) */}
          <button
            type="button"
            onClick={handleCarouselNext}
            aria-label="Geser proyek ke kanan"
            className="absolute top-1/2 right-2 z-40 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[var(--color-border)]/70 bg-[var(--color-bg-surface)]/70 text-[var(--color-primary)] backdrop-blur-sm transition-colors hover:border-[var(--color-primary)] hover:bg-[var(--color-bg-surface)]/95 active:scale-95 sm:right-4 sm:h-12 sm:w-12"
          >
            <svg
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>

          {projects.map((item, idx) => {
            const offset = getCircularOffset(idx, focusedIndex, total);
            const absOffset = Math.abs(offset);
            const isFocused = offset === 0;
            const isActive = idx === activeIndex;
            const isVisible = absOffset <= 3;

            const xTranslate = offset * 285;
            const scale = isFocused ? 1.12 : absOffset === 1 ? 0.94 : 0.84;
            const opacity = !isVisible
              ? 0
              : isFocused
                ? 1
                : absOffset === 1
                  ? 0.92
                  : 0.65;

            return (
              <motion.div
                key={item.id}
                initial={false}
                animate={{
                  x: xTranslate,
                  scale,
                  y: isFocused ? -10 : 0,
                  opacity,
                  zIndex: 30 - absOffset * 5,
                }}
                whileHover={{
                  y: isFocused ? -12 : -6,
                }}
                transition={{
                  type: "spring",
                  stiffness: 240,
                  damping: 26,
                  mass: 0.9,
                }}
                style={{
                  pointerEvents: isVisible ? "auto" : "none",
                }}
                className="absolute"
              >
                {/* Arrow Sisi Kiri & Kanan Kartu Tengah (hanya di tablet/desktop, sembunyi di mobile) */}
                {isFocused && (
                  <>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleCarouselPrev();
                      }}
                      aria-label="Kartu sebelumnya"
                      className="absolute top-1/2 -left-5 z-30 hidden h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--color-bg-surface)]/85 text-[var(--color-primary)] backdrop-blur-sm transition-colors hover:border-[var(--color-primary)] hover:bg-[var(--color-primary)] hover:text-white active:scale-95 sm:inline-flex"
                    >
                      <svg
                        className="h-4 w-4"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M15 19l-7-7 7-7"
                        />
                      </svg>
                    </button>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleCarouselNext();
                      }}
                      aria-label="Kartu berikutnya"
                      className="absolute top-1/2 -right-5 z-30 hidden h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--color-bg-surface)]/85 text-[var(--color-primary)] backdrop-blur-sm transition-colors hover:border-[var(--color-primary)] hover:bg-[var(--color-primary)] hover:text-white active:scale-95 sm:inline-flex"
                    >
                      <svg
                        className="h-4 w-4"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M9 5l7 7-7 7"
                        />
                      </svg>
                    </button>
                  </>
                )}

                <button
                  type="button"
                  onClick={() => handleSelectFromCard(idx)}
                  className={`group flex h-[310px] w-[250px] flex-col overflow-hidden rounded-2xl border-2 text-left transition-colors sm:h-[330px] sm:w-[270px] ${
                    isActive
                      ? "border-[var(--color-accent)] bg-[var(--color-primary)]"
                      : isFocused
                        ? "border-[var(--color-primary)] bg-[var(--color-bg-surface)]"
                        : "border-[var(--color-border)] bg-[var(--color-bg-surface)] hover:border-[var(--color-primary)]/60"
                  }`}
                >
                  <div className="relative h-44 w-full overflow-hidden sm:h-48">
                    <img
                      src={item.heroImage}
                      alt={item.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span
                      className={`absolute top-3 left-3 rounded-md px-2.5 py-1 font-[family-name:var(--font-mono)] text-[10px] font-bold uppercase tracking-wider ${
                        isActive
                          ? "bg-[var(--color-accent)] text-[var(--color-primary)]"
                          : "bg-[var(--color-primary)]/85 text-white backdrop-blur-xs"
                      }`}
                    >
                      {item.unitSeries}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-4">
                    <div>
                      <h3
                        className={`line-clamp-1 font-[family-name:var(--font-heading)] text-base font-extrabold tracking-tight ${
                          isActive
                            ? "text-white"
                            : "text-[var(--color-primary)]"
                        }`}
                      >
                        {item.title}
                      </h3>
                      <p
                        className={`mt-1 line-clamp-1 text-xs font-medium ${
                          isActive
                            ? "text-white/80"
                            : "text-[var(--color-text-muted)]"
                        }`}
                      >
                        {item.location}
                      </p>
                    </div>

                    <div className="flex items-center justify-between border-t border-current/10 pt-2.5">
                      <span
                        className={`text-[11px] font-bold ${
                          isActive
                            ? "text-[var(--color-accent)]"
                            : "text-[var(--color-primary)]"
                        }`}
                      >
                        {isActive ? "Sedang Ditampilkan" : "Lihat Proyek"}
                      </span>
                      <span
                        className={`text-xs transition-transform duration-200 ${
                          isActive
                            ? "text-[var(--color-accent)]"
                            : isFocused
                              ? "translate-x-0.5 -translate-y-0.5 text-[var(--color-primary)]"
                              : "text-[var(--color-primary)]"
                        }`}
                        aria-hidden="true"
                      >
                        ↗
                      </span>
                    </div>
                  </div>
                </button>
              </motion.div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
