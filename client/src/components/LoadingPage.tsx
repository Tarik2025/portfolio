export default function LoadingPage() {
  return (
    <div className="grid min-h-[70vh] place-items-center px-6" role="status" aria-live="polite">
      <div className="flex items-center gap-3 rounded-2xl border border-[var(--page-border)] bg-[var(--page-panel)] px-5 py-4 text-sm text-[var(--page-muted)]">
        <span className="size-2 animate-pulse rounded-full bg-[var(--page-accent)]" />
        Getting the next page ready…
      </div>
    </div>
  );
}
