import type { Metadata } from "next";
import { COMPANY_PROFILE } from "@/data/companyProfile";
import GlobeZoomMap from "@/components/contact/GlobeZoomMap";

export const metadata: Metadata = {
  title: `Kontak ${COMPANY_PROFILE.companyName}`,
  description: `Informasi kontak resmi, telepon, WhatsApp, jam operasional, dan lokasi kantor ${COMPANY_PROFILE.companyName}.`,
};

/* -------------------------------------------------------------------------- */
/* Custom Hairline Geometric Icons (Tanpa Pembungkus / Non-Generic)           */
/* -------------------------------------------------------------------------- */

function IconSignalLine({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.35}
      strokeLinecap="square"
      strokeLinejoin="miter"
      className={className}
      aria-hidden="true"
    >
      <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a1 1 0 0 1-1 1C10.163 20 4 13.837 4 6a1 1 0 0 1 1-1Z" />
      <path d="M15 4h5v5" />
      <path d="M14 10l6-6" />
    </svg>
  );
}

function IconChronoDial({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.35}
      strokeLinecap="square"
      strokeLinejoin="miter"
      className={className}
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3.2 2" />
      <path d="M12 2v1.5M12 20.5V22M2 12h1.5M20.5 12H22" />
    </svg>
  );
}

function IconCrosshairPin({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.35}
      strokeLinecap="square"
      strokeLinejoin="miter"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 21s6-5.686 6-11a6 6 0 1 0-12 0c0 5.314 6 11 6 11Z" />
      <circle cx="12" cy="10" r="2" />
      <path d="M12 2v2M4 10H2M22 10h-2" />
    </svg>
  );
}

function IconArrowDiagonal({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="square"
      strokeLinejoin="miter"
      className={className}
      aria-hidden="true"
    >
      <path d="M7 17L17 7" />
      <path d="M8 7h9v9" />
    </svg>
  );
}

/* -------------------------------------------------------------------------- */
/* Seamless Low-Poly Triangle Facet SVG Data URI (Tipis & Tanpa Border)       */
/* -------------------------------------------------------------------------- */

