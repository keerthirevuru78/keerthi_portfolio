import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, BriefcaseBusiness, GraduationCap, Sparkles } from "lucide-react";
import Contact from "./Contact";
import AcademicTimeline from "../components/AcademicTimeline";
import ExperienceTimeline from "../components/ExperienceTimeline";
import Hero from "../components/Hero";
import ProjectCard from "../components/ProjectCard";
import SkillCard from "../components/SkillCard";
import { projects } from "../data/projects";
import { skillGroups } from "../data/skills";

export default function Home() {
  const reduceMotion = useReducedMotion();
  const reveal = (delay = 0) => ({
    initial: reduceMotion ? false : { opacity: 0, y: 18 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.2 },
    transition: { duration: reduceMotion ? 0 : 0.45, delay: reduceMotion ? 0 : delay },
  });

  return (
    <main className="page-shell">
      <Hero />

      <section id="about" className="section-wrap scroll-mt-24 pb-16 sm:pb-20">
        <motion.div {...reveal()} className="grid gap-8 rounded-[28px] border border-blue/[0.08] bg-white p-6 shadow-sm sm:p-9 lg:grid-cols-[1.2fr_0.8fr] lg:gap-12">
          <div>
            <span className="eyebrow">About me</span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
              Building useful things for the <span className="gradient-text">web.</span>
            </h2>
            <p className="mt-5 text-sm leading-7 text-muted sm:text-base">
              I&apos;m Keerthi, a Full Stack Developer with 3+ years of experience creating responsive, scalable, and user-friendly applications. My work spans React.js interfaces, Node.js and Express.js APIs, and MongoDB-backed applications.
            </p>
            <p className="mt-4 text-sm leading-7 text-muted sm:text-base">
              Since starting at CENIT TECHNOLOGIES in June 2023, I&apos;ve worked across frontend and backend development, API integration, and application delivery. I&apos;m especially interested in building clear interfaces and dependable full-stack experiences, and I value thoughtful problem-solving, collaboration, and maintainable code.
            </p>
          </div>
          <div className="grid content-center gap-3 sm:grid-cols-2">
            {[
              ["Frontend", "Accessible, responsive interfaces with reusable React components."],
              ["Backend", "RESTful services and application logic with Node.js and Express."],
              ["Data", "MongoDB and PostgreSQL integrations for application needs."],
              ["Delivery", "Performance, testing, and reliable end-to-end experiences."],
            ].map(([title, description]) => (
              <article key={title} className="rounded-2xl bg-[#F7F9FC] p-4">
                <h3 className="text-sm font-extrabold text-ink">{title}</h3>
                <p className="mt-2 text-xs leading-5 text-muted">{description}</p>
              </article>
            ))}
          </div>
        </motion.div>
      </section>

      <section id="skills" className="section-wrap scroll-mt-24 pb-16 sm:pb-20">
        <motion.div {...reveal()} className="mb-8 max-w-3xl">
          <span className="eyebrow"><Sparkles size={14} /> Technical toolkit</span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
            Skills &amp; technologies<span className="text-primary">.</span>
          </h2>
          <p className="mt-3 text-sm leading-7 text-muted">
            The languages, frameworks, databases, and tools I use to build and deliver web applications.
          </p>
        </motion.div>
        <div className="grid gap-5 md:grid-cols-2">
          {skillGroups.map((group, index) => (
            <SkillCard key={group.title} group={group} index={index} />
          ))}
        </div>
      </section>

      <section id="experience" className="section-wrap scroll-mt-24 pb-16 sm:pb-20" aria-labelledby="experience-title">
        <motion.div {...reveal()} className="mb-7">
          <span className="eyebrow"><BriefcaseBusiness size={14} /> Career journey</span>
          <h2 id="experience-title" className="mt-3 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
            Professional experience<span className="text-primary">.</span>
          </h2>
        </motion.div>
        <ExperienceTimeline />
      </section>

      <section id="education" className="section-wrap scroll-mt-24 pb-16 sm:pb-20" aria-labelledby="education-title">
        <motion.div {...reveal()} className="mb-7">
          <span className="eyebrow"><GraduationCap size={15} /> Learning &amp; growth</span>
          <h2 id="education-title" className="mt-3 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
            Academic journey<span className="text-primary">.</span>
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-muted">
            Education and qualifications that built the foundation for my career.
          </p>
        </motion.div>
        <AcademicTimeline />
      </section>

      <section id="projects" className="section-wrap scroll-mt-24 pb-16 sm:pb-20">
        <motion.div {...reveal()} className="mb-8">
          <span className="eyebrow">Selected work</span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
            Projects I&apos;ve worked on<span className="text-primary">.</span>
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-muted">
            Platforms and product experiences I&apos;ve contributed to throughout my career.
          </p>
        </motion.div>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <ProjectCard key={project.name} project={project} index={index} />
          ))}
        </div>
      </section>

     

      <Contact />
    </main>
  );
}
