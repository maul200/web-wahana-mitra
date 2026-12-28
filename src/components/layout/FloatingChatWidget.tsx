"use client";

import React, { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import lottie from "lottie-web";
import { COMPANY_PROFILE } from "@/data/companyProfile";
import smokePuffAnimation from "@/assets/animations/anim-plume.json";
import BackToTopButton from "./BackToTopButton";

export default function FloatingChatWidget() {
  const pathname = usePathname();
  const containerRef = useRef<HTMLElement | null>(null);
  const lottieContainerRef = useRef<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [burstKey, setBurstKey] = useState(0);

  // Reset visibilitas dan status panel setiap kali berpindah halaman/menu
  useEffect(() => {
    setIsVisible(false);
    setIsOpen(false);
  }, [pathname]);

  // Muncul halus setelah pengunjung menggulir halaman ke bawah
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      if (scrollY > 180) {
        setIsVisible(true);
      } else if (scrollY <= 120 && !isOpen) {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isOpen]);

  // Tutup panel saat menekan Escape atau klik di luar area panel
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  // Putar animasi Lottie + memudar perlahan sebelum mencapai batas bawah/akhir
  useEffect(() => {
    if (!isOpen || !lottieContainerRef.current) return;

    const container = lottieContainerRef.current;
    container.style.opacity = "1";

    const anim = lottie.loadAnimation({
      container,
      renderer: "svg",
      loop: false,
      autoplay: false,
      animationData: structuredClone(smokePuffAnimation),
    });

    anim.setSpeed(1.8);
    const startFrame = Math.max(smokePuffAnimation.ip || 0, 75);
    const endFrame = Math.min(smokePuffAnimation.op || 215, 215);
    const totalSegmentFrames = endFrame - startFrame;

    // Memudar perlahan pada 35% akhir durasi animasi sebelum menyentuh batas bawah
    const handleEnterFrame = () => {
      const progress = anim.currentFrame / Math.max(totalSegmentFrames, 1);
      if (progress > 0.65) {
        const fadeOut = Math.max(0, 1 - (progress - 0.65) / 0.35);
        container.style.opacity = fadeOut.toFixed(3);
      } else {
        container.style.opacity = "1";
      }
    };

    anim.addEventListener("enterFrame", handleEnterFrame);
    anim.playSegments([startFrame, endFrame], true);

    return () => {
      anim.removeEventListener("enterFrame", handleEnterFrame);
      anim.destroy();
    };
  }, [isOpen, burstKey]);

  if (pathname?.startsWith("/admin")) {
    return null;
  }

  const handleOpenWidget = () => {
    setBurstKey((prev) => prev + 1);
    setIsOpen(true);
  };

  const primaryWhatsApp = COMPANY_PROFILE.contact.whatsappNumbers[0];
  const prefilledMessage = encodeURIComponent(
    `Halo ${COMPANY_PROFILE.companyName}, saya ingin berkonsultasi mengenai layanan dan produk perusahaan.`
  );
  const whatsappHref = `${primaryWhatsApp.waUrl}?text=${prefilledMessage}`;

  return (
    <>
    <aside
      ref={containerRef}
      aria-label="Pintasan Chat WhatsApp"
      aria-hidden={!isVisible}
      className={`fixed right-0 top-1/2 z-40 flex -translate-y-1/2 transition-all duration-500 ease-out ${
        isVisible
          ? "pointer-events-auto translate-x-0 opacity-100"
          : "pointer-events-none translate-x-full opacity-0"
      }`}
    >
      <style>{`
        @keyframes wmiDockSpringIn {
          0% {
            opacity: 0;
            transform: translateX(100%) scale(0.88);
          }
          65% {
            opacity: 1;
            transform: translateX(-5px) scale(1.03);
          }
          100% {
            opacity: 1;
            transform: translateX(0) scale(1);
          }
        }
        @keyframes wmiIconPop {
          0% {
            opacity: 0;
            transform: scale(0.55) rotate(-14deg);
          }
          70% {
            opacity: 1;
            transform: scale(1.08) rotate(3deg);
          }
          100% {
            opacity: 1;
            transform: scale(1) rotate(0deg);
          }
        }
        @keyframes wmiSparkHoverPop {
          0% {
            opacity: 0;
            transform: translate(4px, 4px) scale(0.55);
          }
          100% {
            opacity: 1;
            transform: translate(0, 0) scale(1);
          }
        }
        .wmi-dock-enter {
          animation: wmiDockSpringIn 0.44s cubic-bezier(0.22, 1.25, 0.36, 1) forwards;
        }
        .wmi-icon-pop {
          animation: wmiIconPop 0.46s cubic-bezier(0.22, 1.35, 0.36, 1) 0.06s both;
        }
        .group:hover .wmi-hover-spark {
          animation: wmiSparkHoverPop 0.28s cubic-bezier(0.22, 1.35, 0.36, 1) forwards;
        }
        /* Soft edge mask agar batas atas, bawah, dan kiri tidak pernah memotong gambar secara kaku */
        .wmi-lottie-soft-mask {
          -webkit-mask-image: linear-gradient(
            to bottom,
            transparent 0%,
            black 14%,
            black 74%,
            transparent 100%
          );
          mask-image: linear-gradient(
            to bottom,
            transparent 0%,
            black 14%,
            black 74%,
            transparent 100%
          );
        }
      `}</style>

      {!isOpen ? (
        <button
          type="button"
          onClick={handleOpenWidget}
          tabIndex={isVisible ? 0 : -1}
          aria-expanded={false}
          aria-label="Buka pintasan chat WhatsApp"
          title="Hubungi Kami via WhatsApp"
          className="group relative flex h-11 w-11 items-center justify-center rounded-l-xl border border-r-0 border-[var(--color-border)] bg-[var(--color-primary)] text-[var(--color-text-inverse)] shadow-lg transition-all duration-300 hover:bg-[var(--color-primary-hover)] active:scale-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] md:h-12 md:w-12 md:hover:w-14"
        >
          <svg
            className="h-5 w-5 text-[var(--color-accent)] transition-transform duration-300 group-hover:scale-110 md:h-6 md:w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2.1}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M8 10h.01M12 10h.01M16 10h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
            />
          </svg>
        </button>
      ) : (
        <div
          key={burstKey}
          role="region"
          aria-label="Panel Chat WhatsApp"
          className="wmi-dock-enter relative flex flex-col items-center rounded-l-2xl border border-r-0 border-[var(--color-border)] bg-[var(--color-bg-surface)] px-2 pt-2 pb-1.5 shadow-xl md:px-2.5 md:pt-2.5 md:pb-2"
        >
          {/* Container Animasi Lottie-Web dengan Ruang Vertikal Lega + Soft Fade Mask */}
          <div
            ref={lottieContainerRef}
            aria-hidden="true"
            className="wmi-lottie-soft-mask pointer-events-none absolute -top-24 -left-56 z-20 h-80 w-72 drop-shadow-[0_2px_6px_rgba(15,23,42,0.18)]"
          />

          {/* Atas: Tombol Logo WhatsApp + Impact Spark Outline Putih saat Hover */}
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Chat WhatsApp ke ${primaryWhatsApp.display}`}
            title={`Chat WhatsApp (${primaryWhatsApp.display})`}
            className="wmi-icon-pop group relative flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--color-primary)] text-[var(--color-accent)] shadow-sm transition-transform duration-200 hover:scale-105 hover:bg-[var(--color-primary-hover)] active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] md:h-12 md:w-12"
          >
            {/* Impact Spark saat Hover WA (Outline Putih + Shadow Tipis) */}
            <svg
              aria-hidden="true"
              viewBox="0 0 36 36"
              fill="none"
              className="wmi-hover-spark pointer-events-none absolute -top-3.5 -left-3.5 z-20 h-8 w-8 opacity-0 drop-shadow-[0_2px_4px_rgba(15,23,42,0.32)] transition-opacity duration-150 group-hover:opacity-100"
            >
              <path
                d="M18 3.5V10.5M7 8L12 13M3.5 19H10.5M8.5 27.5L13 23"
                stroke="var(--color-bg-surface)"
                strokeWidth="4.2"
                strokeLinecap="round"
              />
              <circle
                cx="15.5"
                cy="15.5"
                r="3"
                fill="var(--color-bg-surface)"
              />
              <path
                d="M18 3.5V10.5M7 8L12 13M3.5 19H10.5M8.5 27.5L13 23"
                stroke="var(--color-accent)"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <circle
                cx="15.5"
                cy="15.5"
                r="1.6"
                fill="var(--color-accent)"
              />
            </svg>

            <svg
              className="animate-wa-ring h-6 w-6 fill-current group-hover:[animation-play-state:paused] md:h-7 md:w-7"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path d="M20.52 3.48A11.86 11.86 0 0012.07 0C5.49 0 .16 5.33.16 11.9c0 2.1.55 4.15 1.6 5.95L0 24l6.33-1.66a11.86 11.86 0 005.74 1.46h.01c6.57 0 11.9-5.33 11.9-11.9 0-3.18-1.24-6.17-3.46-8.42zM12.08 21.8h-.01a9.87 9.87 0 01-5.03-1.38l-.36-.21-3.76.98 1-3.66-.24-.38a9.86 9.86 0 01-1.51-5.25c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.13 1.03 7 2.9a9.83 9.83 0 012.89 7c0 5.46-4.44 9.89-9.88 9.89zm5.43-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.07.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35z" />
            </svg>
          </a>

          {/* Bawah: Panah Chevron Kanan Tanpa Latar Shape */}
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            aria-label="Sembunyikan panel chat WhatsApp"
            title="Sembunyikan"
            className="mt-1.5 flex h-7 w-full items-center justify-center bg-transparent text-[var(--color-text-muted)] transition-transform duration-200 hover:translate-x-0.5 hover:text-[var(--color-primary)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
          >
            <svg
              className="h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>
        </div>
      )}
    </aside>
    <BackToTopButton isVisible={isVisible} isChatOpen={isOpen} />
    </>
  );
}