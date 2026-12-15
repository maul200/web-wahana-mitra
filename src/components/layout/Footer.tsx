"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { COMPANY_PROFILE } from "@/data/companyProfile";

const QUICK_LINKS = [
  { label: "Profil", href: "/" },
  { label: "Produk", href: "/produk" },
  { label: "Layanan", href: "/layanan" },
  { label: "Proyek", href: "/proyek" },
  { label: "Berita", href: "/berita" },
  { label: "Kontak", href: "/kontak" },
];

export default function Footer() {
  const pathname = usePathname();

  if (pathname?.startsWith("/admin")) {
    return null;
  }

  const { companyName, taglines, contact } = COMPANY_PROFILE;
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[var(--color-primary)] text-[var(--color-text-inverse)]">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 md:py-14 lg:px-8">
        <div className="grid grid-cols-1 gap-7 md:grid-cols-2 md:gap-10 lg:grid-cols-4">
          {/* Kolom 1: Identitas, Tagline & Official Store Tokopedia */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <img
                src="/images/logowmi2.jpeg"
                alt={`Logo ${companyName}`}
                className="h-11 w-auto rounded-md bg-[var(--color-bg-surface)] p-1 object-contain"
              />
              <h2 className="font-[family-name:var(--font-heading)] text-lg font-bold tracking-tight">
                {companyName}
              </h2>
            </div>

            {/* Tagline Mobile: Ringkas 1 Baris */}
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-accent)] md:hidden">
              {taglines.join(" | ")}
            </p>

            {/* Tagline Desktop: 3 Baris Vertikal dengan Garis Kuning di Kiri */}
            <div className="hidden flex-col items-start gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-text-inverse)]/95 md:flex">
              {taglines.map((item) => (
                <span key={item} className="inline-flex items-center gap-2.5">
                  <span
                    aria-hidden="true"
                    className="h-4 w-[3px] shrink-0 bg-[var(--color-accent)]"
                  />
                  <span>{item}</span>
                </span>
              ))}
            </div>

            <div className="pt-1">
              <a
                href={contact.tokopedia.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-[var(--color-accent)] px-4 py-2.5 text-sm font-bold text-[var(--color-text-primary)] shadow-sm transition-colors hover:bg-[var(--color-accent-hover)]"
              >
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
                <span>Tokopedia: {contact.tokopedia.storeName}</span>
                <span aria-hidden="true">&#8599;</span>
              </a>
            </div>
          </div>

          {/* Kolom 2: Navigasi Halaman (Tanpa Judul di Mobile Maupun Desktop) */}
          <div>
            <ul className="grid grid-cols-3 gap-x-4 gap-y-2 text-sm md:grid-cols-1 md:gap-y-2.5">
              {QUICK_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-block py-1 text-[var(--color-text-inverse)]/90 transition-colors hover:text-[var(--color-accent)] md:py-0"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Kolom 3: Info Kontak & Alamat */}
          <div>
            <h3 className="hidden font-[family-name:var(--font-heading)] text-sm font-semibold uppercase tracking-wider text-[var(--color-accent)] md:block">
              Informasi Kontak
            </h3>

            <div className="space-y-4 text-sm text-[var(--color-text-inverse)]/85 md:mt-4 md:space-y-3">
              {/* Alamat: Tampil di Desktop, Disembunyikan di Mobile */}
              <div className="hidden items-start gap-2.5 md:flex">
                <svg
                  className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent)]"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <a
                  href={contact.googleMapsShareUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="leading-relaxed hover:text-[var(--color-accent)]"
                >
                  {contact.address}
                </a>
              </div>

              {/* Khusus Mobile: Rata Tengah tanpa Bungkus Kotak, dilengkapi Ikon Panah Tautan */}
              {contact.whatsappNumbers.length >= 2 && (
                <div className="flex items-center justify-center gap-3 pt-1 md:hidden">
                  <a
                    href={contact.whatsappNumbers[0].waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 whitespace-nowrap py-1.5 text-sm font-semibold text-[var(--color-text-inverse)] transition-colors hover:text-[var(--color-accent)]"
                  >
                    <span>{contact.whatsappNumbers[0].display}</span>
                    <svg
                      className="h-3.5 w-3.5 shrink-0 text-[var(--color-accent)]"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2.4}
                      aria-hidden="true"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M17 7H8M17 7V16" />
                    </svg>
                  </a>

                  <a
                    href={contact.whatsappNumbers[0].waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Chat WhatsApp Wahana Mitra Indonesia"
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[var(--color-accent)]/40 bg-[var(--color-primary-hover)] text-[var(--color-accent)] shadow-sm transition-colors hover:bg-[var(--color-accent)] hover:text-[var(--color-text-primary)]"
                  >
                    <svg className="h-6 w-6 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M20.52 3.48A11.86 11.86 0 0012.07 0C5.49 0 .16 5.33.16 11.9c0 2.1.55 4.15 1.6 5.95L0 24l6.33-1.66a11.86 11.86 0 005.74 1.46h.01c6.57 0 11.9-5.33 11.9-11.9 0-3.18-1.24-6.17-3.46-8.42zM12.08 21.8h-.01a9.87 9.87 0 01-5.03-1.38l-.36-.21-3.76.98 1-3.66-.24-.38a9.86 9.86 0 01-1.51-5.25c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.13 1.03 7 2.9a9.83 9.83 0 012.89 7c0 5.46-4.44 9.89-9.88 9.89zm5.43-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.07.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35z" />
                    </svg>
                  </a>

                  <a
                    href={contact.whatsappNumbers[1].waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 whitespace-nowrap py-1.5 text-sm font-semibold text-[var(--color-text-inverse)] transition-colors hover:text-[var(--color-accent)]"
                  >
                    <span>{contact.whatsappNumbers[1].display}</span>
                    <svg
                      className="h-3.5 w-3.5 shrink-0 text-[var(--color-accent)]"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2.4}
                      aria-hidden="true"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M17 7H8M17 7V16" />
                    </svg>
                  </a>
                </div>
              )}

              {/* Khusus Desktop: Daftar Nomor WhatsApp */}
              <ul className="hidden space-y-3 md:block">
                {contact.whatsappNumbers.map((wa) => (
                  <li key={wa.display} className="flex items-center gap-2.5">
                    <svg
                      className="h-4 w-4 shrink-0 text-[var(--color-accent)]"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                      />
                    </svg>
                    <a
                      href={wa.waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[var(--color-accent)]"
                    >
                      WA / Telp: {wa.display}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Kolom 4: Jam Operasional (Mobile Tanpa Judul) */}
          <div>
            <h3 className="hidden font-[family-name:var(--font-heading)] text-sm font-semibold uppercase tracking-wider text-[var(--color-accent)] md:block">
              Jam Operasional
            </h3>
            <div className="rounded-xl border border-[var(--color-text-inverse)]/15 bg-[var(--color-primary-hover)]/60 p-4 text-sm leading-relaxed text-[var(--color-text-inverse)]/90 md:mt-4">
              <p className="whitespace-pre-line">{contact.operatingHours}</p>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Rata Tengah */}
        <div className="mt-8 border-t border-[var(--color-text-inverse)]/15 pt-6 text-center text-xs text-[var(--color-text-inverse)]/70 md:mt-12 md:pt-8">
          <p>
            &copy; {currentYear} {companyName}. Seluruh hak cipta dilindungi.
          </p>
        </div>
      </div>
    </footer>
  );
}