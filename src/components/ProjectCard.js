import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Check, ExternalLink, X } from "lucide-react";

const visualStyles = {
  property: "from-[#163B72] via-[#2563EB] to-[#8FB4EE]",
  learning: "from-[#1D477F] via-[#527DBA] to-[#9CBCEB]",
  tickets: "from-[#19365F] via-[#365F9A] to-[#7FA2D9]",
};

function ProjectVisual({ project }) {
  return (
    <div className="relative h-48 overflow-hidden bg-[#EEF4FF]">
      <img
        src={project.image}
        alt={`${project.name} illustrative interface preview`}
        loading="lazy"
        decoding="async"
        className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-dark-blue/25 via-transparent to-dark-blue/5" />
      <span className="absolute left-4 top-4 rounded-full border border-white/60 bg-white/90 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.13em] text-blue shadow-sm">
        UI illustration
      </span>
    </div>
  );
}

function DetailsModal({ project, onClose }) {
  return (
    <div className="fixed inset-0 z-[70] grid place-items-center overflow-y-auto bg-[#0B1E38]/55 p-4 backdrop-blur-sm" role="presentation" onMouseDown={(event) => {
      if (event.target === event.currentTarget) onClose();
    }}>
      <motion.section
        initial={{ opacity: 0, y: 16, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 12, scale: 0.98 }}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        className="my-auto w-full max-w-2xl overflow-hidden rounded-[26px] bg-white shadow-2xl"
      >
        <div className={`relative isolate overflow-hidden bg-gradient-to-br ${visualStyles[project.visual]} px-6 py-7 text-white sm:px-8`}>
          <img src={project.image} alt="" aria-hidden="true" className="absolute inset-0 -z-20 h-full w-full object-cover" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-dark-blue/95 via-dark-blue/80 to-blue/50" />
          <button type="button" onClick={onClose} aria-label="Close project details" className="absolute right-4 top-4 z-10 grid h-9 w-9 place-items-center rounded-full bg-white/15 transition hover:bg-white/25"><X size={18} /></button>
          <p className="text-xs font-bold uppercase tracking-[0.17em] text-white/70">{project.category} · {project.duration}</p>
          <h2 id="project-modal-title" className="mt-2 pr-10 text-2xl font-extrabold tracking-tight sm:text-3xl">{project.name}</h2>
          <p className="mt-1 text-sm font-semibold text-white/75">{project.role}</p>
          <p className="mt-5 text-[9px] font-bold uppercase tracking-[0.13em] text-white/60">Illustrative interface · not a product screenshot</p>
        </div>
        <div className="max-h-[65vh] overflow-y-auto p-6 sm:p-8">
          <h3 className="text-sm font-extrabold text-ink">About the project</h3>
          <p className="mt-2 text-sm leading-7 text-muted">{project.description}</p>
          <h3 className="mt-6 text-sm font-extrabold text-ink">My contribution</h3>
          <p className="mt-2 text-sm leading-7 text-muted">{project.responsibility}</p>
          <h3 className="mt-6 text-sm font-extrabold text-ink">Technologies</h3>
          <div className="mt-3 flex flex-wrap gap-2">
            {project.technologies.map((technology) => <span key={technology} className="rounded-lg bg-[#EFF6FF] px-2.5 py-1.5 text-xs font-semibold text-blue">{technology}</span>)}
          </div>
          {project.url && <a href={project.url} target="_blank" rel="noreferrer" className="mt-7 inline-flex items-center gap-2 rounded-full bg-dark-blue px-5 py-3 text-sm font-bold text-white transition hover:bg-blue">Visit live project <ExternalLink size={15} /></a>}
        </div>
      </motion.section>
    </div>
  );
}

export default function ProjectCard({ project, index = 0 }) {
  const [detailsOpen, setDetailsOpen] = useState(false);
  const reduceMotion = useReducedMotion();
  return (
    <>
      <motion.article
        initial={reduceMotion ? false : { opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.48, delay: index * 0.08 }}
        whileHover={reduceMotion ? undefined : { y: -5 }}
        className="group overflow-hidden rounded-[24px] border border-blue/[0.08] bg-white shadow-[0_12px_42px_rgba(22, 59, 114,0.05)] transition-shadow hover:shadow-soft"
      >
        <div className="relative">
          <ProjectVisual project={project} />
          
        </div>
        <div className="p-5 sm:p-6">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-primary">{project.duration}</p>
              <h2 className="mt-2 text-xl font-extrabold tracking-tight text-ink">{project.name}</h2>
            </div>
            <span className="mt-1 grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#EFF6FF] text-blue"><ArrowUpRight size={17} /></span>
          </div>
          <p className="mt-3 text-sm leading-6 text-muted">{project.description}</p>
          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.technologies.slice(0, 5).map((technology) => (
              <span key={technology} className="rounded-lg border border-blue/[0.07] bg-[#F8FAFF] px-2.5 py-1.5 text-[10px] font-semibold text-ink/70">{technology}</span>
            ))}
            {project.technologies.length > 5 && <span className="rounded-lg bg-[#EFF6FF] px-2.5 py-1.5 text-[10px] font-bold text-blue">+{project.technologies.length - 5}</span>}
          </div>
          <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-blue/[0.07] pt-4">
            <button type="button" onClick={() => setDetailsOpen(true)} className="inline-flex items-center gap-1.5 rounded-full bg-dark-blue px-4 py-2.5 text-xs font-bold text-white transition hover:bg-blue">
              View Details <ArrowUpRight size={14} />
            </button>
            {project.url ? (
              <a href={project.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 rounded-full border border-blue/15 px-4 py-2.5 text-xs font-bold text-blue transition hover:bg-[#EFF6FF]">
                View Project <ExternalLink size={13} />
              </a>
            ) : (
              <span className="inline-flex items-center gap-1.5 px-3 py-2.5 text-[11px] font-medium text-muted" title="Public project URL was not provided">
                <Check size={13} /> Project details available
              </span>
            )}
          </div>
        </div>
      </motion.article>
      <AnimatePresence>{detailsOpen && <DetailsModal project={project} onClose={() => setDetailsOpen(false)} />}</AnimatePresence>
    </>
  );
}
