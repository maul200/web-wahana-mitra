"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import MediaUploader from "@/components/admin/MediaUploader";
import { createNews } from "@/app/admin/berita/actions";

const kolom =
  "mt-2 w-full rounded-xl border border-[var(--color-border)] px-4 py-2.5 text-sm";
const label = "block text-sm font-semibold text-[var(--color-primary)]";

export default function NewsForm() {
  const router = useRouter();
  const [form, setForm] = useState({
    title: "",
    content: "",
    publishedAt: "",
    coverImageUrl: "",
  });
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  async function simpan(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setSaving(true);
    const result = await createNews(form);
    setSaving(false);
    if (!result.success) return setError(result.message);
    router.push("/admin/berita");
  }

  return (
    <form
      onSubmit={simpan}
      className="space-y-6 rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-surface)] p-6"
    >
      <MediaUploader
        label="Foto Berita"
        value={form.coverImageUrl}
        onChange={(url) => setForm((f) => ({ ...f, coverImageUrl: url }))}
        folder="news"
        acceptType="image"
      />

      <label className={label}>
        Judul Berita
        <input
          type="text"
          required
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          placeholder="Masukkan judul berita"
          className={kolom}
        />
      </label>

      <label className={label}>
        Tanggal Upload
        <input
          type="date"
          value={form.publishedAt}
          onChange={(e) => setForm({ ...form, publishedAt: e.target.value })}
          className={kolom}
        />
      </label>

      <label className={label}>
        Isi Konten Berita
        <textarea
          rows={12}
          required
          value={form.content}
          onChange={(e) => setForm({ ...form, content: e.target.value })}
          placeholder="Tulis isi berita di sini"
          className={kolom}
        />
      </label>

      {error && <p role="alert" className="text-sm text-red-600">{error}</p>}

      <div className="flex justify-end gap-3 border-t border-[var(--color-border)] pt-4">
        <Link
          href="/admin/berita"
          className="rounded-full border border-[var(--color-border)] px-5 py-2.5 text-sm font-bold text-[var(--color-primary)]"
        >
          Batal
        </Link>
        <button
          type="submit"
          disabled={saving}
          className="rounded-full bg-[var(--color-primary)] px-6 py-2.5 text-sm font-bold text-white disabled:opacity-50"
        >
          {saving ? "Menyimpan..." : "Simpan Berita"}
        </button>
      </div>
    </form>
  );
}