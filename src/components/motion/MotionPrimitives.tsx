"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);

/* -------------------------------------------------------------------------- */
/* 1. SplitTextHeading: Teks muncul halus per kata/baris & memudar saat scroll*/
/* -------------------------------------------------------------------------- */
interface SplitTextHeadingProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  splitBy?: "words" | "lines";
  immediate?: boolean; // true untuk teks Hero di atas fold (langsung animasi saat load)
}

export function SplitTextHeading({
  children,
  className = "",
  delay = 0,
  splitBy = "words",
  immediate = false,
}: SplitTextHeadingProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!containerRef.current) return;

      const split = SplitText.create(containerRef.current, {
        type: "words,lines",
        mask: "lines",
      });

      const targets = splitBy === "words" ? split.words : split.lines;

      if (immediate) {
        // Animasi langsung saat halaman dimuat (untuk Hero)
        gsap.from(targets, {
          yPercent: 110,
          opacity: 0,
          duration: 0.9,
          delay,
          stagger: 0.09,
          ease: "power3.out",
        });

        // Efek menghilang halus saat halaman di-scroll ke bawah melewati Hero
        gsap.to(containerRef.current, {
          opacity: 0,
          y: -28,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 18%",
            end: "bottom top",
            scrub: true,
          },
        });
      } else {
        // Animasi masuk saat di-scroll ke viewport & keluar halus saat scroll balik
        gsap.from(targets, {
          yPercent: 110,
          opacity: 0,
          duration: 0.85,
          delay,
          stagger: 0.06,
          ease: "power3.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 88%",
            toggleActions: "play none none reverse",
          },
        });
      }

      return () => split.revert();
    },
    { scope: containerRef }
  );

  return (
    <div ref={containerRef} className={className}>
      {children}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. RevealBlock: Muncul & keluar halus untuk paragraf, panel, logo, & peta  */
/* -------------------------------------------------------------------------- */
interface RevealBlockProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  yOffset?: number;
}

export function RevealBlock({
  children,
  className = "",
  delay = 0,
  yOffset = 24,
}: RevealBlockProps) {
  const elRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!elRef.current) return;

      gsap.fromTo(
        elRef.current,
        { opacity: 0, y: yOffset },
        {
          opacity: 1,
          y: 0,
          duration: 0.75,
          delay,
          ease: "power2.out",
          scrollTrigger: {
            trigger: elRef.current,
            start: "top 88%",
            toggleActions: "play none none reverse",
          },
        }
      );
    },
    { scope: elRef }
  );

  return (
    <div ref={elRef} className={className}>
      {children}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. StaggerCards: Muncul & keluar berurutan untuk deret kartu               */
/* -------------------------------------------------------------------------- */
interface StaggerCardsProps {
  children: React.ReactNode;
  className?: string;
  itemSelector?: string;
}

export function StaggerCards({
  children,
  className = "",
  itemSelector = "[data-animate-card]",
}: StaggerCardsProps) {
  const gridRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!gridRef.current) return;
      const cards = gridRef.current.querySelectorAll(itemSelector);
      if (!cards.length) return;

      gsap.fromTo(
        cards,
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: gridRef.current,
            start: "top 86%",
            toggleActions: "play none none reverse",
          },
        }
      );
    },
    { scope: gridRef }
  );

  return (
    <div ref={gridRef} className={className}>
      {children}
    </div>
  );
}