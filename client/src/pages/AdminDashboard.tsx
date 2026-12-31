import { useCallback, useEffect, useState, type ChangeEvent, type FormEvent, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { AnimatePresence, motion } from "framer-motion";
import { FiAward, FiBook, FiBriefcase, FiCheck, FiCode, FiEdit2, FiHome, FiLayers, FiLogOut, FiMail, FiPlus, FiSearch, FiShield, FiStar, FiTrash2, FiUpload, FiX } from "react-icons/fi";
import api from "../api";

type Value = string | number | boolean | string[] | undefined;
type Item = Record<string, Value> & { id: string };
type Kind = "text" | "long" | "list" | "number" | "file";
type Field = [key: string, label: string, kind?: Kind, required?: boolean];

interface Section {
  name: string;
  icon: typeof FiMail;
  path: string;
  title: string;
  subtitle?: string;
  fields: Field[];
}

const SECTIONS: Section[] = [
  { name: "Messages", icon: FiMail, path: "/api/messages", title: "name", subtitle: "email", fields: [] },
  { name: "Projects", icon: FiCode, path: "/api/projects", title: "title", subtitle: "description", fields: [["title", "Title", "text", true], ["description", "Description", "long", true], ["image", "Image", "file"], ["tech", "Tech", "list"], ["skills", "Skills"], ["githubUrl", "GitHub URL"], ["liveUrl", "Live URL"], ["order", "Order", "number"]] },
  { name: "Skills", icon: FiLayers, path: "/api/skills", title: "category", subtitle: "items", fields: [["category", "Category", "text", true], ["icon", "Icon", "file"], ["items", "Items", "list"], ["order", "Order", "number"]] },
  { name: "Education", icon: FiBook, path: "/api/education", title: "school", subtitle: "degree", fields: [["school", "School", "text", true], ["degree", "Degree", "text", true], ["period", "Period", "text", true], ["cgpa", "CGPA", "text", true], ["logo", "Logo", "file"], ["image", "Campus image", "file"], ["highlights", "Highlights", "list"], ["coursework", "Coursework", "list"], ["order", "Order", "number"]] },
  { name: "Internships", icon: FiBriefcase, path: "/api/internships", title: "company", subtitle: "role", fields: [["company", "Company", "text", true], ["role", "Role", "text", true], ["period", "Period", "text", true], ["description", "Description", "long", true], ["logo", "Logo", "file"], ["points", "Key points", "list"], ["skills", "Skills", "list"], ["certificate", "Certificate", "file"], ["order", "Order", "number"]] },
  { name: "Certifications", icon: FiAward, path: "/api/certifications", title: "title", subtitle: "issuer", fields: [["title", "Title", "text", true], ["issuer", "Issuer", "text", true], ["image", "Certificate file", "file"], ["points", "Points", "list"], ["tools", "Tools"], ["order", "Order", "number"]] },
  { name: "Achievements", icon: FiStar, path: "/api/certifications/achievements", title: "text", fields: [["text", "Text", "long", true], ["order", "Order", "number"]] },
  { name: "Home", icon: FiHome, path: "/api/home", title: "greeting", subtitle: "typingText", fields: [["greeting", "Greeting"], ["typingText", "Typing text", "long"], ["subtitle", "Subtitle"], ["description", "Description", "long"], ["profileImage", "Profile image", "file"]] },
];

const card = "rounded-2xl border border-[var(--page-border)] bg-[var(--page-panel)] backdrop-blur-xl";
const input = "w-full rounded-xl border border-[var(--page-border)] bg-[var(--page-bg)]/60 px-4 py-2.5 text-sm outline-none transition focus:border-[var(--page-accent)] focus:ring-4 focus:ring-[var(--page-accent-soft)]";
const primary = "inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--page-accent)] px-4 py-2.5 text-sm font-semibold text-[var(--page-bg)] shadow-lg transition hover:brightness-110 disabled:opacity-50";
const ghost = "inline-flex items-center justify-center gap-2 rounded-xl border border-[var(--page-border)] px-4 py-2.5 text-sm font-medium transition hover:border-[var(--page-accent)]";
const icon = "grid size-10 place-items-center rounded-xl border border-[var(--page-border)] transition hover:-translate-y-0.5";

const errorText = (error: unknown, fallback: string) =>
  (axios.isAxiosError<{ msg?: string }>(error) && error.response?.data?.msg) || fallback;

async function loadSection(section: Section): Promise<Item[]> {
  if (section.name === "Certifications" || section.name === "Achievements") {
    const { data } = await api.get("/api/certifications");
    return data.data[section.name.toLowerCase()];
  }
  const { data } = await api.get(section.path);
  if (section.name === "Home") return data.data ? [data.data] : [];
  return data.data;
}

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [records, setRecords] = useState<Record<string, Item[]>>({});
  const [active, setActive] = useState("Messages");
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Item | "new" | null>(null);
  const [removing, setRemoving] = useState<{ target: string; label: string } | null>(null);
  const [toast, setToast] = useState<{ msg: string; ok: boolean; id: number } | null>(null);

  const section = SECTIONS.find((entry) => entry.name === active)!;
  const items = records[active] ?? [];
  const visible = items.filter((item) => JSON.stringify(item).toLowerCase().includes(query.toLowerCase()));
  const notify = (msg: string, ok = true) => setToast({ msg, ok, id: Date.now() });

  const refresh = useCallback(async () => {
    const results = await Promise.allSettled(SECTIONS.map(loadSection));
    setRecords(Object.fromEntries(results.map((result, i) => [SECTIONS[i].name, result.status === "fulfilled" ? result.value : []])));
    if (results.some((result) => result.status === "rejected")) notify("Some sections could not be loaded.", false);
    setLoading(false);
  }, []);

  useEffect(() => {
    if (!localStorage.getItem("token")) { navigate("/admin"); return; }
    api.get("/api/auth/check").then(refresh).catch(() => { localStorage.removeItem("token"); navigate("/admin"); });
  }, [navigate, refresh]);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 3500);
    return () => clearTimeout(timer);
  }, [toast]);

  const save = async (values: Record<string, Value>) => {
    try {
      const existing = editing !== "new" && editing;
      if (active === "Home") await api.put(section.path, values);
      else if (existing) await api.put(`${section.path}/${existing.id}`, values);
      else await api.post(section.path, values);
      setEditing(null);
      notify(existing ? "Changes saved" : "Created");
      await refresh();
    } catch (error) { notify(errorText(error, "Could not save"), false); }
  };

  const markRead = async (id: string) => {
    try { await api.put(`/api/messages/${id}/read`); await refresh(); }
    catch (error) { notify(errorText(error, "Could not update"), false); }
  };

  const unread = (records.Messages ?? []).filter((message) => !message.isRead).length;

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <motion.header initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[.25em] text-[var(--page-accent)]">Control centre</p>
          <h1 className="mt-1 text-3xl font-semibold tracking-tight sm:text-4xl">Admin dashboard</h1>
          <p className="mt-2 flex items-center gap-2 text-xs text-[var(--page-muted)]"><FiShield /> Deleting requires your secret password and answer.</p>
        </div>
        <button type="button" className={ghost} onClick={() => { localStorage.removeItem("token"); navigate("/admin"); }}><FiLogOut /> Log out</button>
      </motion.header>

      <div className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {SECTIONS.slice(0, 7).concat(SECTIONS[7]).map((entry, i) => (
          <motion.button key={entry.name} type="button" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} whileHover={{ y: -4 }} whileTap={{ scale: 0.97 }}
            onClick={() => { setActive(entry.name); setEditing(null); setQuery(""); }} aria-pressed={active === entry.name}
            className={`${card} relative overflow-hidden p-4 text-left`}>
            {active === entry.name && <motion.span layoutId="active-section" className="absolute inset-0 rounded-2xl border-2 border-[var(--page-accent)] bg-[var(--page-accent-soft)]" />}
            <span className="relative flex items-center justify-between">
              <entry.icon className="text-[var(--page-accent)]" size={20} />
              <span className="text-2xl font-semibold tabular-nums">{loading ? "–" : records[entry.name]?.length ?? 0}</span>
            </span>
            <span className="relative mt-2 block text-xs font-medium text-[var(--page-muted)]">
              {entry.name}{entry.name === "Messages" && unread > 0 && <span className="ml-2 rounded-full bg-[var(--page-accent)] px-2 py-0.5 text-[10px] font-bold text-[var(--page-bg)]">{unread} new</span>}
            </span>
          </motion.button>
        ))}
      </div>

      <div className="mb-4 flex flex-wrap items-center gap-3">
        <label className="relative min-w-52 flex-1">
          <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--page-muted)]" />
          <input className={`${input} pl-11`} value={query} onChange={(event) => setQuery(event.target.value)} placeholder={`Search ${active.toLowerCase()}`} aria-label={`Search ${active}`} />
        </label>
        {active !== "Messages" && (active !== "Home" || items.length === 0) && <button type="button" className={primary} onClick={() => setEditing("new")}><FiPlus /> Add new</button>}
      </div>

      {loading ? (
        <div className="space-y-3">{[0, 1, 2].map((i) => <div key={i} className={`${card} h-20 animate-pulse`} />)}</div>
      ) : (
        <motion.ul layout className="space-y-3">
          <AnimatePresence mode="popLayout">
            {visible.map((item, i) => (
              <motion.li key={`${active}-${item.id}`} layout initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0, transition: { delay: Math.min(i, 10) * 0.04 } }} exit={{ opacity: 0, x: 40, scale: 0.96 }}
                className={`${card} flex flex-wrap items-center gap-4 p-4 transition-colors hover:border-[var(--page-accent)]`}>
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-[var(--page-accent-soft)] text-[var(--page-accent)]"><section.icon /></span>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-medium">{String(item[section.title] ?? "")}</p>
                  {section.subtitle && <p className="truncate text-xs text-[var(--page-muted)]">{[item[section.subtitle]].flat().join(", ")}</p>}
                  {active === "Messages" && <p className="mt-2 whitespace-pre-wrap break-words text-sm text-[var(--page-muted)]">{String(item.message ?? "")}</p>}
                </div>
                <div className="flex gap-2">
                  {active === "Messages" && !item.isRead && <button type="button" className={icon} onClick={() => markRead(item.id)} aria-label="Mark as read" title="Mark as read"><FiCheck /></button>}
                  {active !== "Messages" && <button type="button" className={icon} onClick={() => setEditing(item)} aria-label="Edit" title="Edit"><FiEdit2 /></button>}
                  {active !== "Home" && <button type="button" className={`${icon} text-red-500 hover:bg-red-500/10`} aria-label="Delete" title="Delete"
                    onClick={() => setRemoving({ target: `${section.path}/${item.id}`, label: String(item[section.title] ?? item.id) })}><FiTrash2 /></button>}
                </div>
              </motion.li>
            ))}
          </AnimatePresence>
          {visible.length === 0 && <li className={`${card} p-12 text-center text-sm text-[var(--page-muted)]`}>{query ? "Nothing matches your search." : "Nothing here yet."}</li>}
        </motion.ul>
      )}

      {active === "Messages" && items.length > 0 && (
        <button type="button" className={`${ghost} mt-4 text-red-500`} onClick={() => setRemoving({ target: "/api/messages/all", label: "ALL messages" })}><FiTrash2 /> Delete all messages</button>
      )}

      {createPortal(<AnimatePresence>
        {editing && (
          <Modal key="edit" title={`${editing === "new" ? "Add to" : "Edit"} ${active}`} onClose={() => setEditing(null)}>
            <Editor fields={section.fields} item={editing === "new" ? undefined : editing} onSave={save} notify={notify} />
          </Modal>
        )}
        {removing && (
          <Modal key="delete" title="Verify delete" onClose={() => setRemoving(null)}>
            <DeleteCheck {...removing} onDone={async () => { setRemoving(null); notify("Deleted"); await refresh(); }} />
          </Modal>
        )}
        {toast && (
          <motion.div key={toast.id} role="status" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 30 }}
            className={`fixed bottom-6 right-6 z-[95] max-w-sm rounded-xl px-5 py-3 text-sm font-medium text-white shadow-2xl ${toast.ok ? "bg-emerald-600" : "bg-red-600"}`}>{toast.msg}</motion.div>
        )}
      </AnimatePresence>, document.querySelector("[data-theme]") ?? document.body)}
    </main>
  );
}

