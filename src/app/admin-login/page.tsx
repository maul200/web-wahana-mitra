"use client";

import { useActionState } from "react";
import Link from "next/link";
import { loginAdmin } from "./actions";

export default function AdminLoginPage() {
  const [state, formAction, isPending] = useActionState(loginAdmin, null);

  return (
    <main className="flex min-h-screen items-center justify-center bg-[var(--color-bg-base)] px-4 py-12 font-[family-name:var(--font-body)]">
      <div className="w-full max-w-md rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-surface)] p-8 shadow-sm sm:p-10">
        <div className="mb-8 text-center">
          <p className="font-[family-name:var(--font-mono)] text-xs font-bold uppercase tracking-wider text-[var(--color-accent)]">
            Portal Internal
          </p>
          <h1 className="mt-2 font-[family-name:var(--font-heading)] text-2xl font-extrabold tracking-tight text-[var(--color-primary)]">
            Masuk Admin
          </h1>
          <p className="mt-1.5 text-sm text-[var(--color-text-muted)]">
            Wahana Mitra Indonesia
          </p>
        </div>

        <form action={formAction} className="space-y-5">
          {state?.error && (
            <div
              role="alert"
              className="rounded-xl border border-[var(--color-accent-hover)] bg-[var(--color-bg-subtle)] px-4 py-3 text-sm font-medium text-[var(--color-accent-hover)]"
            >
              {state.error}
            </div>
          )}

          <div className="space-y-1.5">
            <label
              htmlFor="email"
              className="block text-sm font-semibold text-[var(--color-text-primary)]"
            >
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder="admin@wahanamitra.co.id"
              className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-base)] px-4 py-3 text-sm text-[var(--color-text-primary)] outline-none focus:border-[var(--color-primary)]"
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="password"
              className="block text-sm font-semibold text-[var(--color-text-primary)]"
            >
              Kata Sandi
            </label>
            <input
              id="password"
              name="password"
              type="password"
              required
              autoComplete="current-password"
              placeholder="••••••••"
              className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-base)] px-4 py-3 text-sm text-[var(--color-text-primary)] outline-none focus:border-[var(--color-primary)]"
            />
          </div>

          <button
            type="submit"
            disabled={isPending}
            className="w-full rounded-full bg-[var(--color-primary)] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[var(--color-primary-hover)] disabled:opacity-60"
          >
            {isPending ? "Memverifikasi..." : "Masuk ke Dashboard"}
          </button>
        </form>

        <div className="mt-6 text-center">
          <Link
            href="/"
            className="text-xs font-semibold text-[var(--color-text-muted)] hover:text-[var(--color-primary)]"
          >
            ← Kembali ke Website Publik
          </Link>
        </div>
      </div>
    </main>
  );
}