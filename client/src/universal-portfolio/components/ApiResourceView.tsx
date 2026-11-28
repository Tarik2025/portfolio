import type { ReactNode } from "react";
import type { ApiResourceState } from "../hooks/useApiResource";

interface ApiResourceViewProps<T> {
  state: ApiResourceState<T>;
  resource: string;
  isEmpty: (data: T) => boolean;
  emptyMessage: string;
  onRetry: () => void;
  children: (data: T) => ReactNode;
}

export default function ApiResourceView<T>({
  state,
  resource,
  isEmpty,
  emptyMessage,
  onRetry,
  children,
}: ApiResourceViewProps<T>) {
  if (state.status === "loading") {
    return <p className="rounded-2xl border border-[var(--page-border)] bg-[var(--page-panel)] p-5 text-sm text-[var(--page-muted)]" role="status">Loading {resource}…</p>;
  }

  if (state.status === "error") {
    return (
      <div className="rounded-2xl border border-rose-400/40 bg-rose-950/20 p-5 text-sm" role="alert">
        <p>{state.message}</p>
        <button type="button" onClick={onRetry} className="mt-3 rounded-full border border-current px-4 py-2 text-xs font-semibold">Retry {resource}</button>
      </div>
    );
  }

  if (isEmpty(state.data)) {
    return <p className="rounded-2xl border border-[var(--page-border)] bg-[var(--page-panel)] p-5 text-sm text-[var(--page-muted)]" role="status">{emptyMessage}</p>;
  }

  return children(state.data);
}
