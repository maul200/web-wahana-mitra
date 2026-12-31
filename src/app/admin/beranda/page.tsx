import { Suspense } from "react";
import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import { db } from "@/lib/db";
import HeroSlideManager, {
  type HeroSlideItem,
} from "@/components/admin/HeroSlideManager";

async function HeroSlideContent() {
  const session = await getAdminSession();
  if (!session) {
    redirect("/admin-login");
  }

  let slides: HeroSlideItem[] = [];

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

    const rows = (await client.orm?.public?.HeroSlide?.all?.()) ?? [];

    slides = rows
      .map((row) => ({
        id: Number(row.id ?? 0),
        eyebrow: row.eyebrow ? String(row.eyebrow) : null,
        title: String(row.title ?? ""),
        subtitle: row.subtitle ? String(row.subtitle) : null,
        ctaLabel: row.ctaLabel ? String(row.ctaLabel) : null,
        ctaUrl: row.ctaUrl ? String(row.ctaUrl) : null,
        imageUrl: String(row.imageUrl ?? ""),
        displayOrder: Number(row.displayOrder ?? 1),
        status: String(row.status ?? "PUBLISHED"),
      }))
      .sort((a, b) => a.displayOrder - b.displayOrder);
  } catch (error) {
    console.error("AdminBerandaPage fetch error:", error);
  }

  return <HeroSlideManager initialSlides={slides} />;
}

export default function AdminBerandaPage() {
  return (
    <Suspense
      fallback={
        <div className="space-y-4">
          <div className="h-8 w-64 animate-pulse rounded-lg bg-[var(--color-bg-subtle)]" />
          <div className="h-32 w-full animate-pulse rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-surface)]" />
        </div>
      }
    >
      <HeroSlideContent />
    </Suspense>
  );
}