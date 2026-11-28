import { useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { ArrowUpRight, X } from "lucide-react";
import { Link } from "react-router-dom";
import type { Experience, Project, Skill } from "../data/types";

interface SkillDialogProps {
  skill: Skill | null;
  projects: readonly Project[];
  experiences: readonly Experience[];
  onClose: () => void;
}

export default function SkillDialog({ skill, projects, experiences, onClose }: SkillDialogProps) {
  const [portalContainer, setPortalContainer] = useState<HTMLDivElement | null>(null);
  const relatedProjects = skill ? projects.filter((project) => skill.projectSlugs.includes(project.slug)) : [];
  const relatedExperiences = skill ? experiences.filter((experience) => skill.experienceSlugs.includes(experience.slug)) : [];

  return (
    <>
      <div ref={setPortalContainer} />
      {skill && <Dialog.Root open onOpenChange={(open) => { if (!open) onClose(); }}>
      <Dialog.Portal container={portalContainer}>
        <Dialog.Overlay className="fixed inset-0 z-[70] bg-slate-950/55 backdrop-blur-sm data-[state=open]:animate-in data-[state=closed]:animate-out" />
        <Dialog.Content className="fixed left-1/2 top-1/2 z-[80] max-h-[85vh] w-[calc(100%-32px)] max-w-lg -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-3xl border border-[var(--page-border)] bg-[var(--page-bg)] p-6 text-[var(--page-fg)] shadow-2xl sm:p-8">
          <div className="flex items-start justify-between gap-5">
            <div>
              <Dialog.Description className="text-[10px] font-bold uppercase tracking-[.18em] text-[var(--page-accent)]">{skill.category} · Skill details</Dialog.Description>
              <Dialog.Title className="mt-2 text-3xl font-semibold tracking-[-.05em]">{skill.name}</Dialog.Title>
            </div>
            <Dialog.Close asChild>
              <button type="button" className="grid size-9 place-items-center rounded-full border border-[var(--page-border)]" aria-label="Close skill details"><X size={17} /></button>
            </Dialog.Close>
          </div>
          {(skill.context || skill.usage) && (
            <div className="mt-6 rounded-2xl border border-[var(--page-border)] bg-[var(--page-panel)] p-4">
              {skill.context && <p className="text-sm leading-6">{skill.context}</p>}
              {skill.usage && <p className="mt-3 text-xs leading-5 text-[var(--page-muted)]">{skill.usage}</p>}
            </div>
          )}
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-widest">Projects</h3>
              <ul className="mt-3 space-y-2">
                {relatedProjects.length ? relatedProjects.map((project) => (
                  <li key={project.slug}><Link className="inline-flex items-center gap-1 text-sm text-[var(--page-accent)] hover:underline" to={`/projects/${project.slug}`} onClick={onClose}>{project.title}<ArrowUpRight size={13} /></Link></li>
                )) : <li className="text-xs text-[var(--page-muted)]">No listed project link.</li>}
              </ul>
            </div>
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-widest">Experience</h3>
              <ul className="mt-3 space-y-2">
                {relatedExperiences.length ? relatedExperiences.map((experience) => (
                  <li key={experience.slug}><Link className="inline-flex items-center gap-1 text-sm text-[var(--page-accent)] hover:underline" to={`/experience/${experience.slug}`} onClick={onClose}>{experience.company}<ArrowUpRight size={13} /></Link></li>
                )) : <li className="text-xs text-[var(--page-muted)]">No listed experience link.</li>}
              </ul>
            </div>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>}
    </>
  );
}
