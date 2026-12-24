import { motion, useReducedMotion } from "framer-motion";

const iconColors = {
  JavaScript: "#E5C72E",
  TypeScript: "#3178C6",
  Python: "#3776AB",
  "React.js": "#149ECA",
  "Next.js": "#111827",
  HTML5: "#E34F26",
  CSS3: "#1572B6",
  "Tailwind CSS": "#06B6D4",
  "Material UI": "#007FFF",
  Bootstrap: "#7952B3",
  "Node.js": "#5FA04E",
  "Express.js": "#303030",
  NestJS: "#E0234E",
  GraphQL: "#E10098",
  MongoDB: "#47A248",
  PostgreSQL: "#4169E1",
  Jest: "#C21325",
  Postman: "#FF6C37",
  AWS: "#FF9900",
  Docker: "#2496ED",
  Git: "#F05032",
  GitHub: "#24292E",
  GitLab: "#FC6D26",
  "GitHub Actions": "#2088FF",
  Jira: "#0052CC",
};

export default function SkillCard({ group, index = 0 }) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.section
      initial={reduceMotion ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay: (index % 4) * 0.06 }}
      className="rounded-[18px] border border-slate-200 bg-white p-6 shadow-[0_8px_24px_rgba(22,59,114,0.035)] transition duration-300 hover:border-primary hover:shadow-soft sm:p-8"
    >
      <div className="mb-6">
        <h2 className="text-xl font-extrabold tracking-tight text-ink">{group.title}</h2>
      </div>
      <div className="flex flex-wrap gap-3">
        {group.skills.map(([name, Icon]) => (
          <div key={name} className="flex min-h-[120px] w-[104px] flex-col items-center justify-center gap-3 rounded-xl bg-[#F7F9FC] px-2 py-4 text-center transition hover:bg-[#EFF6FF]">
            <Icon size={39} className="shrink-0" style={{ color: iconColors[name] || "#2563EB" }} aria-hidden="true" />
            <span className="text-xs font-semibold leading-4 text-ink/80">{name}</span>
          </div>
        ))}
      </div>
    </motion.section>
  );
}
