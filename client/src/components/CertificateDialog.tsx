import * as Dialog from "@radix-ui/react-dialog";
import { ArrowDownToLine, ExternalLink, X } from "lucide-react";
import type { Certification } from "../data/types";

interface CertificateDialogProps {
  certification: Certification | null;
  onClose: () => void;
}

export default function CertificateDialog({ certification, onClose }: CertificateDialogProps) {
  const certificateHref = certification?.verificationHref ?? certification?.image;

  return (
    <Dialog.Root open={Boolean(certification)} onOpenChange={(open) => { if (!open) onClose(); }}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[70] bg-slate-950/65 backdrop-blur-sm" />
        {certification && (
          <Dialog.Content className="fixed left-1/2 top-1/2 z-[80] flex max-h-[92vh] w-[calc(100%-24px)] max-w-5xl -translate-x-1/2 -translate-y-1/2 flex-col overflow-hidden rounded-3xl border border-[var(--page-border)] bg-[var(--page-bg)] text-[var(--page-fg)] shadow-2xl">
            <header className="flex items-start justify-between gap-4 border-b border-[var(--page-border)] px-5 py-4 sm:px-7">
              <div>
                <Dialog.Description className="text-[9px] font-bold uppercase tracking-[.18em] text-[var(--page-accent)]">
                  {certification.issuer}{certification.period ? ` · ${certification.period}` : ""}
                </Dialog.Description>
                <Dialog.Title className="mt-1 text-lg font-semibold tracking-tight sm:text-xl">{certification.title}</Dialog.Title>
              </div>
              <Dialog.Close asChild>
                <button type="button" className="grid size-9 shrink-0 place-items-center rounded-full border border-[var(--page-border)]" aria-label="Close certificate preview"><X size={17} /></button>
              </Dialog.Close>
            </header>
            {certificateHref ? (
              <iframe
                src={certificateHref}
                title={`Certificate preview: ${certification.title}`}
                className="min-h-0 flex-1 bg-slate-200"
                style={{ height: "min(68vh, 760px)" }}
              />
            ) : (
              <div className="grid min-h-72 place-items-center p-8 text-sm text-[var(--page-muted)]">No certificate document is available for preview.</div>
            )}
            <footer className="flex flex-col gap-3 border-t border-[var(--page-border)] px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-7">
              <div className="flex flex-wrap gap-1.5" aria-label={`Skills associated with ${certification.title}`}>
                {certification.skills.map((skill) => <span key={skill} className="rounded-full border border-[var(--page-border)] px-2.5 py-1 text-[9px]">{skill}</span>)}
              </div>
              {certificateHref && (
                <div className="flex shrink-0 gap-2">
                  <a href={certificateHref} download className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-[var(--page-border)] px-3 text-[10px] font-semibold hover:bg-[var(--page-accent-soft)]"><ArrowDownToLine size={13} /> Download</a>
                  <a href={certificateHref} target="_blank" rel="noreferrer" className="inline-flex min-h-9 items-center gap-1.5 rounded-full bg-[var(--page-fg)] px-3 text-[10px] font-semibold text-[var(--page-bg)] hover:opacity-80"><ExternalLink size={13} /> Open PDF</a>
                </div>
              )}
            </footer>
          </Dialog.Content>
        )}
      </Dialog.Portal>
    </Dialog.Root>
  );
}