function Modal({ title, onClose, children }: { title: string; onClose: () => void; children: ReactNode }) {
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[90] grid place-items-center bg-black/60 p-4 backdrop-blur-sm">
      <motion.div role="dialog" aria-modal="true" aria-label={title} initial={{ scale: 0.92, y: 30 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.95, y: 20 }} transition={{ type: "spring", damping: 24, stiffness: 280 }}
        className="max-h-[88vh] w-full max-w-xl overflow-y-auto rounded-3xl border border-[var(--page-border)] bg-[var(--page-bg)] p-6 shadow-2xl">
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-xl font-semibold">{title}</h2>
          <button type="button" className={icon} onClick={onClose} aria-label="Close"><FiX /></button>
        </div>
        {children}
      </motion.div>
    </motion.div>
  );
}

// Lists are edited one item per line, so an item may contain commas.
function Editor({ fields, item, onSave, notify }: { fields: Field[]; item?: Item; onSave: (values: Record<string, Value>) => Promise<void>; notify: (msg: string, ok?: boolean) => void }) {
  const [form, setForm] = useState<Record<string, string>>(() =>
    Object.fromEntries(fields.map(([key]) => [key, [item?.[key] ?? ""].flat().join("\n")])));
  const [busy, setBusy] = useState(false);
  const set = (key: string, value: string) => setForm((current) => ({ ...current, [key]: value }));

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    setBusy(true);
    await onSave(Object.fromEntries(fields.map(([key, , kind]) => [key,
      kind === "list" ? form[key].split("\n").map((line) => line.trim()).filter(Boolean)
        : kind === "number" ? Number(form[key]) || 0
          : form[key]])));
    setBusy(false);
  };

  const upload = async (key: string, event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const data = new FormData();
    data.append("file", file);
    try { set(key, (await api.post<{ url: string }>("/api/upload", data)).data.url); }
    catch (error) { notify(errorText(error, "Upload failed"), false); }
  };

  return (
    <form onSubmit={submit} className="space-y-4">
      {fields.map(([key, label, kind = "text", required], i) => (
        <motion.div key={key} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.03 }}>
          <label htmlFor={`field-${key}`} className="mb-1.5 block text-xs font-semibold text-[var(--page-muted)]">
            {label}{required && " *"}{kind === "list" && " (one per line)"}
          </label>
          {kind === "long" || kind === "list" ? (
            <textarea id={`field-${key}`} className={input} rows={4} required={required} value={form[key]} onChange={(event) => set(key, event.target.value)} />
          ) : (
            <div className="flex gap-2">
              <input id={`field-${key}`} className={input} type={kind === "number" ? "number" : "text"} required={required} value={form[key]} onChange={(event) => set(key, event.target.value)} />
              {kind === "file" && !import.meta.env.PROD && (
                <label className={`${ghost} cursor-pointer`} title="Upload a file"><FiUpload /><input type="file" className="sr-only" accept="image/*,application/pdf" onChange={(event) => upload(key, event)} /></label>
              )}
            </div>
          )}
          {kind === "file" && import.meta.env.PROD && <p className="mt-1 text-[11px] text-[var(--page-muted)]">Paste the path of a file in the server media folder, for example /certificates/name.pdf</p>}
        </motion.div>
      ))}
      <button type="submit" className={`${primary} w-full`} disabled={busy}><FiCheck /> {busy ? "Saving…" : "Save"}</button>
    </form>
  );
}

