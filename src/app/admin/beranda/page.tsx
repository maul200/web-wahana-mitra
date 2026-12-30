import Link from "next/link";
import { db } from "@/lib/db";

interface HeroSlideRow {
  id: string;
  title?: string;
  subtitle?: string;
  imageUrl?: string;
  status?: string;
  order?: number;
}

export default async function AdminBerandaPage() {
  let slides: HeroSlideRow[] = [];

  try {
    const client = db as unknown as {
      orm?: {
        public?: {
          HeroSlide?: {
            all?: () => Promise<Array<Record<string, unknown>>>;
          };
        };
      };
    };

    const rows = (await client.orm?.public?.HeroSlide?.all?.()) ?? [];
    slides = rows.map((row) => ({
      id: String(row.id ?? ""),
      title: String(row.title ?? "Tanpa Judul"),
      subtitle: row.subtitle ? String(row.subtitle) : "",
      imageUrl: row.imageUrl ? String(row.imageUrl) : "",
      status: String(row.status ?? "DRAFT"),
      order: Number(row.order ?? 0),
    }));
  } catch (error) {
    console.error("AdminBerandaPage fetch error:", error);
  }

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="font-[family-name:var(--font-mono)] text-xs font-bold uppercase tracking-wider text-[var(--color-accent)]">
            Kelola Beranda
          </p>
          <h1 className="mt-1 font-[family-name:var(--font-heading)] text-2xl font-extrabold tracking-tight text-[var(--color-primary)]">
            Hero Slide Beranda
          </h1>
          <p className="mt-1 text-sm text-[var(--color-text-muted)]">
            Atur banner utama yang tampil di halaman beranda website publik.
          </p>
        </div>

        <Link
          href="/admin"
          className="rounded-xl border border-[var(--color-border)] px-4 py-2 text-sm font-bold text-[var(--color-primary)] transition-colors hover:bg-[var(--color-bg-subtle)]"
        >
          ← Kembali ke Dashboard
        </Link>
      </div>

      {/* Daftar Hero Slide */}
      <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-surface)] overflow-hidden">
        {slides.length === 0 ? (
          <div className="p-10 text-center">
            <p className="text-sm font-semibold text-[var(--color-text-muted)]">
              Belum ada Hero Slide di database.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-[var(--color-border)]">
            {slides.map((slide) => (
              <div
                key={slide.id}
                className="flex flex-wrap items-center justify-between gap-4 p-5"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex rounded-full bg-[var(--color-bg-subtle)] px-2.5 py-0.5 text-xs font-bold text-[var(--color-primary)]">
                      {slide.status}
                    </span>
                    <h2 className="truncate font-[family-name:var(--font-heading)] text-base font-bold text-[var(--color-primary)]">
                      {slide.title}
                    </h2>
                  </div>
                  {slide.subtitle && (
                    <p className="mt-1 truncate text-sm text-[var(--color-text-muted)]">
                      {slide.subtitle}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}