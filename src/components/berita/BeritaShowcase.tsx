"use client";

import { useState } from "react";
import type { ItemBerita } from "@/data/berita";

const formatTanggal = (iso: string) =>
  new Date(iso).toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Jakarta",
  });

function FotoBerita({ src, alt }: { src: string | null; alt: string }) {
  if (src) {
    return (
      <img
        src={src}
        alt={alt}
        className="block h-full w-full object-cover"
      />
    );
  }

  return (
    <span
      role="img"
      aria-label={alt}
      className="block h-full w-full bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-primary)]/60"
    />
  );
}

interface BeritaShowcaseProps {
  berita: ItemBerita[];
}

export default function BeritaShowcase({ berita }: BeritaShowcaseProps) {
  const daftar = [...berita].sort(
    (a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt)
  );
  const [posisi, setPosisi] = useState(0);
  const aktif = daftar[posisi];

  if (!aktif) {
    return (
      <main className="min-h-screen bg-[var(--color-bg-base)] pt-28 pb-16 font-[family-name:var(--font-body)]">
        <div className="w-full px-3 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <p className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-surface)] p-8 text-center text-sm text-[var(--color-text-muted)]">
              Belum ada berita yang dipublikasikan.
            </p>
          </div>
        </div>
      </main>
    );
  }

  const isFirst = posisi === 0;
  const isLast = posisi === daftar.length - 1;

  return (
    <main className="min-h-screen bg-[var(--color-bg-base)] pt-24 pb-16 font-[family-name:var(--font-body)] sm:pt-28 lg:pt-32">
      {/* Pembungkus luar memegang padding horizontal (identik Navbar & Proyek) */}
      <div className="w-full px-3 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(0,2.4fr)_minmax(0,1fr)] lg:gap-10">
          {/* KOLOM KIRI: Ticker & Artikel Utama */}
          <article className="min-w-0">
            {/* Ticker Live Updates */}
            <div className="mb-6 flex overflow-hidden rounded-xl border border-[var(--color-primary)] bg-[var(--color-bg-surface)]">
              <div className="flex shrink-0 items-center gap-2 bg-[var(--color-primary)] px-3.5 text-xs font-bold uppercase tracking-wider text-white sm:px-4 sm:text-sm">
                <svg
                  viewBox="0 0 24 24"
                  width="16"
                  height="16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  aria-hidden="true"
                  className="text-[var(--color-accent)]"
                >
                  <circle cx="12" cy="12" r="2" fill="currentColor" />
                  <path d="M8 8a5.7 5.7 0 0 0 0 8M16 8a5.7 5.7 0 0 1 0 8M5 5a10 10 0 0 0 0 14M19 5a10 10 0 0 1 0 14" />
                </svg>
                <span>Terbaru</span>
              </div>

              <div className="flex h-12 min-w-0 flex-1 items-center gap-3 pl-3.5">
                <p
                  aria-live="polite"
                  className="min-w-0 flex-1 truncate text-sm font-semibold text-[var(--color-primary)] sm:text-base"
                >
                  {aktif.title}
                </p>

                <time
                  dateTime={aktif.publishedAt}
                  className="hidden shrink-0 font-[family-name:var(--font-mono)] text-xs text-[var(--color-text-muted)] sm:inline"
                >
                  {formatTanggal(aktif.publishedAt)}
                </time>

                <div className="flex h-full shrink-0">
                  <button
                    type="button"
                    aria-label="Berita sebelumnya (lebih baru)"
                    disabled={isFirst}
                    onClick={() => setPosisi((p) => p - 1)}
                    className="inline-flex h-full w-11 items-center justify-center border-l border-[var(--color-primary)]/20 text-xl text-[var(--color-primary)] transition-colors hover:bg-[var(--color-bg-subtle)] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--color-primary)] disabled:cursor-default disabled:opacity-30 disabled:hover:bg-transparent"
                  >
                    ‹
                  </button>
                  <button
                    type="button"
                    aria-label="Berita berikutnya (lebih lama)"
                    disabled={isLast}
                    onClick={() => setPosisi((p) => p + 1)}
                    className="inline-flex h-full w-11 items-center justify-center border-l border-[var(--color-primary)]/20 text-xl text-[var(--color-primary)] transition-colors hover:bg-[var(--color-bg-subtle)] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--color-primary)] disabled:cursor-default disabled:opacity-30 disabled:hover:bg-transparent"
                  >
                    ›
                  </button>
                </div>
              </div>
            </div>

            {/* Foto Utama */}
            <div className="aspect-video w-full overflow-hidden rounded-[1.5rem] bg-[var(--color-bg-subtle)]">
              <FotoBerita src={aktif.coverImageUrl} alt={aktif.title} />
            </div>

            {/* Judul & Tanggal (Mobile) */}
            <div className="mt-6">
              <time
                dateTime={aktif.publishedAt}
                className="font-[family-name:var(--font-mono)] text-xs font-medium text-[var(--color-text-muted)] sm:hidden"
              >
                {formatTanggal(aktif.publishedAt)}
              </time>
              <h1 className="mt-1 font-[family-name:var(--font-heading)] text-2xl font-extrabold leading-tight tracking-tight text-[var(--color-primary)] sm:mt-0 sm:text-3xl">
                {aktif.title}
              </h1>
            </div>

            {/* Isi Berita */}
            <div className="mt-4 space-y-4 text-sm leading-relaxed text-[var(--color-text-muted)] sm:text-base">
              {aktif.content.split("\n\n").map((paragraf, i) => (
                <p key={i}>{paragraf}</p>
              ))}
            </div>
          </article>

          {/* KOLOM KANAN: Daftar Trending */}
          <aside className="rounded-[1.5rem] border border-[var(--color-border)] bg-[var(--color-bg-surface)] p-5">
            <h2 className="mb-5 flex h-11 items-center justify-center border-b-2 border-[var(--color-primary)] font-[family-name:var(--font-heading)] text-base font-bold text-[var(--color-primary)]">
              Trending
            </h2>

            <ul className="space-y-4">
              {daftar.slice(0, 5).map((item, i) => {
                const isAktif = i === posisi;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      aria-current={isAktif ? "true" : undefined}
                      onClick={() => {
                        setPosisi(i);
                        window.scrollTo({ top: 0, behavior: "smooth" });
                      }}
                      className={`group flex w-full gap-3.5 rounded-xl p-2 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)] ${
                        isAktif
                          ? "bg-[var(--color-bg-subtle)] ring-1 ring-[var(--color-accent)]"
                          : "hover:bg-[var(--color-bg-subtle)]/70"
                      }`}
                    >
                      <span className="h-[70px] w-24 shrink-0 overflow-hidden rounded-lg bg-[var(--color-bg-subtle)]">
                        <FotoBerita src={item.coverImageUrl} alt="" />
                      </span>

                      <span className="flex min-w-0 flex-1 flex-col justify-between py-0.5">
                        <strong
                          className={`line-clamp-2 font-[family-name:var(--font-heading)] text-sm font-bold leading-snug ${
                            isAktif
                              ? "text-[var(--color-primary)]"
                              : "text-[var(--color-text-primary)] group-hover:text-[var(--color-primary)]"
                          }`}
                        >
                          {item.title}
                        </strong>
                        <time
                          dateTime={item.publishedAt}
                          className="font-[family-name:var(--font-mono)] text-[11px] text-[var(--color-text-muted)]"
                        >
                          {formatTanggal(item.publishedAt)}
                        </time>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </aside>
        </div>
      </div>
    </main>
  );
}