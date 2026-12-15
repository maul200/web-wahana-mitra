"use client";

import React from "react";
import { COMPANY_PROFILE } from "@/data/companyProfile";
import {
  SplitTextHeading,
  RevealBlock,
} from "@/components/motion/MotionPrimitives";

export default function LocationMapSection() {
  const { companyName, contact } = COMPANY_PROFILE;

  return (
    <section
      id="lokasi-kantor"
      aria-labelledby="heading-lokasi"
      className="relative bg-[var(--color-bg-base)] py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header & Tombol Aksi */}
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end lg:mb-10">
          <div className="space-y-2">
            <SplitTextHeading splitBy="words">
              <h2
                id="heading-lokasi"
                className="font-[family-name:var(--font-heading)] text-2xl font-bold tracking-tight text-[var(--color-primary)] sm:text-3xl"
              >
                Lokasi &amp; Alamat Perusahaan
              </h2>
            </SplitTextHeading>

            <RevealBlock delay={0.1}>
              <p className="max-w-3xl text-sm leading-relaxed text-[var(--color-text-muted)] sm:text-base">
                {contact.address}
              </p>
            </RevealBlock>
          </div>

          <RevealBlock delay={0.15}>
            <a
              href={contact.googleMapsShareUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-[var(--color-primary)] px-5 py-2.5 text-sm font-semibold text-[var(--color-text-inverse)] shadow-sm transition-colors hover:bg-[var(--color-primary-hover)]"
            >
              <span>Buka di Google Maps</span>
              <span aria-hidden="true">&#8599;</span>
            </a>
          </RevealBlock>
        </div>

        {/* ================================================================ */}
        {/* TAMPILAN MOBILE (< md): Kartu Peta Standar yang Lega             */}
        {/* ================================================================ */}
        <RevealBlock delay={0.2} className="md:hidden">
          <div
            data-lenis-prevent
            className="relative h-[380px] overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-surface)] shadow-sm"
          >
            <iframe
              src={contact.googleMapsEmbedUrl}
              title={`Peta Lokasi ${companyName}`}
              className="-mt-[150px] h-[calc(100%+150px)] w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </RevealBlock>

        {/* ================================================================ */}
        {/* TAMPILAN DESKTOP (>= md): Top-Down Landscape Tablet Frame        */}
        {/* ================================================================ */}
        <RevealBlock delay={0.2} className="hidden md:block">
          <div className="relative mx-auto w-full max-w-6xl">
            {/* Tombol Fisik Samping Atas (Volume & Power) */}
            <div
              aria-hidden="true"
              className="absolute -top-[3px] right-16 flex items-center gap-2.5"
            >
              <span className="h-[3px] w-9 rounded-t-sm bg-slate-600" />
              <span className="h-[3px] w-9 rounded-t-sm bg-slate-600" />
            </div>

            {/* Rangka Luar Metalik Tablet (Anodized Rim) */}
            <div className="rounded-[34px] bg-gradient-to-b from-slate-600 via-slate-800 to-slate-900 p-[3px] shadow-[0_20px_50px_-15px_rgba(15,23,42,0.22),0_4px_16px_-4px_rgba(15,23,42,0.12)]">
              {/* Bezel Kaca Hitam Simetris */}
              <div className="relative flex items-center rounded-[31px] bg-[#0b0e14] p-4 lg:p-5">
                {/* Lensa Kamera Depan Mikro di Bezel Kiri (Landscape Mode) */}
                <div
                  aria-hidden="true"
                  className="mr-3.5 hidden shrink-0 flex-col items-center justify-center gap-2 lg:flex"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-slate-700" />
                  <div className="flex h-3 w-3 items-center justify-center rounded-full bg-slate-900 ring-1 ring-slate-700/80">
                    <span className="h-1.5 w-1.5 rounded-full bg-sky-950 ring-1 ring-sky-400/30" />
                  </div>
                </div>

                {/* Area Layar Dalam Tablet */}
                <div className="relative flex-1 overflow-hidden rounded-[20px] border border-white/10 bg-[var(--color-bg-surface)]">
                  {/* Status Bar Tipis Khas Tablet di Puncak Layar */}
                  <div className="flex h-7 items-center justify-between border-b border-slate-200/80 bg-slate-50 px-4 text-[11px] font-semibold text-slate-600">
                    <div className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                      <span>Peta Lokasi — {companyName}</span>
                    </div>
                    <div className="flex items-center gap-2 text-slate-400">
                      <span>GPS Aktif</span>
                      <span>100%</span>
                    </div>
                  </div>

                  {/* Viewport Google Maps Interaktif */}
                  <div
                    data-lenis-prevent
                    className="relative h-[450px] w-full overflow-hidden lg:h-[510px]"
                  >
                    <iframe
                      src={contact.googleMapsEmbedUrl}
                      title={`Peta Lokasi ${companyName}`}
                      className="-mt-[150px] h-[calc(100%+150px)] w-full border-0"
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                    />

                    {/* Pantulan Kaca Layar Halus (Non-Interaktif) */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.02] to-white/[0.07]"
                    />

                    {/* Gesture Bar / Home Indicator Minimalis di Bawah Layar */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute bottom-2.5 left-1/2 h-1 w-32 -translate-x-1/2 rounded-full bg-slate-900/35 backdrop-blur-xs"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </RevealBlock>
      </div>
    </section>
  );
}