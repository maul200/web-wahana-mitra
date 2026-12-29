import Link from "next/link";
import { getAdminSession } from "@/lib/auth";
import { db } from "@/lib/db";

export default async function AdminDashboardPage() {
  const session = await getAdminSession();

  let totalSlides = 0;
  let publishedSlides = 0;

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

    const slides = (await client.orm?.public?.HeroSlide?.all?.()) ?? [];
    totalSlides = slides.length;
    publishedSlides = slides.filter(
      (s) => String(s.status ?? "") === "PUBLISHED"
    ).length;
  } catch (error) {
    console.error("Dashboard HeroSlide count error:", error);
  }

  return (
    <div className="mx-auto max-w-6xl space-y-8">
      {/* Header Sambutan */}
      <div>
        <p className="font-[family-name:var(--font-mono)] text-xs font-bold uppercase tracking-wider text-[var(--color-accent)]">
          Dashboard Admin
        </p>
        <h1 className="mt-1 font-[family-name:var(--font-heading)] text-2xl font-extrabold tracking-tight text-[var(--color-primary)] sm:text-3xl">
          Selamat datang, {session?.name ?? "Admin"}
        </h1>
        <p className="mt-1 text-sm text-[var(--color-text-muted)]">
          Kelola konten website Wahana Mitra Indonesia dari panel ini.
        </p>
      </div>

      {/* Kartu Ringkasan KPI */}
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-surface)] p-6">
          <p className="text-sm font-semibold text-[var(--color-text-muted)]">
            Hero Slide Beranda
          </p>
          <p className="mt-2 font-[family-name:var(--font-heading)] text-3xl font-extrabold text-[var(--color-primary)]">
            {totalSlides}
          </p>
          <p className="mt-1 text-xs font-medium text-[var(--color-text-muted)]">
            {publishedSlides} dipublikasikan
          </p>
        </div>

        <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-surface)] p-6 opacity-75">
          <p className="text-sm font-semibold text-[var(--color-text-muted)]">
            Proyek
          </p>
          <p className="mt-2 font-[family-name:var(--font-heading)] text-3xl font-extrabold text-[var(--color-text-muted)]">
            —
          </p>
          <p className="mt-1 text-xs font-medium text-[var(--color-text-muted)]">
            Modul belum dibuat
          </p>
        </div>

        <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-surface)] p-6 opacity-75">
          <p className="text-sm font-semibold text-[var(--color-text-muted)]">
            Artikel Berita
          </p>
          <p className="mt-2 font-[family-name:var(--font-heading)] text-3xl font-extrabold text-[var(--color-text-muted)]">
            —
          </p>
          <p className="mt-1 text-xs font-medium text-[var(--color-text-muted)]">
            Modul belum dibuat
          </p>
        </div>
      </div>

      {/* Pintasan Cepat */}
      <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-surface)] p-6">
        <h2 className="font-[family-name:var(--font-heading)] text-lg font-bold text-[var(--color-primary)]">
          Aksi Cepat
        </h2>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link
            href="/admin/beranda"
            className="rounded-xl bg-[var(--color-primary)] px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[var(--color-primary-hover)]"
          >
            Kelola Hero Slide Beranda
          </Link>
          <Link
            href="/"
            className="rounded-xl border border-[var(--color-border)] px-5 py-2.5 text-sm font-bold text-[var(--color-primary)] transition-colors hover:bg-[var(--color-bg-subtle)]"
          >
            Lihat Website Publik ↗
          </Link>
        </div>
      </div>
    </div>
  );
}