export default function Loading() {
  return (
    <div className="mx-auto max-w-7xl space-y-10 px-4 py-16 sm:px-6 lg:px-8" aria-busy="true" aria-label="Memuat halaman">
      <div className="h-80 w-full animate-pulse rounded-2xl bg-[var(--color-bg-subtle)]" />
      <div className="space-y-4">
        <div className="h-6 w-48 animate-pulse rounded bg-[var(--color-bg-subtle)]" />
        <div className="h-24 w-full animate-pulse rounded-xl bg-[var(--color-bg-subtle)]" />
      </div>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="h-56 animate-pulse rounded-2xl bg-[var(--color-bg-subtle)]" />
        <div className="h-56 animate-pulse rounded-2xl bg-[var(--color-bg-subtle)]" />
      </div>
    </div>
  );
}