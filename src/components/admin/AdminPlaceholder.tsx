interface AdminPlaceholderProps {
  title: string;
  description: string;
}

export default function AdminPlaceholder({
  title,
  description,
}: AdminPlaceholderProps) {
  return (
    <div className="mx-auto max-w-4xl">
      <h1 className="font-[family-name:var(--font-heading)] text-2xl font-extrabold tracking-tight text-[var(--color-primary)] sm:text-3xl">
        Kelola {title}
      </h1>
      <div className="mt-6 rounded-2xl border border-dashed border-[var(--color-border)] bg-[var(--color-bg-surface)] p-10 text-center">
        <span className="inline-block rounded-full bg-[var(--color-bg-subtle)] px-3 py-1 font-[family-name:var(--font-mono)] text-xs font-bold uppercase tracking-wider text-[var(--color-text-muted)]">
          Segera Hadir
        </span>
        <p className="mx-auto mt-3 max-w-md text-sm text-[var(--color-text-muted)]">
          {description}
        </p>
      </div>
    </div>
  );
}