"use client";

import React, { useState } from "react";
import MediaUploader from "@/components/admin/MediaUploader";
import {
  createHeroSlide,
  updateHeroSlide,
  toggleHeroSlideStatus,
  deleteHeroSlide,
  type HeroSlideInput,
} from "@/app/admin/beranda/actions";

export interface HeroSlideItem {
  id: number;
  eyebrow: string | null;
  title: string;
  subtitle: string | null;
  ctaLabel: string | null;
  ctaUrl: string | null;
  imageUrl: string;
  displayOrder: number;
  status: string;
}

interface HeroSlideManagerProps {
  initialSlides: HeroSlideItem[];
}

const EMPTY_FORM: HeroSlideInput = {
  eyebrow: "",
  title: "",
  subtitle: "",
  ctaLabel: "",
  ctaUrl: "",
  imageUrl: "",
  displayOrder: 1,
  status: "PUBLISHED",
};

export default function HeroSlideManager({
  initialSlides,
}: HeroSlideManagerProps) {
  const [slides, setSlides] = useState<HeroSlideItem[]>(initialSlides);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [form, setForm] = useState<HeroSlideInput>(EMPTY_FORM);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const openCreateForm = () => {
    setEditingId(null);
    setForm({
      ...EMPTY_FORM,
      displayOrder: slides.length + 1,
    });
    setFeedback(null);
    setIsFormOpen(true);
  };

  const openEditForm = (slide: HeroSlideItem) => {
    setEditingId(slide.id);
    setForm({
      eyebrow: slide.eyebrow || "",
      title: slide.title,
      subtitle: slide.subtitle || "",
      ctaLabel: slide.ctaLabel || "",
      ctaUrl: slide.ctaUrl || "",
      imageUrl: slide.imageUrl,
      displayOrder: slide.displayOrder,
      status: slide.status === "DRAFT" ? "DRAFT" : "PUBLISHED",
    });
    setFeedback(null);
    setIsFormOpen(true);
  };

  const closeForm = () => {
    setIsFormOpen(false);
    setEditingId(null);
    setForm(EMPTY_FORM);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);
    setIsSubmitting(true);

    try {
      const result = editingId
        ? await updateHeroSlide(editingId, form)
        : await createHeroSlide(form);

      if (!result.success || !result.data) {
        setFeedback({
          type: "error",
          text: result.message || "Terjadi kesalahan saat menyimpan slide.",
        });
        return;
      }

      const saved = result.data as HeroSlideItem;
      setSlides((prev) => {
        const next = editingId
          ? prev.map((item) => (item.id === editingId ? saved : item))
          : [...prev, saved];
        return [...next].sort((a, b) => a.displayOrder - b.displayOrder);
      });

      setFeedback({
        type: "success",
        text: editingId
          ? "Slide beranda berhasil diperbarui."
          : "Slide beranda baru berhasil ditambahkan.",
      });
      closeForm();
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleToggleStatus = async (slide: HeroSlideItem) => {
    setFeedback(null);
    const result = await toggleHeroSlideStatus(slide.id, slide.status);
    if (!result.success) {
      setFeedback({
        type: "error",
        text: result.message || "Gagal mengubah status slide.",
      });
      return;
    }

    const nextStatus = slide.status === "PUBLISHED" ? "DRAFT" : "PUBLISHED";
    setSlides((prev) =>
      prev.map((item) =>
        item.id === slide.id ? { ...item, status: nextStatus } : item
      )
    );
  };

  const handleDelete = async (slide: HeroSlideItem) => {
    const confirmed = window.confirm(
      `Hapus slide "${slide.title}" dari beranda?`
    );
    if (!confirmed) return;

    setFeedback(null);
    const result = await deleteHeroSlide(slide.id);
    if (!result.success) {
      setFeedback({
        type: "error",
        text: result.message || "Gagal menghapus slide.",
      });
      return;
    }

    setSlides((prev) => prev.filter((item) => item.id !== slide.id));
    setFeedback({ type: "success", text: "Slide beranda telah dihapus." });
  };

  return (
    <div className="space-y-6">
      {/* Header Aksi */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="font-[family-name:var(--font-mono)] text-xs font-bold uppercase tracking-wider text-[var(--color-accent)]">
            Halaman Publik: /
          </p>
          <h1 className="mt-1 font-[family-name:var(--font-heading)] text-2xl font-extrabold tracking-tight text-[var(--color-primary)] sm:text-3xl">
            Kelola Hero Slide Beranda
          </h1>
          <p className="mt-1 text-sm text-[var(--color-text-muted)]">
            Atur gambar utama, judul, tombol CTA, dan urutan slide yang tampil di halaman Beranda.
          </p>
        </div>

        <button
          type="button"
          onClick={openCreateForm}
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[var(--color-primary)] px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[var(--color-primary-hover)] active:scale-95"
        >
          <span>+ Tambah Slide</span>
        </button>
      </div>

      {/* Notifikasi Status */}
      {feedback && (
        <div
          role="status"
          className={`rounded-xl border px-4 py-3 text-sm font-medium ${
            feedback.type === "success"
              ? "border-[var(--color-primary)]/20 bg-[var(--color-bg-surface)] text-[var(--color-primary)]"
              : "border-[var(--color-accent-hover)] bg-[var(--color-bg-surface)] text-[var(--color-accent-hover)]"
          }`}
        >
          {feedback.text}
        </div>
      )}

      {/* Form Tambah / Edit Slide */}
      {isFormOpen && (
        <form
          onSubmit={handleSubmit}
          className="space-y-5 rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-surface)] p-5 sm:p-7"
        >
          <div className="flex items-center justify-between border-b border-[var(--color-border)] pb-4">
            <h2 className="font-[family-name:var(--font-heading)] text-lg font-extrabold text-[var(--color-primary)]">
              {editingId ? "Edit Hero Slide" : "Tambah Hero Slide Baru"}
            </h2>
            <button
              type="button"
              onClick={closeForm}
              className="text-xs font-bold text-[var(--color-text-muted)] hover:text-[var(--color-primary)]"
            >
              Tutup
            </button>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <div className="space-y-1.5">
              <label className="block text-sm font-semibold text-[var(--color-text-primary)]">
                Eyebrow (Label Kecil di Atas Judul)
              </label>
              <input
                type="text"
                value={form.eyebrow || ""}
                onChange={(e) => setForm({ ...form, eyebrow: e.target.value })}
                placeholder="Contoh: Solusi Alat Berat Lampung"
                className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-base)] px-3.5 py-2.5 text-sm text-[var(--color-text-primary)] outline-none focus:border-[var(--color-primary)]"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="block text-sm font-semibold text-[var(--color-text-primary)]">
                  Urutan Tampil
                </label>
                <input
                  type="number"
                  min={1}
                  value={form.displayOrder}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      displayOrder: Number(e.target.value) || 1,
                    })
                  }
                  className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-base)] px-3.5 py-2.5 text-sm text-[var(--color-text-primary)] outline-none focus:border-[var(--color-primary)]"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-sm font-semibold text-[var(--color-text-primary)]">
                  Status
                </label>
                <select
                  value={form.status}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      status:
                        e.target.value === "DRAFT" ? "DRAFT" : "PUBLISHED",
                    })
                  }
                  className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-base)] px-3.5 py-2.5 text-sm text-[var(--color-text-primary)] outline-none focus:border-[var(--color-primary)]"
                >
                  <option value="PUBLISHED">PUBLISHED</option>
                  <option value="DRAFT">DRAFT</option>
                </select>
              </div>
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="block text-sm font-semibold text-[var(--color-text-primary)]">
              Judul Utama <span className="text-[var(--color-accent-hover)]">*</span>
            </label>
            <input
              type="text"
              required
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              placeholder="Masukkan judul hero slide"
              className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-base)] px-3.5 py-2.5 text-sm text-[var(--color-text-primary)] outline-none focus:border-[var(--color-primary)]"
            />
          </div>

          <div className="space-y-1.5">
            <label className="block text-sm font-semibold text-[var(--color-text-primary)]">
              Subjudul / Deskripsi Singkat
            </label>
            <textarea
              rows={3}
              value={form.subtitle || ""}
              onChange={(e) => setForm({ ...form, subtitle: e.target.value })}
              placeholder="Tuliskan keterangan singkat di bawah judul"
              className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-base)] px-3.5 py-2.5 text-sm text-[var(--color-text-primary)] outline-none focus:border-[var(--color-primary)]"
            />
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <div className="space-y-1.5">
              <label className="block text-sm font-semibold text-[var(--color-text-primary)]">
                Label Tombol CTA
              </label>
              <input
                type="text"
                value={form.ctaLabel || ""}
                onChange={(e) => setForm({ ...form, ctaLabel: e.target.value })}
                placeholder="Contoh: Lihat Proyek"
                className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-base)] px-3.5 py-2.5 text-sm text-[var(--color-text-primary)] outline-none focus:border-[var(--color-primary)]"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-sm font-semibold text-[var(--color-text-primary)]">
                Tautan Tombol CTA (URL)
              </label>
              <input
                type="text"
                value={form.ctaUrl || ""}
                onChange={(e) => setForm({ ...form, ctaUrl: e.target.value })}
                placeholder="Contoh: /proyek"
                className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-base)] px-3.5 py-2.5 text-sm text-[var(--color-text-primary)] outline-none focus:border-[var(--color-primary)]"
              />
            </div>
          </div>

          {/* Integrasi MediaUploader */}
          <MediaUploader
            label="Gambar Latar Hero Slide"
            value={form.imageUrl}
            onChange={(url) => setForm({ ...form, imageUrl: url })}
            folder="hero"
            acceptType="image"
            required
            helperText="Disarankan rasio landscape 16:9 agar tidak terpotong di desktop."
          />

          <div className="flex items-center justify-end gap-3 border-t border-[var(--color-border)] pt-4">
            <button
              type="button"
              onClick={closeForm}
              className="rounded-full border border-[var(--color-border)] px-5 py-2 text-sm font-bold text-[var(--color-text-primary)] hover:bg-[var(--color-bg-subtle)]"
            >
              Batal
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="rounded-full bg-[var(--color-primary)] px-6 py-2 text-sm font-bold text-white transition-colors hover:bg-[var(--color-primary-hover)] disabled:opacity-60"
            >
              {isSubmitting
                ? "Menyimpan..."
                : editingId
                  ? "Simpan Perubahan"
                  : "Simpan Slide"}
            </button>
          </div>
        </form>
      )}

      {/* Daftar Hero Slide */}
      {slides.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[var(--color-border)] bg-[var(--color-bg-surface)] p-10 text-center">
          <p className="text-sm font-medium text-[var(--color-text-muted)]">
            Belum ada hero slide. Klik <strong>+ Tambah Slide</strong> untuk mulai mengisi beranda.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {slides.map((slide) => (
            <div
              key={slide.id}
              className="flex flex-col gap-4 rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-surface)] p-4 sm:flex-row sm:items-center"
            >
              <div className="relative h-28 w-full shrink-0 overflow-hidden rounded-xl bg-[var(--color-bg-subtle)] sm:w-48">
                <img
                  src={slide.imageUrl}
                  alt={slide.title}
                  className="h-full w-full object-cover"
                />
                <span className="absolute top-2 left-2 rounded-md bg-[var(--color-primary)]/90 px-2 py-0.5 font-[family-name:var(--font-mono)] text-[10px] font-bold text-white">
                  #{slide.displayOrder}
                </span>
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`rounded-md px-2 py-0.5 font-[family-name:var(--font-mono)] text-[10px] font-bold uppercase tracking-wider ${
                      slide.status === "PUBLISHED"
                        ? "bg-[var(--color-accent)]/20 text-[var(--color-primary)]"
                        : "bg-[var(--color-bg-subtle)] text-[var(--color-text-muted)]"
                    }`}
                  >
                    {slide.status}
                  </span>
                  {slide.eyebrow && (
                    <span className="text-xs font-semibold text-[var(--color-text-muted)]">
                      {slide.eyebrow}
                    </span>
                  )}
                </div>

                <h3 className="mt-1.5 truncate font-[family-name:var(--font-heading)] text-base font-extrabold text-[var(--color-primary)]">
                  {slide.title}
                </h3>

                {slide.subtitle && (
                  <p className="mt-1 line-clamp-2 text-xs text-[var(--color-text-muted)]">
                    {slide.subtitle}
                  </p>
                )}

                {slide.ctaLabel && (
                  <p className="mt-2 font-[family-name:var(--font-mono)] text-[11px] text-[var(--color-text-muted)]">
                    CTA: {slide.ctaLabel} → {slide.ctaUrl || "#"}
                  </p>
                )}
              </div>

              <div className="flex shrink-0 flex-wrap items-center gap-2 sm:flex-col sm:items-stretch">
                <button
                  type="button"
                  onClick={() => openEditForm(slide)}
                  className="rounded-lg border border-[var(--color-border)] px-3.5 py-1.5 text-xs font-bold text-[var(--color-primary)] hover:border-[var(--color-primary)] hover:bg-[var(--color-bg-subtle)]"
                >
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => handleToggleStatus(slide)}
                  className="rounded-lg border border-[var(--color-border)] px-3.5 py-1.5 text-xs font-bold text-[var(--color-text-muted)] hover:bg-[var(--color-bg-subtle)] hover:text-[var(--color-primary)]"
                >
                  {slide.status === "PUBLISHED" ? "Jadikan Draft" : "Publikasikan"}
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(slide)}
                  className="rounded-lg border border-[var(--color-border)] px-3.5 py-1.5 text-xs font-bold text-[var(--color-accent-hover)] hover:bg-[var(--color-bg-subtle)]"
                >
                  Hapus
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}