import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, BriefcaseBusiness } from "lucide-react";
import { Link } from "react-router-dom";
import AcademicTimeline from "../components/AcademicTimeline";
import ExperienceTimeline from "../components/ExperienceTimeline";

export default function Experience() {
  const reduceMotion = useReducedMotion();
  return (
    <main className="page-shell">
      <section className="relative overflow-hidden pb-10 pt-32 sm:pb-14 sm:pt-40">
        <div className="soft-grid absolute inset-x-0 top-0 -z-10 h-80" />
        <motion.div initial={reduceMotion ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }} className="section-wrap">
          <span className="eyebrow">Career journey</span>
          <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">Experience<span className="text-primary">.</span></h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-muted">Professional experience and academic milestones that shaped my journey as a developer.</p>
        </motion.div>
      </section>
      <section className="section-wrap pb-16 sm:pb-20" aria-labelledby="professional-experience-title">
        <div id="professional-experience-title" className="mb-6 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.15em] text-blue/70"><BriefcaseBusiness size={15} /> Professional Experience</div>
        <ExperienceTimeline />
      </section>
      <section className="section-wrap pb-16 sm:pb-20" aria-labelledby="academic-journey-title">
        <div className="mb-3">
          <span className="eyebrow !text-[#2563EB]">Learning &amp; growth</span>
          <h2 id="academic-journey-title" className="mt-3 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">Academic Journey<span className="text-[#3B82F6]">.</span></h2>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-muted">Education and qualifications that built the foundation for my career.</p>
        </div>
        <div className="mt-8">
          <AcademicTimeline />
        </div>
      </section>
      <section className="section-wrap pb-20 sm:pb-24">
        <div className="flex flex-col justify-between gap-5 rounded-[24px] border border-blue/[0.08] bg-white p-6 shadow-sm sm:flex-row sm:items-center sm:p-8">
          <div><h2 className="text-xl font-extrabold text-ink">Want to see the work?</h2><p className="mt-1 text-sm text-muted">Explore the projects behind this experience.</p></div>
          <Link to="/projects" className="inline-flex w-fit items-center gap-2 rounded-full bg-dark-blue px-5 py-3 text-sm font-bold text-white transition hover:bg-blue">View projects <ArrowRight size={15} /></Link>
        </div>
      </section>
    </main>
  );
}
