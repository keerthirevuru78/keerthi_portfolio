import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowRight, Braces, Code2, Download, Mail, Sparkles } from "lucide-react";

const ease = [0.22, 1, 0.36, 1];

export default function Hero() {
  const reduceMotion = useReducedMotion();
  const enter = (delay) => ({
    initial: reduceMotion ? false : { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.65, delay: reduceMotion ? 0 : delay, ease },
  });

  return (
    <section id="home" className="relative isolate scroll-mt-24 overflow-hidden pb-16 pt-12 sm:pb-20 sm:pt-16">
      <div className="soft-grid absolute inset-x-0 top-0 -z-10 h-[680px]" />
      <div className="pointer-events-none absolute -right-36 top-28 -z-10 h-[410px] w-[410px] rounded-full bg-[#DCEBFF]/70 blur-[90px]" />
      <div className="pointer-events-none absolute -left-40 top-[390px] -z-10 h-[300px] w-[300px] rounded-full bg-[#EFF6FF] blur-[80px]" />

      <div className="section-wrap grid items-center gap-14 lg:grid-cols-[1.06fr_0.94fr] lg:gap-10">
        <div className="max-w-[620px]">
          <motion.p {...enter(0.14)} className="mb-2 text-lg font-semibold text-ink/65">Hi, I&apos;m</motion.p>
          <motion.h1 {...enter(0.2)} className="text-[clamp(3.6rem,9vw,6.7rem)] font-extrabold leading-[0.98] tracking-[-0.075em] text-ink">
            Keerthi<span className="text-primary">.</span>
          </motion.h1>
          <motion.h2 {...enter(0.27)} className="mt-5 text-2xl font-bold tracking-tight text-blue sm:text-3xl">
            MERN Stack Developer
          </motion.h2>
          <motion.p {...enter(0.34)} className="mt-5 max-w-[550px] text-[15px] leading-8 text-muted sm:text-base">
            I&apos;m a Full Stack Developer with 3+ years of experience building responsive, scalable, and user-friendly web applications using React.js, Next.js, Node.js, Express.js, and MongoDB.
          </motion.p>

          <motion.div {...enter(0.42)} className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="group inline-flex min-h-12 items-center gap-2 rounded-full bg-dark-blue px-5 text-sm font-bold text-white shadow-lg shadow-blue/15 transition hover:-translate-y-0.5 hover:bg-blue hover:shadow-xl">
              View My Projects <ArrowRight size={16} className="transition group-hover:translate-x-1" />
            </a>
            <a href="/keerthi-resume.pdf" download="Keerthi_Mernstack_Resume.pdf" className="inline-flex min-h-12 items-center gap-2 rounded-full border border-blue/15 bg-white px-5 text-sm font-bold text-blue transition hover:-translate-y-0.5 hover:border-blue/35 hover:bg-[#EFF6FF]">
              <Download size={16} /> Download Resume
            </a>
            <a href="#contact" className="inline-flex min-h-12 items-center gap-2 rounded-full px-4 text-sm font-bold text-blue transition hover:bg-white/70">
              <Mail size={16} /> Contact Me
            </a>
          </motion.div>

          <motion.div {...enter(0.52)} className="mt-11 flex items-center gap-4 text-xs font-semibold text-muted">
            <span className="h-px w-9 bg-primary/50" /> Scroll to explore
            <ArrowDown size={14} className="animate-bounce text-primary" />
          </motion.div>
        </div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, scale: 0.94, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: reduceMotion ? 0 : 0.22, ease }}
          className="relative mx-auto w-full max-w-[510px]"
        >
          <div className="absolute -left-5 top-16 h-28 w-28 rounded-full bg-primary/20 blur-2xl" />
          <div className="absolute -right-2 bottom-12 h-40 w-40 rounded-full bg-blue/15 blur-3xl" />
          <motion.div
            animate={reduceMotion ? undefined : { y: [0, -9, 0] }}
            transition={{ repeat: Infinity, duration: 5.5, ease: "easeInOut" }}
            className="relative rounded-[38px] border border-white/80 bg-white/75 p-3 shadow-[0_28px_90px_rgba(22, 59, 114,0.16)] backdrop-blur-xl sm:p-4"
          >
            <div className="relative h-[360px] overflow-hidden rounded-[28px] bg-dark-blue sm:h-[440px]">
              <img
                src="/images/keerthi-workspace.png"
                alt="Developer working at a laptop in a modern workspace"
                className="absolute inset-0 h-full w-full scale-[1.24] object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark-blue/90 via-dark-blue/10 to-transparent" />
              <div className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/85 px-3 py-2 text-[10px] font-bold uppercase tracking-[0.13em] text-blue shadow-lg shadow-dark-blue/10 backdrop-blur sm:left-7 sm:top-7">
                <Sparkles size={14} className="text-primary" /> Developer workspace
              </div>
              <div className="absolute bottom-6 left-5 right-5 text-white sm:bottom-8 sm:left-8 sm:right-8">
                <span className="inline-flex rounded-full border border-white/25 bg-white/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.15em] text-white/85 backdrop-blur">
                  MERN Stack Developer
                </span>
                <p className="mt-3 text-2xl font-extrabold tracking-tight sm:text-3xl">
                  Thoughtful digital experiences<span className="text-[#AFCBFF]">.</span>
                </p>
                <p className="mt-2 text-sm font-medium text-white/75">3+ years building for the web</p>
              </div>
            </div>
          </motion.div>

          <motion.div animate={reduceMotion ? undefined : { y: [0, 7, 0], rotate: [0, 2, 0] }} transition={{ repeat: Infinity, duration: 4.6, ease: "easeInOut" }} className="absolute -left-6 top-[34%] hidden rounded-2xl border border-white bg-white p-3 text-blue shadow-soft sm:block">
            <Braces size={23} />
          </motion.div>
          <motion.div animate={reduceMotion ? undefined : { y: [0, -7, 0], rotate: [0, -2, 0] }} transition={{ repeat: Infinity, duration: 5.1, ease: "easeInOut" }} className="absolute -right-4 bottom-[27%] hidden rounded-2xl border border-white bg-white p-3 text-primary shadow-soft sm:block">
            <Code2 size={22} />
          </motion.div>
        </motion.div>
      </div>

      <div className="section-wrap mt-16 grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
        {[
          ["3+", "Years Experience"],
          ["3", "Featured Projects"],
          ["Full Stack", "Development"],
        ].map(([value, label], index) => (
          <motion.div
            key={label}
            initial={reduceMotion ? false : { opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.45, delay: index * 0.08 }}
            className="flex items-center gap-4 rounded-2xl border border-blue/[0.07] bg-white/75 px-5 py-4 shadow-sm shadow-blue/[0.03]"
          >
            <span className="text-2xl font-extrabold tracking-tight text-blue">{value}</span>
            <span className="text-sm font-semibold text-muted">{label}</span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
