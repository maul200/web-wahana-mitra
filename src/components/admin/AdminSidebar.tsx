"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { logoutAdmin } from "@/app/admin-login/actions";

interface NavItem {
  label: string;
  href: string;
  status: "ready" | "soon";
}

const NAV_ITEMS: NavItem[] = [
  { label: "Dashboard", href: "/admin", status: "ready" },
  { label: "Beranda", href: "/admin/beranda", status: "ready" },
  { label: "Profil", href: "/admin/profil", status: "soon" },
  { label: "Produk", href: "/admin/produk", status: "soon" },
  { label: "Layanan", href: "/admin/layanan", status: "soon" },
  { label: "Proyek", href: "/admin/proyek", status: "ready" },
  { label: "Berita", href: "/admin/berita", status: "ready" },
  { label: "Kontak", href: "/admin/kontak", status: "soon" },
];

export default function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="flex w-full shrink-0 flex-col border-b border-[var(--color-border)] bg-[var(--color-bg-surface)] lg:sticky lg:top-0 lg:h-screen lg:w-72 lg:border-r lg:border-b-0">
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

      {/* Menu Navigasi */}
      <nav className="flex gap-2 overflow-x-auto p-4 lg:flex-1 lg:flex-col lg:gap-1.5 lg:overflow-y-auto lg:p-5">
        {NAV_ITEMS.map((item) => {
          const isActive =
            item.href === "/admin"
              ? pathname === "/admin"
              : pathname.startsWith(item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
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

      {/* Footer Tautan Publik & Logout */}
      <div className="hidden space-y-2.5 border-t border-[var(--color-border)] p-5 lg:block">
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
  );
}