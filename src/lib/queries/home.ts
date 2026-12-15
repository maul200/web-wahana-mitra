import { db } from "@/lib/db";
import type { CompanyProfileData, NewsArticleItem, ServiceItem } from "@/types/company";

function parseStringArray(raw: unknown): string[] {
  if (Array.isArray(raw)) {
    return raw.map((item) => String(item)).filter(Boolean);
  }
  if (typeof raw === "string" && raw.trim().length > 0) {
    try {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        return parsed.map((item) => String(item)).filter(Boolean);
      }
    } catch {
      return raw
        .split(/\r?\n|\|/)
        .map((s) => s.trim())
        .filter(Boolean);
    }
  }
  return [];
}

export async function getCompanyProfile(): Promise<CompanyProfileData | null> {
  try {
    const client = db as unknown as {
      orm?: {
        public?: {
          CompanyProfile?: {
            first?: () => Promise<Record<string, unknown> | null>;
          };
        };
      };
    };

    const row = await client.orm?.public?.CompanyProfile?.first?.();
    if (!row) return null;

    return {
      id: Number(row.id ?? 1),
      companyName: String(row.companyName ?? ""),
      tagline: row.tagline ? String(row.tagline) : null,
      foundedYear: row.foundedYear ? Number(row.foundedYear) : null,
      history: String(row.history ?? ""),
      vision: String(row.vision ?? ""),
      mission: parseStringArray(row.mission),
      coreValues: parseStringArray(row.coreValues),
      address: String(row.address ?? ""),
      phone: String(row.phone ?? ""),
      whatsapp: row.whatsapp ? String(row.whatsapp) : null,
      secondaryWhatsapp: row.secondaryWhatsapp ? String(row.secondaryWhatsapp) : null,
      email: String(row.email ?? ""),
      tokopediaUrl: row.tokopediaUrl ? String(row.tokopediaUrl) : null,
      operatingHours: String(row.operatingHours ?? ""),
      mapsEmbedUrl: row.mapsEmbedUrl ? String(row.mapsEmbedUrl) : null,
    };
  } catch {
    return null;
  }
}

export async function getPublishedServices(): Promise<ServiceItem[]> {
  try {
    const client = db as unknown as {
      orm?: {
        public?: {
          Service?: {
            all?: () => Promise<Array<Record<string, unknown>>>;
          };
        };
      };
    };

    const rows = (await client.orm?.public?.Service?.all?.()) ?? [];
    return rows
      .filter((r) => String(r.status ?? "") === "PUBLISHED")
      .sort((a, b) => Number(a.displayOrder ?? 0) - Number(b.displayOrder ?? 0))
      .map((r) => ({
        id: Number(r.id),
        title: String(r.title ?? ""),
        slug: String(r.slug ?? ""),
        shortSummary: String(r.shortSummary ?? ""),
        fullDescription: String(r.fullDescription ?? ""),
        benefits: parseStringArray(r.benefits),
        workflowSteps: parseStringArray(r.workflowSteps),
        coverImageUrl: r.coverImageUrl ? String(r.coverImageUrl) : null,
        ctaLabel: String(r.ctaLabel ?? "Konsultasi Sekarang"),
        displayOrder: Number(r.displayOrder ?? 0),
        status: String(r.status ?? "PUBLISHED"),
      }));
  } catch {
    return [];
  }
}

export async function getLatestNews(limit = 2): Promise<NewsArticleItem[]> {
  try {
    const client = db as unknown as {
      orm?: {
        public?: {
          NewsArticle?: {
            all?: () => Promise<Array<Record<string, unknown>>>;
          };
          NewsCategory?: {
            all?: () => Promise<Array<Record<string, unknown>>>;
          };
        };
      };
    };

    const [articles, categories] = await Promise.all([
      client.orm?.public?.NewsArticle?.all?.() ?? Promise.resolve([]),
      client.orm?.public?.NewsCategory?.all?.() ?? Promise.resolve([]),
    ]);

    const categoryMap = new Map<number, string>();
    for (const cat of categories) {
      categoryMap.set(Number(cat.id), String(cat.name ?? ""));
    }

    return articles
      .filter((a) => String(a.status ?? "") === "PUBLISHED")
      .sort((a, b) => {
        const dateA = a.publishedAt ? new Date(String(a.publishedAt)).getTime() : 0;
        const dateB = b.publishedAt ? new Date(String(b.publishedAt)).getTime() : 0;
        return dateB - dateA;
      })
      .slice(0, limit)
      .map((a) => ({
        id: Number(a.id),
        title: String(a.title ?? ""),
        slug: String(a.slug ?? ""),
        excerpt: String(a.excerpt ?? ""),
        coverImageUrl: a.coverImageUrl ? String(a.coverImageUrl) : null,
        readingTimeMinutes: Number(a.readingTimeMinutes ?? 3),
        publishedAt: a.publishedAt ? String(a.publishedAt) : null,
        categoryName: categoryMap.get(Number(a.categoryId)) ?? null,
      }));
  } catch {
    return [];
  }
}