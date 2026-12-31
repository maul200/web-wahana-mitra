import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import NewsForm from "@/components/admin/NewsForm";

export default async function TambahBeritaPage() {
  const session = await getAdminSession();
  if (!session) redirect("/admin-login");

  return (
    <div className="space-y-6">
      <div>
        <p className="font-[family-name:var(--font-mono)] text-xs font-bold uppercase tracking-wider text-[var(--color-accent)]">
          Halaman Publik: /berita
        </p>
        <h1 className="mt-1 font-[family-name:var(--font-heading)] text-2xl font-extrabold tracking-tight text-[var(--color-primary)] sm:text-3xl">
          Tambah Berita
        </h1>
        <p className="mt-1 text-sm text-[var(--color-text-muted)]">
          Isi foto, judul, tanggal, dan konten berita.
        </p>
      </div>

      <NewsForm />
    </div>
  );
}