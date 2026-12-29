"use server";

import { revalidatePath } from "next/cache";
import { db } from "@/lib/db";

export interface HeroSlideInput {
  eyebrow?: string | null;
  title: string;
  subtitle?: string | null;
  ctaLabel?: string | null;
  ctaUrl?: string | null;
  imageUrl: string;
  displayOrder: number;
  status: "PUBLISHED" | "DRAFT";
}

function getHeroSlideModel() {
  const client = db as unknown as {
    orm?: {
      public?: {
        HeroSlide?: {
          create?: (data: Record<string, unknown>) => Promise<Record<string, unknown>>;
          update?: (
            id: number,
            data: Record<string, unknown>
          ) => Promise<Record<string, unknown>>;
          delete?: (id: number) => Promise<unknown>;
          where?: (clause: Record<string, unknown>) => {
            update?: (data: Record<string, unknown>) => Promise<Record<string, unknown>>;
            delete?: () => Promise<unknown>;
          };
        };
      };
    };
  };

  return client.orm?.public?.HeroSlide;
}

export async function createHeroSlide(input: HeroSlideInput) {
  try {
    if (!input.title.trim()) {
      return { success: false, message: "Judul slide wajib diisi." };
    }
    if (!input.imageUrl.trim()) {
      return { success: false, message: "Gambar slide wajib diunggah." };
    }

    const model = getHeroSlideModel();
    if (!model?.create) {
      return { success: false, message: "Model HeroSlide tidak ditemukan pada kontrak Prisma." };
    }

    const slide = await model.create({
      eyebrow: input.eyebrow?.trim() || null,
      title: input.title.trim(),
      subtitle: input.subtitle?.trim() || null,
      ctaLabel: input.ctaLabel?.trim() || null,
      ctaUrl: input.ctaUrl?.trim() || null,
      imageUrl: input.imageUrl.trim(),
      displayOrder: Number(input.displayOrder) || 1,
      status: input.status,
    });

    revalidatePath("/");
    revalidatePath("/admin/beranda");
    return {
      success: true,
      data: {
        id: Number(slide.id),
        eyebrow: slide.eyebrow ? String(slide.eyebrow) : null,
        title: String(slide.title ?? ""),
        subtitle: slide.subtitle ? String(slide.subtitle) : null,
        ctaLabel: slide.ctaLabel ? String(slide.ctaLabel) : null,
        ctaUrl: slide.ctaUrl ? String(slide.ctaUrl) : null,
        imageUrl: String(slide.imageUrl ?? ""),
        displayOrder: Number(slide.displayOrder ?? 1),
        status: String(slide.status ?? "PUBLISHED"),
      },
    };
  } catch (error) {
    console.error("createHeroSlide error:", error);
    return { success: false, message: "Gagal menambahkan slide beranda." };
  }
}

export async function updateHeroSlide(id: number, input: HeroSlideInput) {
  try {
    if (!input.title.trim()) {
      return { success: false, message: "Judul slide wajib diisi." };
    }
    if (!input.imageUrl.trim()) {
      return { success: false, message: "Gambar slide wajib diunggah." };
    }

    const model = getHeroSlideModel();
    if (!model) {
      return { success: false, message: "Model HeroSlide tidak ditemukan pada kontrak Prisma." };
    }

    const payload = {
      eyebrow: input.eyebrow?.trim() || null,
      title: input.title.trim(),
      subtitle: input.subtitle?.trim() || null,
      ctaLabel: input.ctaLabel?.trim() || null,
      ctaUrl: input.ctaUrl?.trim() || null,
      imageUrl: input.imageUrl.trim(),
      displayOrder: Number(input.displayOrder) || 1,
      status: input.status,
    };

    const slide = model.where
      ? await model.where({ id }).update?.(payload)
      : await model.update?.(id, payload);

    if (!slide) {
      return { success: false, message: "Slide tidak ditemukan atau gagal diperbarui." };
    }

    revalidatePath("/");
    revalidatePath("/admin/beranda");
    return {
      success: true,
      data: {
        id: Number(slide.id),
        eyebrow: slide.eyebrow ? String(slide.eyebrow) : null,
        title: String(slide.title ?? ""),
        subtitle: slide.subtitle ? String(slide.subtitle) : null,
        ctaLabel: slide.ctaLabel ? String(slide.ctaLabel) : null,
        ctaUrl: slide.ctaUrl ? String(slide.ctaUrl) : null,
        imageUrl: String(slide.imageUrl ?? ""),
        displayOrder: Number(slide.displayOrder ?? 1),
        status: String(slide.status ?? "PUBLISHED"),
      },
    };
  } catch (error) {
    console.error("updateHeroSlide error:", error);
    return { success: false, message: "Gagal memperbarui slide beranda." };
  }
}

export async function toggleHeroSlideStatus(
  id: number,
  currentStatus: string
) {
  try {
    const nextStatus = currentStatus === "PUBLISHED" ? "DRAFT" : "PUBLISHED";
    const model = getHeroSlideModel();
    if (!model) {
      return { success: false, message: "Model HeroSlide tidak ditemukan." };
    }

    if (model.where) {
      await model.where({ id }).update?.({ status: nextStatus });
    } else {
      await model.update?.(id, { status: nextStatus });
    }

    revalidatePath("/");
    revalidatePath("/admin/beranda");
    return { success: true };
  } catch (error) {
    console.error("toggleHeroSlideStatus error:", error);
    return { success: false, message: "Gagal mengubah status slide." };
  }
}

export async function deleteHeroSlide(id: number) {
  try {
    const model = getHeroSlideModel();
    if (!model) {
      return { success: false, message: "Model HeroSlide tidak ditemukan." };
    }

    if (model.where) {
      await model.where({ id }).delete?.();
    } else {
      await model.delete?.(id);
    }

    revalidatePath("/");
    revalidatePath("/admin/beranda");
    return { success: true };
  } catch (error) {
    console.error("deleteHeroSlide error:", error);
    return { success: false, message: "Gagal menghapus slide beranda." };
  }
}