import { motion, useReducedMotion } from "framer-motion";
import { Linkedin, Mail, Phone } from "lucide-react";

export default function Contact() {
  const reduceMotion = useReducedMotion();

  return (
    <>
      <section className="relative overflow-hidden pb-8 pt-8 sm:pb-10 sm:pt-12">
        <motion.div initial={reduceMotion ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }} className="section-wrap">
          <span className="eyebrow">Let&apos;s connect</span>
          <h2 className="mt-4 text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">Let&apos;s Work Together<span className="text-primary">.</span></h2>
          <p className="mt-4 max-w-2xl text-base leading-7 text-muted">Have an exciting project or opportunity? I&apos;d love to hear from you. Let&apos;s connect and build something amazing.</p>
        </motion.div>
      </section>
      <section id="contact" className="section-wrap scroll-mt-24 pb-20 sm:pb-24">
        <motion.aside initial={reduceMotion ? false : { opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} className="relative mx-auto w-full max-w-3xl overflow-hidden rounded-[26px] bg-gradient-to-br from-dark-blue via-blue to-[#4F7FC4] p-6 text-white sm:p-8">
          <div className="absolute -right-20 -top-20 h-60 w-60 rounded-full border border-white/10" />
          <div className="absolute -right-8 -top-8 h-36 w-36 rounded-full border border-white/10" />
          <div className="relative">
            <span className="text-xs font-bold uppercase tracking-[0.15em] text-white/60">Contact details</span>
            <h2 className="mt-3 text-2xl font-extrabold">I&apos;m just a message away.</h2>
            <p className="mt-3 text-sm leading-7 text-white/65">For opportunities, questions, or a conversation about a project, reach out directly.</p>
            <div className="mt-8 space-y-4">
              <a href="mailto:keerthirevuru78@gmail.com" className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.07] p-4 transition hover:bg-white/[0.12]">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-white/10"><Mail size={18} /></span>
                <span><span className="block text-[10px] font-bold uppercase tracking-wider text-white/50">Email</span><span className="mt-1 block break-all text-sm font-semibold">keerthirevuru78@gmail.com</span></span>
              </a>
              <a href="tel:8317305392" className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.07] p-4 transition hover:bg-white/[0.12]">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-white/10"><Phone size={18} /></span>
                <span><span className="block text-[10px] font-bold uppercase tracking-wider text-white/50">Phone</span><span className="mt-1 block text-sm font-semibold">8317305392</span></span>
              </a>
              <a href="https://www.linkedin.com/in/keerthireddyrevuru/" target="_blank" rel="noreferrer" className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.07] p-4 transition hover:bg-white/[0.12]">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-white/10"><Linkedin size={18} /></span>
                <span><span className="block text-[10px] font-bold uppercase tracking-wider text-white/50">LinkedIn</span><span className="mt-1 block text-sm font-semibold">Keerthi Reddy Revuru</span></span>
              </a>
            </div>
          </div>
        </motion.aside>
      </section>
    </>
  );
}
