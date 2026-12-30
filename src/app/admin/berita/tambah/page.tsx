import Link from "next/link";
import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";

const kolom =
  "mt-2 w-full rounded-xl border border-[var(--color-border)] px-4 py-2.5 text-sm";
const label = "block text-sm font-semibold text-[var(--color-primary)]";

export default async function TambahBeritaPage() {
  const session = await getAdminSession();
  if (!session) redirect("/admin-login");

  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="font-[family-name:var(--font-heading)] text-2xl font-extrabold tracking-tight text-[var(--color-primary)] sm:text-3xl">
        Tambah Berita
      </h1>

      <form className="mt-8 space-y-6 rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-surface)] p-6">
        <label className={label}>
          Foto Berita
          <input type="file" name="foto" accept="image/*" className={kolom} />
        </label>

        <label className={label}>
          Judul Berita
          <input type="text" name="title" placeholder="Masukkan judul berita" className={kolom} />
        </label>

        <label className={label}>
          Tanggal Upload
          <input type="date" name="publishedAt" className={kolom} />
        </label>

        <label className={label}>
          Isi Konten Berita
          <textarea name="content" rows={12} placeholder="Tulis isi berita di sini" className={kolom} />
        </label>

        <div className="flex gap-3">
          <button
            type="button"
            disabled
            className="rounded-xl bg-[var(--color-primary)] px-5 py-2.5 text-sm font-bold text-white opacity-50"
          >
            Simpan Berita
          </button>
          <Link
            href="/admin/berita"
            className="rounded-xl border border-[var(--color-border)] px-5 py-2.5 text-sm font-bold text-[var(--color-primary)]"
          >
            Batal
          </Link>
        </div>
      </form>
    </div>
  );
}