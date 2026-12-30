import Link from "next/link";
import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";

export default async function AdminBeritaPage() {
  const session = await getAdminSession();
  if (!session) redirect("/admin-login");

  return (
    <div className="mx-auto max-w-6xl">
      <p className="font-[family-name:var(--font-mono)] text-xs font-bold uppercase tracking-wider text-[var(--color-accent)]">
        Berita
      </p>
      <h1 className="mt-1 font-[family-name:var(--font-heading)] text-2xl font-extrabold tracking-tight text-[var(--color-primary)] sm:text-3xl">
        Kelola Berita
      </h1>
      <p className="mt-1 text-sm text-[var(--color-text-muted)]">
        Tambah, ubah, dan hapus artikel berita website.
      </p>

      {/* Tombol Tambah Berita */}
      <Link
        href="/admin/berita/tambah"
        className="mt-6 inline-block rounded-xl bg-[var(--color-primary)] px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[var(--color-primary-hover)]"
      >
        Tambah Berita
      </Link>

      {/* Daftar berita, mt-16 mengatur jarak dari tombol */}
        <div className="mt-16 rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-surface)] p-6">
        <h2 className="font-[family-name:var(--font-heading)] text-lg font-bold text-[var(--color-primary)]">
          Daftar Berita Terpublikasi
        </h2>
        <p className="mt-4 text-sm text-[var(--color-text-muted)]">
          Belum ada berita yang ditampilkan.
        </p>
      </div>
    </div>
  );
}