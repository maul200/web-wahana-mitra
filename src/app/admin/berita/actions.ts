"use server";

import { revalidatePath } from "next/cache";
import { getAdminSession } from "@/lib/auth";
import { db } from "@/lib/db";

export interface NewsInput {
  title: string;
  content: string;
  publishedAt: string;
  coverImageUrl: string;
}

type Row = Record<string, unknown>;

export async function createNews(input: NewsInput) {
  const session = await getAdminSession();
  if (!session) return { success: false, message: "Silakan login ulang." };

  const title = input.title.trim();
  const content = input.content.trim();
  if (!title || !content) {
    return { success: false, message: "Judul dan isi berita wajib diisi." };
  }

  try {
    const client = db as unknown as {
      orm: {
        public: {
          User: {
            all: () => Promise<Row[]>;
            create: (data: Row) => Promise<Row>;
          };
          NewsArticle: { create: (data: Row) => Promise<Row> };
        };
      };
    };

    // Berita wajib punya penulis. Kalau tabel User kosong, buat penulis "Admin".
    const users = await client.orm.public.User.all();
    const author =
      users[0] ??
      (await client.orm.public.User.create({
        name: "Admin",
        email: "admin@wahanamitra.local",
        passwordHash: "-",
      }));

    const slug = `${title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "")}-${Date.now().toString(36)}`;

    await client.orm.public.NewsArticle.create({
      authorId: Number(author.id),
      title,
      slug,
      excerpt: content.slice(0, 160),
      content,
      coverImageUrl: input.coverImageUrl || null,
      readingTimeMinutes: Math.max(1, Math.ceil(content.split(/\s+/).length / 200)),
      status: "PUBLISHED",
      publishedAt: input.publishedAt
        ? new Date(`${input.publishedAt}T00:00:00+07:00`)
        : new Date(),
    });

    revalidatePath("/berita");
    revalidatePath("/admin/berita");
    return { success: true, message: "Berita tersimpan." };
  } catch (error) {
    console.error("createNews error:", error);
    return { success: false, message: "Gagal menyimpan berita. Cek terminal." };
  }
}