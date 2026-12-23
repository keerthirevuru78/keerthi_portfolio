import { useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { SlidersHorizontal } from "lucide-react";
import ProjectCard from "../components/ProjectCard";
import { projects } from "../data/projects";

const filters = ["All", "React.js", "Next.js", "Node.js", "MongoDB", "Tailwind CSS"];

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState("All");
  const reduceMotion = useReducedMotion();
  const visibleProjects = useMemo(() => activeFilter === "All"
    ? projects
    : projects.filter((project) => project.technologies.includes(activeFilter)), [activeFilter]);

  return (
    <main className="page-shell">
      <section className="relative overflow-hidden pb-9 pt-32 sm:pb-12 sm:pt-40">
        <div className="soft-grid absolute inset-x-0 top-0 -z-10 h-80" />
        <motion.div initial={reduceMotion ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }} className="section-wrap">
          <span className="eyebrow">Selected work</span>
          <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">Projects<span className="text-primary">.</span></h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-muted">A selection of platforms and product experiences I&apos;ve contributed to throughout my career.</p>
        </motion.div>
      </section>
      <section className="section-wrap pb-20 sm:pb-24">
        <div className="mb-6 flex items-start gap-3">
          <SlidersHorizontal size={17} className="mt-2 text-blue" />
          <div className="flex flex-wrap gap-2">
            {filters.map((filter) => (
              <button key={filter} type="button" onClick={() => setActiveFilter(filter)} aria-pressed={activeFilter === filter} className={`rounded-full border px-4 py-2 text-xs font-bold transition ${activeFilter === filter ? "border-dark-blue bg-dark-blue text-white" : "border-blue/10 bg-white text-muted hover:border-blue/30 hover:text-blue"}`}>
                {filter}
              </button>
            ))}
          </div>
        </div>
        <motion.div layout className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visibleProjects.map((project, index) => <ProjectCard key={project.name} project={project} index={index} />)}
        </motion.div>
      </section>
    </main>
  );
}
