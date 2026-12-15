"use client";

import React from "react";
import Link from "next/link";
import { COMPANY_PROFILE } from "@/data/companyProfile";
import {
  SplitTextHeading,
  RevealBlock,
  StaggerCards,
} from "@/components/motion/MotionPrimitives";

export default function ServicesHighlightSection() {
  const { primaryServices } = COMPANY_PROFILE;

  return (
    <section
      id="layanan-kami"
      aria-labelledby="heading-layanan"
      className="border-b border-[var(--color-border)] bg-[var(--color-bg-base)] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <SplitTextHeading splitBy="words">
            <h2
              id="heading-layanan"
              className="font-[family-name:var(--font-heading)] text-2xl font-bold tracking-tight text-[var(--color-primary)] sm:text-3xl"
            >
              Layanan Perusahaan
            </h2>
          </SplitTextHeading>

          <RevealBlock delay={0.1}>
            <Link
              href="/layanan"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--color-primary)] hover:text-[var(--color-accent-hover)]"
            >
              <span>Lihat Halaman Layanan</span>
              <span aria-hidden="true">&rarr;</span>
            </Link>
          </RevealBlock>
        </div>

        <div className="mt-10 space-y-12">
          {/* Blok 1: 3 Layanan Utama dengan Ketebalan Garis Identik */}
          <RevealBlock className="rounded-xl bg-[var(--color-primary)] p-8 text-[var(--color-text-inverse)] sm:p-12">
            <StaggerCards className="grid grid-cols-1 md:grid-cols-3">
              {primaryServices.map((serviceTitle) => (
                <div
                  key={serviceTitle}
                  data-animate-card
                  className="border-b border-[var(--color-text-inverse)]/15 py-6 first:pt-0 last:border-b-0 last:pb-0 md:border-b-0 md:border-r md:px-8 md:py-2 md:first:pl-0 md:last:border-r-0 md:last:pr-0"
                >
                  <span
                    aria-hidden="true"
                    className="mb-4 block h-1 w-12 bg-[var(--color-accent)]"
                  />
                  <h3 className="font-[family-name:var(--font-heading)] text-xl font-bold leading-snug tracking-tight text-[var(--color-text-inverse)] sm:text-2xl">
                    {serviceTitle}
                  </h3>
                </div>
              ))}
            </StaggerCards>

            <div className="mt-10 border-t border-[var(--color-text-inverse)]/15 pt-8">
              <Link
                href="/produk"
                className="inline-flex items-center justify-center rounded-md bg-[var(--color-accent)] px-6 py-3 text-sm font-semibold text-[var(--color-text-primary)] transition-colors hover:bg-[var(--color-accent-hover)]"
              >
                Jelajahi Unit &amp; Alat Berat
              </Link>
            </div>
          </RevealBlock>

          {/* Blok 2: Lini Usaha Strategis & Layanan Tambahan */}
          <div className="space-y-6">
            <SplitTextHeading splitBy="words">
              <h3 className="font-[family-name:var(--font-heading)] text-xl font-bold tracking-tight text-[var(--color-primary)] sm:text-2xl">
                Lini Usaha Strategis &amp; Layanan Tambahan
              </h3>
            </SplitTextHeading>

            <StaggerCards className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              <div
                data-animate-card
                className="rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-surface)] px-6 py-7 transition-colors hover:border-[var(--color-primary)]"
              >
                <h4 className="font-[family-name:var(--font-heading)] text-base font-bold tracking-tight text-[var(--color-primary)] sm:text-lg">
                  Karoseri <em className="italic">Towing</em>
                </h4>
              </div>

              <div
                data-animate-card
                className="rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-surface)] px-6 py-7 transition-colors hover:border-[var(--color-primary)]"
              >
                <h4 className="font-[family-name:var(--font-heading)] text-base font-bold tracking-tight text-[var(--color-primary)] sm:text-lg">
                  Layanan <em className="italic">Towing Service</em>
                </h4>
              </div>

              <div
                data-animate-card
                className="rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-surface)] px-6 py-7 transition-colors hover:border-[var(--color-primary)]"
              >
                <h4 className="font-[family-name:var(--font-heading)] text-base font-bold tracking-tight text-[var(--color-primary)] sm:text-lg">
                  Perdagangan Hasil Bumi
                </h4>
              </div>

              <div
                data-animate-card
                className="rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-surface)] px-6 py-7 transition-colors hover:border-[var(--color-primary)]"
              >
                <h4 className="font-[family-name:var(--font-heading)] text-base font-bold tracking-tight text-[var(--color-primary)] sm:text-lg">
                  Distributor <em className="italic">Oil</em>
                </h4>
              </div>
            </StaggerCards>
          </div>
        </div>
      </div>
    </section>
  );
}