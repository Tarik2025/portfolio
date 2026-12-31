import { Pencil, Plus, Trash2 } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

// Shown only to the signed-in owner. The server still checks every change.
const signedIn = () => Boolean(window.localStorage.getItem("token"));
const button = "inline-flex min-h-8 items-center gap-1.5 rounded-full border border-[var(--page-border)] bg-[var(--page-panel)] px-3 text-[11px] font-semibold transition hover:border-[var(--page-accent)]";

export function AdminControls({ section, id, label, canDelete = true }: { section: string; id?: string; label?: string; canDelete?: boolean }) {
  const { pathname } = useLocation();
  if (!signedIn() || !id) return null;
  const to = `/admin/edit/${section}/${id}`;
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Link to={to} state={{ from: pathname }} className={button}><Pencil size={12} aria-hidden="true" /> Edit{label ? ` ${label}` : ""}</Link>
      {canDelete && <Link to={`${to}?delete=1`} state={{ from: pathname }} className={`${button} text-red-500`}><Trash2 size={12} aria-hidden="true" /> Delete</Link>}
    </div>
  );
}

export function AdminAdd({ section }: { section: string }) {
  const { pathname } = useLocation();
  if (!signedIn()) return null;
  return (
    <div className="mb-5 flex justify-end">
      <Link to={`/admin/edit/${section}/new`} state={{ from: pathname }} className={button}><Plus size={12} aria-hidden="true" /> Add new</Link>
    </div>
  );
}
