import { AdminControls } from "../components/AdminControls";
import { ArrowDownToLine, ArrowLeft, ExternalLink } from "lucide-react";
import { Link, Navigate, useParams } from "react-router-dom";
import ApiResourceView from "../components/ApiResourceView";
import { getCertifications } from "../../services/portfolioApi";
import { useApiResource } from "../hooks/useApiResource";
import { fallbackCertifications } from "../data/apiFallbacks";
import { certificationSlug } from "../data/certificationSlug";

const button = "inline-flex min-h-10 items-center gap-2 rounded-full border border-[var(--page-border)] px-4 text-xs font-semibold transition hover:border-[var(--page-accent)]";

export default function CertificationDetailPage() {
  const { slug = "" } = useParams();
  const { state, retry } = useApiResource(getCertifications, fallbackCertifications);
  const notice = <ApiResourceView state={state} resource="certifications" isEmpty={() => false} emptyMessage="" onRetry={retry}>{() => null}</ApiResourceView>;

  if (state.status === "loading" || state.status === "error") {
    return <main className="mx-auto min-h-[60vh] max-w-5xl px-4 py-16 sm:px-6">{notice}</main>;
  }
  const certification = state.data.find((item) => certificationSlug(item.title) === slug);
  if (!certification) return <Navigate to="/certifications" replace />;

  const href = certification.verificationHref ?? certification.image;
  const isPdf = href?.toLowerCase().endsWith(".pdf");

  return (
    <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      {state.status === "fallback" && notice}
      <Link to="/certifications" className={button}><ArrowLeft size={14} /> All certifications</Link>
      <header className="mt-8">
        <div className="mb-4"><AdminControls section="certifications" id={certification.id} /></div>
        <p className="text-[10px] font-bold uppercase tracking-[.2em] text-[var(--page-accent)]">{certification.issuer}{certification.period ? ` · ${certification.period}` : ""}</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-5xl">{certification.title}</h1>
        {certification.summary && <p className="mt-4 max-w-2xl text-sm leading-7 text-[var(--page-muted)]">{certification.summary}</p>}
        <div className="mt-5 flex flex-wrap gap-2" aria-label={`Skills associated with ${certification.title}`}>
          {certification.skills.map((skill) => <span key={skill} className="rounded-full border border-[var(--page-border)] px-3 py-1.5 text-[11px]">{skill}</span>)}
        </div>
      </header>

      {href ? (
        <>
          <div className="mt-8 overflow-hidden rounded-3xl border border-[var(--page-border)] bg-white shadow-2xl">
            {isPdf
              ? <iframe src={`${href}#toolbar=0&navpanes=0&view=FitH`} title={`Certificate preview: ${certification.title}`} className="block aspect-[1.414] min-h-[320px] w-full" />
              : <img src={href} alt={certification.imageAlt ?? certification.title} className="block h-auto w-full" />}
          </div>
          <div className="mt-5 flex flex-wrap gap-3">
            <a href={href} download className={button}><ArrowDownToLine size={14} /> Download</a>
            <a href={href} target="_blank" rel="noreferrer" className={button}><ExternalLink size={14} /> {isPdf ? "Open PDF" : "Open image"}</a>
          </div>
        </>
      ) : (
        <p className="mt-8 text-sm text-[var(--page-muted)]">No certificate document is available.</p>
      )}
    </main>
  );
}
