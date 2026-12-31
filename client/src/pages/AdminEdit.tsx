import { useEffect, useState } from "react";
import { Link, Navigate, useLocation, useNavigate, useParams, useSearchParams } from "react-router-dom";
import axios from "axios";
import { FiArrowLeft, FiTrash2 } from "react-icons/fi";
import api from "../api";
import { DeleteCheck, Editor, SECTIONS, errorText, loadSection, type Item, type Value } from "./AdminDashboard";

const card = "rounded-3xl border border-[var(--page-border)] bg-[var(--page-panel)] p-6 shadow-xl";

export default function AdminEdit() {
  const { section: key = "", id = "" } = useParams();
  const [params, setParams] = useSearchParams();
  const navigate = useNavigate();
  const from = (useLocation().state as { from?: string } | null)?.from ?? "/admin/dashboard";
  const section = SECTIONS.find((entry) => entry.name.toLowerCase() === key);
  const [item, setItem] = useState<Item | null>();
  const [error, setError] = useState("");
  const isNew = id === "new";
  const deleting = params.get("delete") === "1" && !isNew;

  useEffect(() => {
    if (!section) return;
    api.get("/api/auth/check")
      .then(() => loadSection(section))
      .then((records) => setItem(isNew ? null : records.find((record) => section.name === "Home" || record.id === id)))
      .catch((failure) => {
        if (axios.isAxiosError(failure) && failure.response?.status === 401) { localStorage.removeItem("token"); navigate("/admin"); }
        else setError(errorText(failure, "Could not load this record. Refresh to try again."));
      });
  }, [section, id, isNew, navigate]);

  if (!localStorage.getItem("token")) return <Navigate to="/admin" replace />;
  if (!section || section.fields.length + (deleting ? 1 : 0) === 0) return <Navigate to="/admin/dashboard" replace />;

  const save = async (values: Record<string, Value>) => {
    setError("");
    try {
      if (section.name === "Home") await api.put(section.path, values);
      else if (item) await api.put(`${section.path}/${item.id}`, values);
      else await api.post(section.path, values);
      navigate(from);
    } catch (failure) { setError(errorText(failure, "Could not save")); }
  };

  const label = String(item?.[section.title] ?? id);
  const ready = isNew || item !== undefined;

  return (
    <main className="mx-auto max-w-2xl px-4 py-10 sm:px-6">
      <Link to={from} className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--page-accent)]"><FiArrowLeft /> Back</Link>
      <h1 className="mb-6 mt-4 text-3xl font-semibold tracking-tight">{deleting ? "Delete from" : isNew ? "Add to" : "Edit"} {section.name}</h1>
      {error && <p role="alert" className="mb-4 text-sm text-red-500">{error}</p>}
      {!ready && !error && !deleting && <p className="text-sm text-[var(--page-muted)]">Loading…</p>}
      {deleting ? (
        <div className={card}>
          <DeleteCheck target={`${section.path}/${id}`} label={id === "all" ? "ALL messages" : label} onDone={async () => navigate(from)} />
        </div>
      ) : ready && (
        <div className={card}>
          <Editor fields={section.fields} item={item ?? undefined} onSave={save} notify={(message) => setError(message)} />
          {item && section.name !== "Home" && (
            <button type="button" onClick={() => setParams({ delete: "1" }, { replace: true, state: { from } })} className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-red-500"><FiTrash2 /> Delete this record</button>
          )}
        </div>
      )}
    </main>
  );
}
