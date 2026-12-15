"use client";

import React from "react";
import { COMPANY_PROFILE } from "@/data/companyProfile";
import {
  SplitTextHeading,
  RevealBlock,
  StaggerCards,
} from "@/components/motion/MotionPrimitives";

export default function ProfileVisionSection() {
  const { companyName, vision, missions } = COMPANY_PROFILE;

  return (
    <section
      id="tentang-kami"
      aria-labelledby="heading-profil"
      className="border-b border-[var(--color-border)] bg-[var(--color-bg-surface)] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl space-y-20 px-4 sm:px-6 lg:px-8">
        {/* Bagian 1: Tentang Kami */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-5 lg:col-span-6">
            <SplitTextHeading splitBy="words">
              <h2
                id="heading-profil"
                className="font-[family-name:var(--font-heading)] text-2xl font-bold tracking-tight text-[var(--color-primary)] sm:text-3xl"
              >
                Tentang Kami
              </h2>
            </SplitTextHeading>

            <StaggerCards
              itemSelector="p"
              className="space-y-4 text-[15px] leading-[1.8] text-[var(--color-text-muted)] sm:text-base"
            >
              <p>
                <strong className="font-semibold text-[var(--color-primary)]">
                  Wahana Mitra Indonesia Group
                </strong>{" "}
                merupakan perusahaan yang berkomitmen untuk menghadirkan solusi terintegrasi dan
                berkualitas tinggi di berbagai sektor industri. Didirikan pada tahun 2022,
                perusahaan ini terus berkembang pesat dan telah membangun reputasi sebagai mitra
                terpercaya dalam{" "}
                <strong className="font-semibold text-[var(--color-primary)]">
                  penyediaan, penyewaan, serta layanan alat berat dan mesin industri
                </strong>{" "}
                di seluruh Indonesia.
              </p>

              <p>
                Dengan cakupan bisnis yang luas,{" "}
                <strong className="font-semibold text-[var(--color-primary)]">
                  Wahana Mitra Indonesia Group
                </strong>{" "}
                tidak hanya berfokus pada penyediaan alat berat dan mesin industri, tetapi juga
                mengembangkan lini usaha strategis lainnya, meliputi{" "}
                <strong className="font-semibold text-[var(--color-primary)]">
                  karoseri <em className="italic">towing</em>, layanan{" "}
                  <em className="italic">towing service</em>, perdagangan hasil bumi, serta sebagai
                  distributor <em className="italic">oil</em>
                </strong>{" "}
                untuk mendukung kebutuhan operasional berbagai sektor industri secara menyeluruh.
                Didukung oleh tim profesional dan berpengalaman, kami berkomitmen untuk memberikan
                layanan yang unggul, efisien, dan berorientasi pada kepuasan pelanggan.
              </p>

              <p>
                Sebagai perusahaan yang terus berinovasi,{" "}
                <strong className="font-semibold text-[var(--color-primary)]">
                  Wahana Mitra Indonesia Group
                </strong>{" "}
                senantiasa berupaya menjadi solusi utama bagi kebutuhan industri nasional dengan
                mengedepankan{" "}
                <strong className="font-semibold text-[var(--color-primary)]">
                  kualitas, keandalan terpercaya, dan integritas
                </strong>{" "}
                dalam setiap layanan yang kami berikan.
              </p>
            </StaggerCards>
          </div>

          {/* Logo Sejajar Rata Kanan dengan Elemen Bawahnya */}
          <RevealBlock
            delay={0.15}
            className="flex aspect-[5/4] w-full items-center justify-end overflow-hidden lg:col-span-6"
          >
            <img
              src="/images/logowmi.jpeg"
              alt={`Logo ${companyName}`}
              className="h-auto w-full origin-right translate-x-[20%] scale-[1.45] object-contain mix-blend-multiply"
            />
          </RevealBlock>
        </div>

        {/* Bagian 2: Visi & Misi */}
        <StaggerCards className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Panel Visi */}
          <div
            data-animate-card
            className="flex flex-col justify-between rounded-xl bg-[var(--color-primary)] p-8 text-[var(--color-text-inverse)] sm:p-10 lg:col-span-5"
          >
            <div className="space-y-5">
              <h3 className="font-[family-name:var(--font-heading)] text-lg font-bold uppercase tracking-wider text-[var(--color-accent)]">
                Visi Perusahaan
              </h3>
              <p className="font-[family-name:var(--font-heading)] text-xl font-bold leading-snug tracking-tight text-[var(--color-text-inverse)] sm:text-2xl">
                {vision}
              </p>
            </div>
            <div className="mt-10 h-1 w-14 bg-[var(--color-accent)]" />
          </div>

          {/* Panel Misi */}
          <div
            data-animate-card
            className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-base)] p-8 sm:p-10 lg:col-span-7"
          >
            <h3 className="font-[family-name:var(--font-heading)] text-lg font-bold uppercase tracking-wider text-[var(--color-primary)]">
              Misi Perusahaan
            </h3>

            <div className="mt-6 divide-y divide-[var(--color-border)]">
              {missions.map((item) => (
                <div key={item.title} className="py-4 first:pt-0 last:pb-0">
                  <h4 className="font-[family-name:var(--font-heading)] text-base font-bold text-[var(--color-primary)] sm:text-lg">
                    {item.title}
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--color-text-muted)] sm:text-[15px]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </StaggerCards>

        {/* Bagian 3: Nilai-Nilai Perusahaan (Quality Control Italic) */}
        <div className="space-y-8">
          <SplitTextHeading splitBy="words">
            <h3 className="font-[family-name:var(--font-heading)] text-2xl font-bold tracking-tight text-[var(--color-primary)] sm:text-3xl">
              Nilai-Nilai Perusahaan
            </h3>
          </SplitTextHeading>

          <StaggerCards className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <div
              data-animate-card
              className="border-t-2 border-[var(--color-primary)] bg-[var(--color-bg-base)] p-8"
            >
              <h4 className="font-[family-name:var(--font-heading)] text-lg font-extrabold tracking-wide text-[var(--color-primary)] sm:text-xl">
                PROFESIONAL
              </h4>
              <p className="mt-3 text-sm leading-relaxed text-[var(--color-text-muted)] sm:text-[15px]">
                Kami selalu memberikan solusi dan ide-ide terbaik dalam menyelesaikan permasalahan
                dan pencapaian yang terbaik dalam hal pelayanan, waktu dan pengiriman yang
                diharapkan pelanggan.
              </p>
            </div>

            <div
              data-animate-card
              className="border-t-2 border-[var(--color-primary)] bg-[var(--color-bg-base)] p-8"
            >
              <h4 className="font-[family-name:var(--font-heading)] text-lg font-extrabold tracking-wide text-[var(--color-primary)] sm:text-xl">
                HAL TERBAIK
              </h4>
              <p className="mt-3 text-sm leading-relaxed text-[var(--color-text-muted)] sm:text-[15px]">
                Hanya hasil terbaik yang telah melewati seluruh proses pengendalian kualitas (
                <em className="italic">Quality Control</em>) yang akan kami berikan kepada
                pelanggan.
              </p>
            </div>
          </StaggerCards>
        </div>
      </div>
    </section>
  );
}