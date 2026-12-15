"use client";

import React from "react";
import Link from "next/link";
import type { NewsArticleItem } from "@/types/company";
import {
  SplitTextHeading,
  RevealBlock,
  StaggerCards,
} from "@/components/motion/MotionPrimitives";

interface LatestNewsSectionProps {
  articles: NewsArticleItem[];
}

function formatTanggalIndonesia(isoDate: string | null): string {
  if (!isoDate) return "Terbaru";
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return "Terbaru";
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}

export default function LatestNewsSection({ articles }: LatestNewsSectionProps) {
  const twoLatest = articles.slice(0, 2);

  return (
    <section
      id="berita-terbaru"
      aria-labelledby="heading-berita"
      className="border-b border-[var(--color-border)] bg-[var(--color-bg-surface)] py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <SplitTextHeading splitBy="words">
            <h2
              id="heading-berita"
              className="font-[family-name:var(--font-heading)] text-2xl font-bold tracking-tight text-[var(--color-primary)] sm:text-3xl"
            >
              Berita Terbaru
            </h2>
          </SplitTextHeading>

          <RevealBlock delay={0.1}>
            <Link
              href="/berita"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--color-primary)] hover:text-[var(--color-accent-hover)]"
            >
              <span>Lihat Semua Berita</span>
              <span aria-hidden="true">&rarr;</span>
            </Link>
          </RevealBlock>
        </div>

        {twoLatest.length > 0 ? (
          <StaggerCards className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
            {twoLatest.map((article) => (
              <article
                key={article.id}
                data-animate-card
                className="flex flex-col overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-base)] transition-shadow hover:shadow-md"
              >
                {article.coverImageUrl && (
                  <div className="aspect-[16/9] w-full overflow-hidden bg-[var(--color-bg-subtle)]">
                    <img
                      src={article.coverImageUrl}
                      alt={article.title}
                      className="h-full w-full object-cover"
                    />
                  </div>
                )}

                <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center gap-3 text-xs text-[var(--color-text-muted)]">
                      {article.categoryName && (
                        <span className="rounded-md bg-[var(--color-badge-bg)] px-2.5 py-1 font-semibold text-[var(--color-badge-text)]">
                          {article.categoryName}
                        </span>
                      )}
                      <time dateTime={article.publishedAt || undefined}>
                        {formatTanggalIndonesia(article.publishedAt)}
                      </time>
                      <span>&bull;</span>
                      <span>{article.readingTimeMinutes} menit baca</span>
                    </div>

                    <h3 className="font-[family-name:var(--font-heading)] text-xl font-bold leading-snug text-[var(--color-primary)]">
                      <Link href={`/berita/${article.slug}`} className="hover:underline">
                        {article.title}
                      </Link>
                    </h3>

                    <p className="text-sm leading-relaxed text-[var(--color-text-muted)]">
                      {article.excerpt}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-[var(--color-border)]/60 pt-4">
                    <Link
                      href={`/berita/${article.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--color-primary)] hover:text-[var(--color-accent-hover)]"
                    >
                      <span>Baca Selengkapnya</span>
                      <span aria-hidden="true">&rarr;</span>
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </StaggerCards>
        ) : (
          <RevealBlock className="mt-8 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-base)] p-8 text-center text-sm text-[var(--color-text-muted)]">
            Belum ada publikasi berita terbaru saat ini.
          </RevealBlock>
        )}
      </div>
    </section>
  );
}