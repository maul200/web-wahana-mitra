import { Suspense } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { db } from "@/lib/db";

async function DaftarBerita() {
  await connection();
  const session = await getAdminSession();
  if (!session) redirect("/admin-login");

  const client = db as unknown as {
    orm: {
      public: {
        NewsArticle: { all: () => Promise<Array<Record<string, unknown>>> };
      };
    };
  };
  const rows = await client.orm.public.NewsArticle.all();
  const news = [...rows].sort((a, b) => Number(b.id) - Number(a.id));

  if (news.length === 0) {
    return <p className="text-sm text-[var(--color-text-muted)]">Belum ada berita.</p>;
  }

  return (
    <div className="grid gap-4">
      {news.map((item) => (
        <div
          key={String(item.id)}
          className="flex gap-4 rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-surface)] p-4"
        >
          {item.coverImageUrl ? (
            <img
              src={String(item.coverImageUrl)}
              alt=""
              className="h-24 w-36 shrink-0 rounded-xl object-cover"
            />
          ) : null}
          <div className="min-w-0">
            <h3 className="font-bold text-[var(--color-primary)]">{String(item.title)}</h3>
            <p className="mt-1 line-clamp-2 text-xs text-[var(--color-text-muted)]">
              {String(item.excerpt)}
            </p>
            <p className="mt-2 text-xs font-bold text-[var(--color-text-muted)]">
              {String(item.status)}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}

export default function AdminBeritaPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="font-[family-name:var(--font-mono)] text-xs font-bold uppercase tracking-wider text-[var(--color-accent)]">
            Halaman Publik: /berita
          </p>
          <h1 className="mt-1 font-[family-name:var(--font-heading)] text-2xl font-extrabold tracking-tight text-[var(--color-primary)] sm:text-3xl">
            Kelola Berita
          </h1>
          <p className="mt-1 text-sm text-[var(--color-text-muted)]">
            Tambah, ubah, dan hapus artikel berita website.
          </p>
        </div>
        <Link
          href="/admin/berita/tambah"
          className="inline-flex shrink-0 items-center justify-center rounded-full bg-[var(--color-primary)] px-5 py-2.5 text-sm font-bold text-white hover:bg-[var(--color-primary-hover)]"
        >
          + Tambah Berita
        </Link>
      </div>

      <Suspense fallback={<p className="text-sm">Memuat berita...</p>}>
        <DaftarBerita />
      </Suspense>
    </div>
  );
}