import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import PortfolioImage from "./PortfolioImage";
import { getExperienceImageFallback } from "../data/heroImages";
import type { Experience } from "../data/types";

export default function ExperienceCard({ experience, index = 0 }: { experience: Experience; index?: number }) {
  return (
    <motion.article initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ delay: index * 0.08, duration: 0.45 }}>
      <Link to={`/experience/${experience.slug}`} className="group flex h-full flex-col overflow-hidden rounded-3xl border border-[var(--page-border)] bg-[var(--page-panel)] shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
        <div className="flex items-center justify-between gap-4 border-b border-[var(--page-border)] p-5">
          <div className="grid size-12 place-items-center overflow-hidden rounded-2xl bg-[var(--page-accent-soft)]">
            <PortfolioImage className="size-full object-contain p-2" src={experience.image} fallbackSrc={getExperienceImageFallback(experience.company)} alt={experience.imageAlt} loading="lazy" />
          </div>
          <span className="rounded-full bg-[var(--page-accent-soft)] px-3 py-1 text-[9px] font-semibold uppercase tracking-widest text-[var(--page-accent)]">{experience.period}</span>
        </div>
        <div className="flex flex-1 flex-col p-5">
          <p className="text-[10px] font-bold uppercase tracking-[.16em] text-[var(--page-muted)]">{experience.role}</p>
          <h3 className="mt-2 text-xl font-semibold tracking-tight">{experience.company}</h3>
          <p className="mt-3 flex-1 text-xs leading-6 text-[var(--page-muted)]">{experience.summary}</p>
          <div className="mt-4 flex flex-wrap gap-1.5">{experience.stack.slice(0, 4).map((tag) => <span key={tag} className="rounded-full border border-[var(--page-border)] px-2.5 py-1 text-[9px]">{tag}</span>)}</div>
          <span className="mt-5 inline-flex items-center gap-1 text-xs font-semibold text-[var(--page-accent)]">View role details <ArrowUpRight size={14} /></span>
        </div>
      </Link>
    </motion.article>
  );
}
