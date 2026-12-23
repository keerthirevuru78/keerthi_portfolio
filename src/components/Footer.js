import { ArrowUpRight, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#102A4C] text-white">
      <div className="section-wrap grid gap-8 py-10 md:grid-cols-[1.4fr_1fr] md:py-12">
        <div>
          <a href="#home" className="inline-flex items-center gap-2 text-lg font-extrabold tracking-tight">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-primary to-blue text-sm">K</span>
            Keerthi<span className="text-[#9EC2FF]">.dev</span>
          </a>
          <p className="mt-4 max-w-sm text-sm leading-7 text-white/65">
            Full Stack Developer building responsive, scalable, and user-friendly web applications.
          </p>
        </div>
        <div>
          <h2 className="text-sm font-extrabold">Get in touch</h2>
          <a href="mailto:keerthirevuru78@gmail.com" className="mt-3 inline-flex items-center gap-2 text-sm text-white/70 transition hover:text-[#9EC2FF]">
            <Mail size={16} /> keerthirevuru78@gmail.com <ArrowUpRight size={14} />
          </a>
          <p className="mt-3 text-sm text-white/50">8317305392</p>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="section-wrap flex flex-col gap-2 py-5 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} Keerthi.dev. All rights reserved.</span>
          <span>Designed with care · Built with React</span>
        </div>
      </div>
    </footer>
  );
}
