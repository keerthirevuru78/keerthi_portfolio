import { motion, useReducedMotion } from "framer-motion";
import { BookOpen, CalendarDays, GraduationCap, MapPin, School } from "lucide-react";

const education = [
  {
    title: "B.Tech",
    qualification: "Bachelor of Technology",
    course: "Electronics and Communication Engineering (ECE)",
    institution: "Priyadarshini Institute of Technology & Science",
    location: "Chinthalapudi, Mangalagiri Mandal, Guntur District, Andhra Pradesh",
    duration: "2019 – 2023",
    percentage: "67%",
    Icon: GraduationCap,
  },
  {
    title: "Intermediate",
    qualification: "Intermediate (MPC)",
    institution: "Dr. B.R. Ambedkar Gurukulam",
    location: "Buchireddypalem, Nellore District, Andhra Pradesh",
    duration: "2017 – 2019",
    percentage: "77%",
    Icon: School,
  },
  {
    title: "SSC",
    qualification: "10th Class",
    institution: "Dr. B.R. Ambedkar Gurukulam",
    location: "Buchireddypalem, Nellore District, Andhra Pradesh",
    percentage: "75%",
    Icon: BookOpen,
  },
];

export default function AcademicTimeline() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="relative ml-3 border-l border-[#2563EB]/25 pl-8 sm:ml-5 sm:pl-11">
      <div className="space-y-6">
        {education.map(({ title, qualification, course, institution, location, duration, percentage, Icon }, index) => (
          <motion.article
            key={title}
            initial={reduceMotion ? false : { opacity: 0, x: 18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.18 }}
            transition={{ duration: 0.45, delay: reduceMotion ? 0 : index * 0.08 }}
            className="group relative rounded-[26px] border border-[#2563EB]/10 bg-white p-5 shadow-[0_12px_42px_rgba(22, 59, 114,0.06)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_54px_rgba(22, 59, 114,0.11)] sm:p-7"
          >
            <span className="absolute -left-[48px] top-7 grid h-10 w-10 place-items-center rounded-full border-4 border-white bg-[#3B82F6] text-white shadow-[0_0_0_4px_rgba(59, 130, 246,0.14)] transition group-hover:bg-[#2563EB] sm:-left-[60px]">
              <Icon size={17} />
            </span>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <span className="inline-flex rounded-full bg-[#EFF6FF] px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.13em] text-[#2563EB]">
                  {title}
                </span>
                <h3 className="mt-3 text-xl font-extrabold tracking-tight text-[#163B72] sm:text-2xl">{qualification}</h3>
                {course && <p className="mt-1 text-sm font-semibold text-[#2563EB]">{course}</p>}
              </div>
              {duration && (
                <span className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full border border-[#2563EB]/10 bg-[#F7FAFF] px-3 py-2 text-xs font-bold text-[#2563EB]">
                  <CalendarDays size={14} /> {duration}
                </span>
              )}
            </div>
            <p className="mt-5 text-sm font-bold text-ink">{institution}</p>
            <p className="mt-2 flex items-start gap-2 text-sm leading-6 text-muted">
              <MapPin size={15} className="mt-1 shrink-0 text-[#3B82F6]" />
              <span>{location}</span>
            </p>
            {percentage && (
              <div className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#EFF6FF] px-3.5 py-2.5 text-sm font-extrabold text-[#2563EB]">
                <span className="text-xs font-semibold text-[#77717A]">Percentage</span> {percentage}
              </div>
            )}
          </motion.article>
        ))}
      </div>
    </div>
  );
}
