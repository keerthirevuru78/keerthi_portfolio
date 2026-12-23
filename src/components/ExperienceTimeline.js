import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, BriefcaseBusiness, Code2, Database, Gauge, GitBranch, ShieldCheck, Wrench } from "lucide-react";

const highlights = [
  [Code2, "Developed reusable React.js components."],
  [BriefcaseBusiness, "Built responsive dashboards."],
  [Code2, "Developed RESTful APIs using Node.js and Express.js."],
  [Database, "Integrated MongoDB and PostgreSQL."],
  [ShieldCheck, "Implemented JWT and OTP authentication."],
  [Gauge, "Improved application performance."],
  [GitBranch, "Integrated frontend and backend APIs."],
  [Wrench, "Worked with Git, Docker, and AWS."],
  [ShieldCheck, "Participated in debugging, testing, and Agile development."],
];

const technologies = [
  "React.js",
  "Node.js",
  "Express.js",
  "MongoDB",
  "PostgreSQL",
  "REST APIs",
  "JWT",
  "OTP Authentication",
  "Git",
  "Docker",
  "AWS",
];

export default function ExperienceTimeline() {
  const reduceMotion = useReducedMotion();
  return (
    <div className="relative ml-3 border-l border-primary/25 pl-7 sm:ml-5 sm:pl-10">
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, x: 20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.55 }}
        className="relative rounded-[28px] border border-blue/[0.08] bg-white p-6 shadow-soft sm:p-9"
      >
        <span className="absolute -left-[38px] top-8 grid h-5 w-5 place-items-center rounded-full border-4 border-[#F7FAFF] bg-primary shadow-[0_0_0_4px_rgba(59, 130, 246,0.15)] sm:-left-[51px]">
          <span className="h-1.5 w-1.5 rounded-full bg-white" />
        </span>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-[#EFF6FF] px-3 py-1.5 text-xs font-bold text-blue">
              <span className="h-1.5 w-1.5 rounded-full bg-primary" /> June 2023 – Present
            </span>
            <h2 className="mt-4 text-2xl font-extrabold tracking-tight text-ink">MERN Stack Developer</h2>
            <p className="mt-1 text-base font-semibold text-blue">CENIT TECHNOLOGIES</p>
          </div>
          <BriefcaseBusiness className="hidden text-primary/70 sm:block" size={23} />
        </div>
        <p className="mt-5 max-w-3xl text-sm leading-7 text-muted">
          Building responsive application experiences and full-stack features, from reusable interfaces to API and database integrations.
        </p>
        <div className="mt-7 grid gap-3 sm:grid-cols-2">
          {highlights.map(([Icon, text]) => (
            <div key={text} className="flex items-start gap-3 rounded-2xl bg-[#F8FAFF] p-4">
              <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-[#EFF6FF] text-blue"><Icon size={15} /></span>
              <p className="text-sm leading-6 text-ink/75">{text}</p>
            </div>
          ))}
        </div>
        <div className="mt-7">
          <h3 className="text-xs font-extrabold uppercase tracking-[0.13em] text-ink/70">Technologies</h3>
          <div className="mt-3 flex flex-wrap gap-2">
            {technologies.map((technology) => (
              <span key={technology} className="rounded-full border border-blue/10 bg-white px-3 py-1.5 text-xs font-semibold text-blue">
                {technology}
              </span>
            ))}
          </div>
        </div>
        <a href="#projects" className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-blue transition hover:text-primary">
          Explore related work <ArrowUpRight size={16} />
        </a>
      </motion.div>
    </div>
  );
}
