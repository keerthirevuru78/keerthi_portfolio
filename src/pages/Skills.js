import { motion, useReducedMotion } from "framer-motion";
import { Sparkles } from "lucide-react";
import SkillCard from "../components/SkillCard";
import { skillGroups } from "../data/skills";

export default function Skills() {
  const reduceMotion = useReducedMotion();
  return (
    <main className="page-shell">
      <section className="relative overflow-hidden pb-10 pt-32 sm:pb-14 sm:pt-40">
        <div className="soft-grid absolute inset-x-0 top-0 -z-10 h-80" />
        <motion.div initial={reduceMotion ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }} className="section-wrap">
          <span className="eyebrow">Technical toolkit</span>
          <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h1 className="text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">Skills &amp; technologies<span className="text-primary">.</span></h1>
              <p className="mt-4 max-w-2xl text-base leading-7 text-muted">Tools and technologies I&apos;ve worked with across frontend, backend, data, and delivery.</p>
            </div>
            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-primary/15 bg-white/80 px-3 py-2 text-xs font-semibold text-blue"><Sparkles size={14} /> Growing through practice</span>
          </div>
        </motion.div>
      </section>
      <section className="section-wrap pb-20 sm:pb-24">
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {skillGroups.map((group, index) => <SkillCard key={group.title} group={group} index={index} />)}
        </div>
      </section>
    </main>
  );
}
