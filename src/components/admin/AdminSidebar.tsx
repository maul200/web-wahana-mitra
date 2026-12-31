"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { logoutAdmin } from "@/app/admin-login/actions";

type NavIconKey =
  | "dashboard"
  | "beranda"
  | "profil"
  | "produk"
  | "layanan"
  | "proyek"
  | "berita"
  | "kontak";

interface NavItem {
  label: string;
  href: string;
  status: "ready" | "soon";
  icon: NavIconKey;
}

const NAV_ITEMS: NavItem[] = [
  { label: "Dashboard", href: "/admin", status: "ready", icon: "dashboard" },
  { label: "Beranda", href: "/admin/beranda", status: "ready", icon: "beranda" },
  { label: "Profil", href: "/admin/profil", status: "soon", icon: "profil" },
  { label: "Produk", href: "/admin/produk", status: "soon", icon: "produk" },
  { label: "Layanan", href: "/admin/layanan", status: "soon", icon: "layanan" },
  { label: "Proyek", href: "/admin/proyek", status: "ready", icon: "proyek" },
  { label: "Berita", href: "/admin/berita", status: "ready", icon: "berita" },
  { label: "Kontak", href: "/admin/kontak", status: "soon", icon: "kontak" },
];

function NavIcon({ name }: { name: NavIconKey }) {
  const shared = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    className: "h-[18px] w-[18px] shrink-0",
    "aria-hidden": true as const,
  };

  switch (name) {
    case "dashboard":
      return (
        <svg {...shared}>
          <rect x="3" y="3" width="7" height="7" rx="1.5" />
          <rect x="14" y="3" width="7" height="7" rx="1.5" />
          <rect x="14" y="14" width="7" height="7" rx="1.5" />
          <rect x="3" y="14" width="7" height="7" rx="1.5" />
        </svg>
      );
    case "beranda":
      return (
        <svg {...shared}>
          <path d="M3 10.5 12 3l9 7.5" />
          <path d="M5 9.5V20a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1V9.5" />
        </svg>
      );
    case "profil":
      return (
        <svg {...shared}>
          <path d="M4 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16" />
          <path d="M16 9h2a2 2 0 0 1 2 2v10" />
          <path d="M2 21h20M8 7h4M8 11h4M8 15h4" />
        </svg>
      );
    case "produk":
      return (
        <svg {...shared}>
          <path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z" />
          <path d="m12 12 8-4.5M12 12v9M12 12 4 7.5" />
        </svg>
      );
    case "layanan":
      return (
        <svg {...shared}>
          <path d="M12 3 2 8l10 5 10-5-10-5Z" />
          <path d="m2 12 10 5 10-5" />
          <path d="m2 16 10 5 10-5" />
        </svg>
      );
    case "proyek":
      return (
        <svg {...shared}>
          <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z" />
        </svg>
      );
    case "berita":
      return (
        <svg {...shared}>
          <rect x="4" y="3" width="16" height="18" rx="2" />
          <path d="M8 7h8M8 11h8M8 15h5" />
        </svg>
      );
    case "kontak":
      return (
        <svg {...shared}>
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="m3 7 9 6 9-6" />
        </svg>
      );
  }
}

