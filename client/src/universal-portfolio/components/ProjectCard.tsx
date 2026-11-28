import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import PortfolioImage from "./PortfolioImage";
import { heroImages } from "../data/heroImages";
import type { Project } from "../data/types";

export default function ProjectCard({ project, index = 0 }: { project: Project; index?: number }) {
  return (
    <motion.article initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.16 }} transition={{ delay: index * 0.07, duration: 0.45 }}>
      <Link to={`/projects/${project.slug}`} className="group flex h-full flex-col overflow-hidden rounded-3xl border border-[var(--page-border)] bg-[var(--page-panel)] shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
        <div className="relative h-52 overflow-hidden bg-[var(--page-accent-soft)]">
          <PortfolioImage className="size-full object-cover opacity-80 transition duration-500 group-hover:scale-105 group-hover:opacity-100" src={project.image} fallbackSrc={heroImages.computing.src} alt={project.imageAlt} loading="lazy" />
          <span className="absolute left-4 top-4 rounded-full border border-white/40 bg-slate-950/45 px-3 py-1.5 text-[9px] font-semibold uppercase tracking-wider text-white backdrop-blur">{project.kind}</span>
        </div>
        <div className="flex flex-1 flex-col p-5">
          <h3 className="text-xl font-semibold tracking-tight group-hover:text-[var(--page-accent)]">{project.title}</h3>
          <p className="mt-2 flex-1 text-xs leading-6 text-[var(--page-muted)]">{project.summary}</p>
          <div className="mt-4 flex flex-wrap gap-1.5">{project.stack.slice(0, 3).map((tag) => <span key={tag} className="rounded-full border border-[var(--page-border)] px-2.5 py-1 text-[9px]">{tag}</span>)}</div>
          <span className="mt-5 inline-flex items-center gap-1 text-xs font-semibold text-[var(--page-accent)]">Open case study <ArrowUpRight size={14} /></span>
        </div>
      </Link>
    </motion.article>
  );
}
