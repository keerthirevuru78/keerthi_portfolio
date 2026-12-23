import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Braces, Database, Gauge, Layers3, Workflow } from "lucide-react";
import { Link } from "react-router-dom";

const capabilities = [
  [Braces, "Frontend Development", "Accessible, responsive interfaces with reusable React components."],
  [Workflow, "Backend Development", "RESTful services and application logic with Node.js and Express."],
  [Database, "Database Management", "Working with MongoDB and PostgreSQL to support application needs."],
  [Layers3, "API Integration", "Connecting frontend experiences to reliable backend APIs."],
  [Gauge, "Performance Optimization", "Improving the speed and feel of user-facing applications."],
];

export default function About() {
  const reduceMotion = useReducedMotion();
  return (
    <main className="page-shell">
      <section className="relative overflow-hidden pb-14 pt-32 sm:pb-20 sm:pt-40">
        <div className="soft-grid absolute inset-x-0 top-0 -z-10 h-96" />
        <div className="section-wrap grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <motion.div initial={reduceMotion ? false : { opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="eyebrow">A little about me</span>
            <h1 className="mt-4 max-w-2xl text-4xl font-extrabold leading-tight tracking-tight text-ink sm:text-5xl">Building useful things for the <span className="gradient-text">web.</span></h1>
            <p className="mt-5 max-w-2xl text-base leading-8 text-muted">
              I&apos;m Keerthi, a Full Stack Developer with 3+ years of experience creating responsive, scalable, and user-friendly applications. My work spans React.js interfaces, Node.js and Express.js APIs, and MongoDB-backed applications.
            </p>
            <p className="mt-4 max-w-2xl text-base leading-8 text-muted">
              Since starting at CENIT TECHNOLOGIES in June 2023, I&apos;ve worked across frontend and backend development, API integration, and application delivery. I&apos;m especially interested in building clear interfaces and dependable full-stack experiences. I value thoughtful problem-solving, collaboration, and maintainable code.
            </p>
            <Link to="/experience" className="mt-7 inline-flex items-center gap-2 rounded-full bg-dark-blue px-5 py-3 text-sm font-bold text-white transition hover:bg-blue">My experience <ArrowRight size={16} /></Link>
          </motion.div>
          <motion.div initial={reduceMotion ? false : { opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.65, delay: 0.12 }} className="relative mx-auto w-full max-w-md">
            <div className="absolute inset-8 rounded-full bg-primary/15 blur-3xl" />
            <div className="relative overflow-hidden rounded-[30px] border border-white bg-white p-3 shadow-soft">
              <div className="relative h-[360px] overflow-hidden rounded-[23px] bg-dark-blue sm:h-[390px]">
                <img
                  src="/images/keerthi-workspace.png"
                  alt="Developer working at a laptop in a modern workspace"
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 h-full w-full scale-[1.24] object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-blue/95 via-dark-blue/20 to-dark-blue/10" />
                <div className="absolute left-5 right-5 top-5 flex items-center justify-between rounded-full border border-white/25 bg-white/10 px-4 py-3 text-white backdrop-blur sm:left-6 sm:right-6 sm:top-6">
                  <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-white/85">My approach</span>
                  <Braces size={18} className="text-[#AFCBFF]" />
                </div>
                <div className="absolute bottom-5 left-5 right-5 text-white sm:bottom-7 sm:left-6 sm:right-6">
                  <p className="text-2xl font-extrabold tracking-tight">Thoughtful by design<span className="text-[#AFCBFF]">.</span></p>
                  <p className="mt-2 text-sm leading-6 text-white/80">Understand the need. Build with care. Improve through collaboration.</p>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-2 pt-4 text-center">
                {["Collaborative", "Practical", "Curious"].map((item) => <span key={item} className="rounded-xl bg-[#F7FAFF] px-2 py-2.5 text-[10px] font-bold text-blue">{item}</span>)}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="section-wrap pb-20 sm:pb-24">
        <div className="mb-8 max-w-2xl">
          <span className="eyebrow">How I contribute</span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">From interface to implementation<span className="text-primary">.</span></h2>
          <p className="mt-3 text-sm leading-7 text-muted">A well-rounded toolkit helps me collaborate across product layers and deliver cohesive experiences.</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {capabilities.map(([Icon, title, description], index) => (
            <motion.article key={title} initial={reduceMotion ? false : { opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.4, delay: index * 0.06 }} className="rounded-[22px] border border-blue/[0.08] bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-soft sm:p-6">
              <span className="grid h-11 w-11 place-items-center rounded-2xl bg-[#EFF6FF] text-blue"><Icon size={20} /></span>
              <h3 className="mt-5 font-extrabold text-ink">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted">{description}</p>
            </motion.article>
          ))}
        </div>
      </section>
    </main>
  );
}