function DeleteCheck({ target, label, onDone }: { target: string; label: string; onDone: () => Promise<void> }) {
  const [question, setQuestion] = useState("");
  const [password, setPassword] = useState("");
  const [answer, setAnswer] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    api.get<{ question: string }>("/api/auth/delete-question")
      .then((res) => setQuestion(res.data.question))
      .catch((failure) => setError(errorText(failure, "Could not load the secret question")));
  }, []);

  const confirm = async (event: FormEvent) => {
    event.preventDefault();
    setBusy(true);
    setError("");
    try {
      await api.delete(target, { data: { password, answer } });
      await onDone();
    } catch (failure) { setError(errorText(failure, "Could not delete")); }
    setBusy(false);
  };

  return (
    <form onSubmit={confirm} className="space-y-4">
      <p className="rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm">You are about to permanently delete <strong className="break-words">{label}</strong>.</p>
      <div>
        <label htmlFor="delete-password" className="mb-1.5 block text-xs font-semibold text-[var(--page-muted)]">Secret password</label>
        <input id="delete-password" type="password" autoFocus required autoComplete="off" className={input} value={password} onChange={(event) => setPassword(event.target.value)} />
      </div>
      <div>
        <label htmlFor="delete-answer" className="mb-1.5 block text-xs font-semibold text-[var(--page-muted)]">{question || "Secret question"}</label>
        <input id="delete-answer" type="password" required autoComplete="off" className={input} value={answer} onChange={(event) => setAnswer(event.target.value)} />
      </div>
      <button type="submit" disabled={busy || !question} className={`${primary} w-full !bg-red-600 !text-white`}><FiTrash2 /> {busy ? "Checking…" : "Verify and delete"}</button>
      {error && <p role="alert" className="text-sm text-red-500">{error}</p>}
    </form>
  );
}
