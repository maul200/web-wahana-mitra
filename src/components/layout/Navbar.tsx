"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";

interface NavbarProps {
  companyName?: string;
}

const NAV_ITEMS = [
  { label: "Profil", href: "/" },
  { label: "Produk", href: "/produk" },
  { label: "Layanan", href: "/layanan" },
  { label: "Proyek", href: "/proyek" },
  { label: "Berita", href: "/berita" },
  { label: "Kontak", href: "/kontak" },
];

export default function Navbar({ companyName }: NavbarProps) {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [logoSrc, setLogoSrc] = useState<string | null>("/images/logowmi2.png");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileMenuOpen]);

  if (pathname?.startsWith("/admin")) {
    return null;
  }

  const displayTitle = companyName?.trim() || "Wahana Mitra Indonesia";

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname?.startsWith(`${href}/`);
  };

  const handleLogoError = () => {
    if (logoSrc === "/images/logowmi2.png") {
      setLogoSrc("/images/logowmi2.jpeg");
    } else if (logoSrc === "/images/logowmi2.jpeg") {
      setLogoSrc("/images/logowmi.jpeg");
    } else if (logoSrc === "/images/logowmi.jpeg") {
      setLogoSrc("/logowmi.jpeg");
    } else {
      setLogoSrc(null);
    }
  };

  return (
    <>
      {/* Wrapper Transparan Mengambang */}
      <header className="pointer-events-none fixed top-0 right-0 left-0 z-40 w-full px-3 pt-3 transition-all duration-300 sm:px-6 sm:pt-4 lg:px-8">
        <div
          className={`pointer-events-auto mx-auto flex max-w-7xl items-center justify-between gap-3 rounded-full border transition-all duration-300 ${
            isScrolled
              ? "h-16 border-[var(--color-border)] bg-[var(--color-bg-surface)]/92 px-3.5 shadow-[0_10px_30px_-10px_rgba(15,23,42,0.14)] backdrop-blur-md sm:h-[70px] sm:px-5 lg:px-7"
              : "h-[68px] border-[var(--color-border)]/90 bg-[var(--color-bg-surface)]/95 px-4 shadow-[0_6px_24px_-8px_rgba(15,23,42,0.08)] backdrop-blur-sm sm:h-[76px] sm:px-6 lg:px-8"
          }`}
        >
          {/* Kiri: Tombol Menu Bundar (Mobile) + Logo & Nama Perusahaan */}
          <div className="flex min-w-0 items-center gap-2.5 sm:gap-3.5">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label="Buka menu navigasi"
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--color-bg-base)] text-[var(--color-primary)] transition-colors hover:border-[var(--color-primary)] hover:bg-[var(--color-bg-subtle)] active:scale-95 md:hidden"
            >
              <svg
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2.1}
                aria-hidden="true"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            </button>

            <Link
              href="/"
              onClick={() => setMobileMenuOpen(false)}
              className="group flex min-w-0 items-center gap-2.5 rounded-full py-1 pr-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] sm:gap-3.5"
              aria-label={`Halaman Profil ${displayTitle}`}
            >
              {logoSrc ? (
                <img
                  src={logoSrc}
                  alt={`Logo ${displayTitle}`}
                  onError={handleLogoError}
                  className={`w-auto shrink-0 object-contain transition-all duration-300 ${
                    isScrolled ? "h-8 sm:h-10 md:h-11" : "h-9 sm:h-11 md:h-12"
                  }`}
                />
              ) : (
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--color-primary)] font-[family-name:var(--font-heading)] text-xs font-bold tracking-wider text-[var(--color-text-inverse)] sm:h-11 sm:w-11 sm:text-sm md:h-12 md:w-12 md:text-base">
                  WMI
                </div>
              )}

              <span
                aria-hidden="true"
                className="hidden h-6 w-px shrink-0 bg-[var(--color-border)] sm:block"
              />

              <span className="line-clamp-2 font-[family-name:var(--font-heading)] text-[14px] font-extrabold leading-[1.18] tracking-tight text-[var(--color-primary)] sm:line-clamp-1 sm:text-lg lg:text-[20px]">
                {displayTitle}
              </span>
            </Link>
          </div>

          {/* Kanan: Navigasi Desktop Architectural Precision Tabs */}
          <nav
            className="hidden h-full md:flex md:items-center md:gap-5 lg:gap-7"
            aria-label="Navigasi Utama"
          >
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`group relative inline-flex h-full items-center px-1 text-[15px] tracking-tight transition-colors duration-200 lg:text-[16px] ${
                    active
                      ? "font-extrabold text-[var(--color-primary)]"
                      : "font-medium text-[var(--color-text-muted)] hover:text-[var(--color-primary)]"
                  }`}
                >
                  <span>{item.label}</span>

                  {/* Garis Hover Tipis pada Item Non-Aktif */}
                  {!active && (
                    <span
                      aria-hidden="true"
                      className="absolute right-0 bottom-3 left-0 h-[1.5px] origin-left scale-x-0 bg-[var(--color-primary)]/40 transition-transform duration-200 group-hover:scale-x-100"
                    />
                  )}

                  {/* Garis Indikator Aksen Emas yang Meluncur Mulus saat Aktif */}
                  {active && (
                    <motion.span
                      layoutId="desktop-nav-active-bar"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 32,
                      }}
                      className="absolute right-0 bottom-2.5 left-0 h-[2.5px] bg-[var(--color-accent)]"
                    />
                  )}
                </Link>
              );
            })}
          </nav>
        </div>
      </header>

      {/* Editorial Architectural Drawer Navigasi Mobile */}
      <div
        id="mobile-navigation-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Menu Navigasi Seluler"
        aria-hidden={!mobileMenuOpen}
        className={`fixed inset-0 z-50 flex transition-visibility duration-300 md:hidden ${
          mobileMenuOpen ? "visible pointer-events-auto" : "invisible pointer-events-none"
        }`}
      >
        <nav
          aria-label="Navigasi Seluler"
          className={`relative z-10 flex h-full w-[82vw] max-w-[320px] flex-col border-r border-[var(--color-border)] bg-[var(--color-bg-surface)] shadow-2xl transition-transform duration-300 ease-out ${
            mobileMenuOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          {/* Header Drawer */}
          <div className="flex h-[76px] shrink-0 items-center justify-between gap-3 border-b border-[var(--color-border)] px-5">
            <Link
              href="/"
              onClick={() => setMobileMenuOpen(false)}
              className="flex min-w-0 items-center gap-3"
            >
              {logoSrc ? (
                <img
                  src={logoSrc}
                  alt={`Logo ${displayTitle}`}
                  onError={handleLogoError}
                  className="h-9 w-auto shrink-0 object-contain"
                />
              ) : (
                <div className="flex h-9 w-9 shrink-0 items-center justify-center bg-[var(--color-primary)] font-[family-name:var(--font-heading)] text-xs font-bold tracking-wider text-[var(--color-text-inverse)]">
                  WMI
                </div>
              )}
              <span className="line-clamp-2 font-[family-name:var(--font-heading)] text-sm font-extrabold leading-tight text-[var(--color-primary)]">
                {displayTitle}
              </span>
            </Link>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Tutup menu navigasi"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center border border-[var(--color-border)] bg-[var(--color-bg-base)] text-[var(--color-text-primary)] transition-colors hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] active:scale-95"
            >
              <svg
                className="h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.8}
                strokeLinecap="square"
                aria-hidden="true"
              >
                <path d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Bar Lokasi & Pintasan Hubungi Kami */}
          <div className="flex items-center justify-between border-b border-[var(--color-border)] bg-[var(--color-bg-subtle)]/65 px-5 py-2.5">
            <span className="text-[11px] font-medium text-[var(--color-text-muted)]">
              Lampung, Indonesia
            </span>
            <Link
              href="/kontak"
              onClick={() => setMobileMenuOpen(false)}
              className="inline-flex items-center gap-1 text-[11px] font-bold text-[var(--color-primary)] hover:underline"
            >
              <span>Hubungi Kami</span>
              <span aria-hidden="true">↗</span>
            </Link>
          </div>

          {/* Daftar Menu Hairline */}
          <div className="flex-1 overflow-y-auto">
            <div className="flex flex-col divide-y divide-[var(--color-border)] border-b border-[var(--color-border)]">
              {NAV_ITEMS.map((item) => {
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    aria-current={active ? "page" : undefined}
                    className={`group relative flex min-h-[58px] items-center justify-between px-6 py-3.5 transition-colors ${
                      active
                        ? "bg-[var(--color-primary)]/[0.045] text-[var(--color-primary)]"
                        : "text-[var(--color-text-primary)] hover:bg-[var(--color-bg-subtle)]/70"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`absolute top-0 bottom-0 left-0 w-[3.5px] transition-opacity ${
                        active
                          ? "bg-[var(--color-accent)] opacity-100"
                          : "bg-[var(--color-primary)] opacity-0 group-hover:opacity-35"
                      }`}
                    />

                    <span
                      className={`font-[family-name:var(--font-heading)] text-[17px] tracking-tight transition-colors ${
                        active
                          ? "font-extrabold text-[var(--color-primary)]"
                          : "font-medium text-[var(--color-text-primary)] group-hover:text-[var(--color-primary)]"
                      }`}
                    >
                      {item.label}
                    </span>

                    {active && (
                      <svg
                        viewBox="0 0 20 20"
                        fill="none"
                        className="h-4 w-4 shrink-0"
                        aria-hidden="true"
                      >
                        <path
                          d="M10 2L18 10L10 18L2 10L10 2Z"
                          stroke="var(--color-primary)"
                          strokeWidth="1.4"
                        />
                        <path
                          d="M10 6.2L13.8 10L10 13.8L6.2 10L10 6.2Z"
                          fill="var(--color-accent)"
                        />
                      </svg>
                    )}
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Footer Drawer: Hanya Jam Operasional */}
          <div className="shrink-0 border-t border-[var(--color-border)] bg-[var(--color-bg-subtle)]/70 px-6 py-4">
            <p className="font-[family-name:var(--font-mono)] text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--color-text-muted)]">
              Jam Operasional
            </p>
            <p className="mt-1 text-xs font-bold text-[var(--color-text-primary)]">
              Senin – Sabtu · 08.00 – 17.00 WIB
            </p>
          </div>
        </nav>

        <button
          type="button"
          aria-label="Tutup menu navigasi"
          onClick={() => setMobileMenuOpen(false)}
          className={`fixed inset-0 bg-[var(--color-text-primary)]/45 backdrop-blur-[1px] transition-opacity duration-300 ${
            mobileMenuOpen ? "opacity-100" : "opacity-0"
          }`}
        />
      </div>
    </>
  );
}