const LOW_POLY_FACET_SVG = `data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="240" height="208" viewBox="0 0 240 208">
    <polygon points="0,0 60,0 30,52" fill="#0f172a" fill-opacity="0.028"/>
    <polygon points="60,0 120,0 90,52" fill="#0f172a" fill-opacity="0.012"/>
    <polygon points="120,0 180,0 150,52" fill="#0f172a" fill-opacity="0.036"/>
    <polygon points="180,0 240,0 210,52" fill="#0f172a" fill-opacity="0.018"/>
    <polygon points="0,0 30,52 0,52" fill="#0f172a" fill-opacity="0.014"/>
    <polygon points="60,0 30,52 90,52" fill="#0f172a" fill-opacity="0.034"/>
    <polygon points="120,0 90,52 150,52" fill="#0f172a" fill-opacity="0.02"/>
    <polygon points="180,0 150,52 210,52" fill="#0f172a" fill-opacity="0.01"/>
    <polygon points="240,0 210,52 240,52" fill="#0f172a" fill-opacity="0.032"/>

    <polygon points="0,52 30,52 0,104" fill="#0f172a" fill-opacity="0.03"/>
    <polygon points="30,52 90,52 60,104" fill="#0f172a" fill-opacity="0.015"/>
    <polygon points="90,52 150,52 120,104" fill="#0f172a" fill-opacity="0.038"/>
    <polygon points="150,52 210,52 180,104" fill="#0f172a" fill-opacity="0.022"/>
    <polygon points="210,52 240,52 240,104" fill="#0f172a" fill-opacity="0.012"/>
    <polygon points="30,52 0,104 60,104" fill="#0f172a" fill-opacity="0.02"/>
    <polygon points="90,52 60,104 120,104" fill="#0f172a" fill-opacity="0.01"/>
    <polygon points="150,52 120,104 180,104" fill="#0f172a" fill-opacity="0.03"/>
    <polygon points="210,52 180,104 240,104" fill="#0f172a" fill-opacity="0.036"/>

    <polygon points="0,104 60,104 30,156" fill="#0f172a" fill-opacity="0.016"/>
    <polygon points="60,104 120,104 90,156" fill="#0f172a" fill-opacity="0.032"/>
    <polygon points="120,104 180,104 150,156" fill="#0f172a" fill-opacity="0.014"/>
    <polygon points="180,104 240,104 210,156" fill="#0f172a" fill-opacity="0.026"/>
    <polygon points="0,104 30,156 0,156" fill="#0f172a" fill-opacity="0.034"/>
    <polygon points="60,104 30,156 90,156" fill="#0f172a" fill-opacity="0.02"/>
    <polygon points="120,104 90,156 150,156" fill="#0f172a" fill-opacity="0.036"/>
    <polygon points="180,104 150,156 210,156" fill="#0f172a" fill-opacity="0.012"/>
    <polygon points="240,104 210,156 240,156" fill="#0f172a" fill-opacity="0.024"/>

    <polygon points="0,156 30,156 0,208" fill="#0f172a" fill-opacity="0.018"/>
    <polygon points="30,156 90,156 60,208" fill="#0f172a" fill-opacity="0.035"/>
    <polygon points="90,156 150,156 120,208" fill="#0f172a" fill-opacity="0.016"/>
    <polygon points="150,156 210,156 180,208" fill="#0f172a" fill-opacity="0.03"/>
    <polygon points="210,156 240,156 240,208" fill="#0f172a" fill-opacity="0.022"/>
    <polygon points="30,156 0,208 60,208" fill="#0f172a" fill-opacity="0.028"/>
    <polygon points="90,156 60,208 120,208" fill="#0f172a" fill-opacity="0.012"/>
    <polygon points="150,156 120,208 180,208" fill="#0f172a" fill-opacity="0.034"/>
    <polygon points="210,156 180,208 240,208" fill="#0f172a" fill-opacity="0.018"/>
  </svg>`
)}`;

/* -------------------------------------------------------------------------- */
/* Halaman Utama Kontak                                                       */
/* -------------------------------------------------------------------------- */

export default function KontakPage() {
  const { companyName, address, phones, mapEmbedUrl } = COMPANY_PROFILE;

  const phoneList =
    phones && phones.length > 0
      ? phones
      : [
          { label: "Kontak 1", display: "0812-7893-3150", raw: "6281278933150" },
          { label: "Kontak 2", display: "0823-7336-1858", raw: "6282373361858" },
        ];

  const fullAddress =
    typeof address === "string"
      ? address
      : "Jl. Pemuda No.101, Karang Anyar, Kec. Jati Agung, Kabupaten Lampung Selatan, Lampung 35365";

  const embedSrc =
    mapEmbedUrl ||
    "https://maps.google.com/maps?q=Jl.+Pemuda+No.101,+Karang+Anyar,+Kec.+Jati+Agung,+Kabupaten+Lampung+Selatan,+Lampung+35365&t=&z=16&ie=UTF8&iwloc=&output=embed";

  const directMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    fullAddress
  )}`;

  return (
    <main className="min-h-screen bg-[var(--color-bg-surface)] text-[var(--color-text-primary)]">
      <div className="mx-auto max-w-7xl px-4 pt-28 pb-10 sm:px-6 sm:pt-32 sm:pb-12 lg:px-8 lg:pt-36">
        <div className="relative grid grid-cols-1 border border-[var(--color-border)] bg-[var(--color-bg-surface)] lg:min-h-[630px] lg:grid-cols-4">
          {/* ============================================================== */}
          {/* SISI KIRI (2 Kolom = Tepat 50%): Tekstur Low-Poly Facet Tipis  */}
          {/* ============================================================== */}
          <div className="relative flex flex-col justify-between overflow-hidden bg-[var(--color-bg-surface)] lg:col-span-2 lg:border-r lg:border-[var(--color-border)]">
            {/* Tekstur Faset Segitiga Tipis (Low-Poly Geometric Surface) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                backgroundImage: `url("${LOW_POLY_FACET_SVG}")`,
                backgroundSize: "240px 208px",
                backgroundRepeat: "repeat",
              }}
            />

            {/* Aksen Busur Geometris Besar di Kanan Bawah Area Putih */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 bottom-[210px] hidden h-64 w-64 rounded-full border-[26px] border-[var(--color-primary)]/10 lg:block"
            />

            {/* Konten Judul Utama */}
            <div className="relative z-10 px-6 pt-12 pb-10 sm:px-12 sm:pt-14 sm:pb-12 lg:px-12 lg:pt-14">
              <div className="mb-6 h-1 w-12 bg-[var(--color-accent)]" />

              <h1 className="font-[family-name:var(--font-heading)] text-4xl font-extrabold leading-[1.08] tracking-tight text-[var(--color-text-primary)] sm:text-5xl lg:text-[3.5rem]">
                Hubungi{" "}
                <span className="text-[var(--color-primary)]">Kami.</span>
              </h1>

              <p className="mt-4 text-sm font-semibold uppercase tracking-[0.14em] text-[var(--color-text-muted)] sm:text-base">
                {companyName}
              </p>

              {/* Kapsul Khusus Mobile */}
              <a
                href="https://www.tokopedia.com/wmistore"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-2.5 rounded-full border border-[var(--color-primary)]/30 bg-[var(--color-bg-subtle)] px-4 py-2 text-xs font-bold tracking-wider text-[var(--color-primary)] transition-colors hover:border-[var(--color-primary)] hover:bg-[var(--color-primary)] hover:text-[var(--color-text-inverse)] md:hidden"
              >
                <span>TOKOPEDIA OFFICIAL STORE</span>
                <IconArrowDiagonal className="h-3.5 w-3.5" />
              </a>

              {/* Kapsul Khusus Tablet & Desktop */}
              <div className="mt-5 hidden items-center gap-3 rounded-full border border-[var(--color-border)] bg-[var(--color-bg-surface)] px-4 py-1.5 text-xs font-medium tracking-wider text-[var(--color-text-muted)] md:inline-flex">
                <span>LAMPUNG SELATAN</span>
                <svg
                  viewBox="0 0 36 10"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.3}
                  className="h-2.5 w-8 text-[var(--color-primary)]"
                  aria-hidden="true"
                >
                  <path d="M0 5h34M30 1l4 4-4 4" />
                </svg>
              </div>
            </div>

            <div className="hidden lg:block lg:h-[250px]" aria-hidden="true" />
          </div>

          {/* ============================================================== */}
          {/* SISI KANAN (2 Kolom = Tepat 50%): 3D Globe -> Google Maps      */}
          {/* ============================================================== */}
          <div className="relative hidden min-h-[420px] overflow-hidden bg-[#050811] md:block lg:col-span-2 lg:min-h-full">
            <GlobeZoomMap
              companyName={companyName}
              embedSrc={embedSrc}
              longitude={105.3137}
              latitude={-5.3358}
            />
          </div>

          {/* ============================================================== */}
          {/* DERET 3 KARTU KOTAK LANCIP (75% Lebar = 3 Kolom dari 4 Kolom)  */}
          {/* ============================================================== */}
          <div className="z-10 grid grid-cols-1 border-t border-[var(--color-border)] sm:grid-cols-3 lg:absolute lg:bottom-0 lg:left-0 lg:w-[75%] lg:border-t">
            {/* KARTU 1: Telepon & WhatsApp */}
            <div className="flex min-h-[245px] flex-col justify-between rounded-none border-b border-[var(--color-border)] bg-[var(--color-bg-surface)] p-6 sm:border-r sm:border-b-0">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-[family-name:var(--font-heading)] text-xs font-bold uppercase tracking-[0.12em] text-[var(--color-text-muted)]">
                  Telepon &amp; WhatsApp
                </h2>
                <IconSignalLine className="h-5 w-5 shrink-0 text-[var(--color-primary)]" />
              </div>

              <div className="mt-5 space-y-3.5">
                {phoneList.map((item) => {
                  const cleanDigits = item.raw.replace(/[^\d]/g, "");
                  const waUrl = `https://wa.me/${cleanDigits}?text=${encodeURIComponent(
                    `Halo ${companyName}, saya ingin bertanya mengenai layanan dan unit yang tersedia.`
                  )}`;

                  return (
                    <div key={item.raw} className="flex flex-col">
                      <a
                        href={`tel:+${cleanDigits}`}
                        className="font-[family-name:var(--font-mono)] text-base font-bold tracking-tight text-[var(--color-text-primary)] transition-colors hover:text-[var(--color-primary)] sm:text-[17px]"
                      >
                        {item.display}
                      </a>
                      <a
                        href={waUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-0.5 inline-flex items-center gap-1 text-sm font-semibold text-[var(--color-primary)] transition-opacity hover:opacity-80"
                      >
                        <span>Chat WhatsApp</span>
                        <IconArrowDiagonal className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* KARTU 2: Jam Operasional */}
            <div className="flex min-h-[245px] flex-col justify-between rounded-none border-b border-[var(--color-border)] bg-[var(--color-bg-subtle)] p-6 sm:border-r sm:border-b-0">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-[family-name:var(--font-heading)] text-xs font-bold uppercase tracking-[0.12em] text-[var(--color-text-muted)]">
                  Jam Operasional
                </h2>
                <IconChronoDial className="h-5 w-5 shrink-0 text-[var(--color-primary)]" />
              </div>

              <div className="mt-5 space-y-2.5">
                <div>
                  <p className="text-base font-bold leading-snug text-[var(--color-text-primary)]">
                    Senin – Sabtu
                  </p>
                  <p className="font-[family-name:var(--font-mono)] text-base font-semibold text-[var(--color-primary)]">
                    08.00 – 17.00 WIB
                  </p>
                </div>
                <p className="text-sm font-medium leading-relaxed text-[var(--color-text-muted)]">
                  Minggu &amp; Hari Libur Nasional Tutup
                </p>
              </div>
            </div>

            {/* KARTU 3: Lokasi Kantor */}
            <div className="flex min-h-[245px] flex-col justify-between rounded-none bg-[var(--color-accent)] p-6">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-[family-name:var(--font-heading)] text-xs font-bold uppercase tracking-[0.12em] text-[var(--color-text-primary)]/80">
                  Lokasi Kantor
                </h2>
                <IconCrosshairPin className="h-5 w-5 shrink-0 text-[var(--color-text-primary)]" />
              </div>

              <div className="mt-5">
                <p className="text-[15px] font-semibold leading-relaxed text-[var(--color-text-primary)]">
                  {fullAddress}
                </p>
                <a
                  href={directMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-1.5 text-sm font-extrabold text-[var(--color-text-primary)] underline decoration-[var(--color-text-primary)]/50 underline-offset-4 transition-opacity hover:opacity-75"
                >
                  <span>Buka Titik Lokasi</span>
                  <IconArrowDiagonal className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}