function isRouteActive(pathname: string, href: string): boolean {
  if (href === "/admin") return pathname === "/admin";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function AdminSidebar() {
  const pathname = usePathname();

  return (
    <>
      {/* Header Atas Khusus Mobile: Wahana Mitra rata kiri, Lihat Web rata tengah, Ikon Keluar kanan */}
      <header className="sticky top-0 z-40 grid h-16 w-full grid-cols-[1fr_auto_1fr] items-center gap-2 border-b border-[var(--color-border)] bg-[var(--color-bg-surface)] px-3.5 sm:px-6 lg:hidden">
        {/* Kiri: Brand tetap rata kiri */}
        <Link
          href="/admin"
          className="flex min-w-0 flex-col items-start justify-self-start leading-none sm:flex-row sm:items-baseline sm:gap-1.5"
        >
          <span className="max-w-full truncate font-[family-name:var(--font-heading)] text-[13px] font-extrabold tracking-tight text-[var(--color-primary)] sm:text-[15px]">
            Wahana Mitra
          </span>
          <span className="mt-0.5 font-[family-name:var(--font-mono)] text-[9px] font-bold uppercase tracking-wider text-[var(--color-accent)] sm:mt-0 sm:text-[10px]">
            Admin
          </span>
        </Link>

        {/* Tengah: Lihat Web benar-benar rata tengah */}
        <Link
          href="/"
          className="inline-flex items-center justify-center gap-1 justify-self-center whitespace-nowrap rounded-lg border border-[var(--color-border)] px-2.5 py-1.5 text-[11px] font-bold text-[var(--color-primary)] transition-colors hover:border-[var(--color-primary)] hover:bg-[var(--color-bg-subtle)] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)]"
        >
          <span>Lihat Web</span>
          <span aria-hidden="true">↗</span>
        </Link>

        {/* Kanan: Ikon Keluar */}
        <form action={logoutAdmin} className="justify-self-end">
          <button
            type="submit"
            aria-label="Keluar dari panel admin"
            title="Keluar"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--color-border)] text-[var(--color-accent-hover)] transition-colors hover:bg-[var(--color-bg-subtle)] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)]"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-[18px] w-[18px] shrink-0"
              aria-hidden="true"
            >
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
              <path d="m16 17 5-5-5-5M21 12H9" />
            </svg>
          </button>
        </form>
      </header>

      {/* Sidebar Desktop (tetap sama) */}
      <aside className="hidden lg:sticky lg:top-0 lg:flex lg:h-screen lg:w-72 lg:shrink-0 lg:flex-col lg:border-r lg:border-[var(--color-border)] lg:bg-[var(--color-bg-surface)]">
        {/* Header Brand */}
        <div className="flex h-20 items-center justify-between border-b border-[var(--color-border)] px-6">
          <Link
            href="/admin"
            className="font-[family-name:var(--font-heading)] text-lg font-extrabold tracking-tight text-[var(--color-primary)]"
          >
            Wahana Mitra{" "}
            <span className="font-[family-name:var(--font-mono)] text-xs font-bold uppercase tracking-wider text-[var(--color-accent)]">
              Admin
            </span>
          </Link>
        </div>

        {/* Menu Navigasi Desktop */}
        <nav
          aria-label="Navigasi Admin Desktop"
          className="flex flex-1 flex-col gap-1.5 overflow-y-auto p-5"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = isRouteActive(pathname, item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`flex shrink-0 items-center justify-between gap-3 rounded-xl px-4 py-3.5 text-[15px] font-semibold transition-colors ${
                  isActive
                    ? "bg-[var(--color-primary)] text-white shadow-sm"
                    : "text-[var(--color-text-primary)] hover:bg-[var(--color-bg-subtle)] hover:text-[var(--color-primary)]"
                }`}
              >
                <span>{item.label}</span>
                {item.status === "soon" && (
                  <span
                    className={`rounded-md px-2 py-0.5 font-[family-name:var(--font-mono)] text-[11px] font-bold uppercase tracking-wide ${
                      isActive
                        ? "bg-white/20 text-white"
                        : "bg-[var(--color-bg-subtle)] text-[var(--color-text-muted)]"
                    }`}
                  >
                    Soon
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Footer Tautan Publik & Logout Desktop */}
        <div className="space-y-2.5 border-t border-[var(--color-border)] p-5">
          <Link
            href="/"
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-[var(--color-border)] px-4 py-3 text-sm font-bold text-[var(--color-primary)] transition-colors hover:border-[var(--color-primary)] hover:bg-[var(--color-bg-subtle)]"
          >
            <span>Lihat Website Publik</span>
            <span aria-hidden="true">↗</span>
          </Link>

          <form action={logoutAdmin}>
            <button
              type="submit"
              className="flex w-full items-center justify-center rounded-xl border border-[var(--color-border)] px-4 py-2.5 text-sm font-bold text-[var(--color-accent-hover)] transition-colors hover:bg-[var(--color-bg-subtle)]"
            >
              Keluar
            </button>
          </form>
        </div>
      </aside>

      {/* Bottom Navigation Tetap (2 x 4 Menu) Khusus Mobile */}
      <nav
        aria-label="Navigasi Admin Mobile"
        className="fixed inset-x-0 bottom-0 z-50 border-t border-[var(--color-border)] bg-[var(--color-bg-surface)] pb-[env(safe-area-inset-bottom)] shadow-lg lg:hidden"
      >
        <div className="grid grid-cols-4 gap-1 px-2 py-2">
          {NAV_ITEMS.map((item) => {
            const isActive = isRouteActive(pathname, item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`relative flex min-h-[48px] flex-col items-center justify-center gap-1 rounded-xl px-1 py-1.5 text-center transition-colors active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)] ${
                  isActive
                    ? "bg-[var(--color-primary)] text-white shadow-sm"
                    : "text-[var(--color-text-primary)] hover:bg-[var(--color-bg-subtle)] hover:text-[var(--color-primary)]"
                }`}
              >
                {item.status === "soon" && (
                  <span
                    className={`absolute top-1 right-1 rounded px-1 py-[1px] font-[family-name:var(--font-mono)] text-[7px] font-bold uppercase leading-none tracking-tight ${
                      isActive
                        ? "bg-white/20 text-white"
                        : "bg-[var(--color-bg-subtle)] text-[var(--color-text-muted)]"
                    }`}
                  >
                    Soon
                  </span>
                )}
                <span
                  className={
                    item.status === "soon" && !isActive ? "opacity-75" : ""
                  }
                >
                  <NavIcon name={item.icon} />
                </span>
                <span className="max-w-full truncate text-[10px] font-bold leading-tight">
                  {item.label}
                </span>
              </Link>
            );
          })}
        </div>
      </nav>
    </>
  );
}