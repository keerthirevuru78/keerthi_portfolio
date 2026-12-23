import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Download, Menu, X } from "lucide-react";

const links = [
  ["Home", "home"],
  ["About", "about"],
  ["Skills", "skills"],
  ["Experience", "experience"],
  ["Education", "education"],
  ["Projects", "projects"],
  ["Contact", "contact"],
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const updateScroll = () => setScrolled(window.scrollY > 12);
    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    return () => window.removeEventListener("scroll", updateScroll);
  }, []);

  useEffect(() => {
    const sections = links
      .map(([, id]) => document.getElementById(id))
      .filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((first, second) => first.boundingClientRect.top - second.boundingClientRect.top)[0];
        if (visible) setActiveSection(visible.target.id);
      },
      { rootMargin: "-18% 0px -68% 0px", threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const linkClass = (id) =>
    `rounded-full px-3 py-2 text-[13px] font-semibold transition-colors ${
      activeSection === id ? "bg-[#EFF6FF] text-blue" : "text-ink/70 hover:bg-[#F7FAFF] hover:text-blue"
    }`;

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <motion.header
      initial={reduceMotion ? false : { y: -72, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: reduceMotion ? 0 : 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={`sticky inset-x-0 top-0 z-50 border-b transition-all duration-300 ${
        scrolled
          ? "border-blue/[0.08] bg-white/95 shadow-[0_8px_30px_rgba(22,59,114,0.07)] backdrop-blur-xl"
          : "border-transparent bg-white/85 backdrop-blur-md"
      }`}
    >
      <div className="section-wrap flex h-[68px] items-center justify-between">
        <a href="#home" onClick={closeMenu} className="focus-ring flex items-center gap-2 rounded-xl" aria-label="Keerthi.dev home">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-primary to-blue text-sm font-extrabold text-white shadow-md shadow-blue/20">K</span>
          <span className="text-[17px] font-extrabold tracking-tight text-ink">Keerthi<span className="text-blue">.dev</span></span>
        </a>

        <nav className="hidden items-center gap-0.5 xl:flex" aria-label="Main navigation">
          {links.map(([label, id]) => (
            <motion.a
              key={id}
              href={`#${id}`}
              aria-current={activeSection === id ? "location" : undefined}
              onClick={() => setActiveSection(id)}
              whileHover={reduceMotion ? undefined : { y: -1 }}
              className={linkClass(id)}
            >
              {label}
            </motion.a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="/keerthi-resume.pdf"
            download="Keerthi_Mernstack_Resume.pdf"
            className="focus-ring hidden items-center gap-2 rounded-full bg-dark-blue px-4 py-2.5 text-xs font-bold text-white transition hover:bg-blue hover:shadow-lg hover:shadow-blue/20 sm:inline-flex"
          >
            <Download size={15} /> Resume
          </a>
          <motion.button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            onClick={() => setMenuOpen((open) => !open)}
            whileTap={reduceMotion ? undefined : { scale: 0.92 }}
            className="focus-ring grid h-10 w-10 place-items-center rounded-full border border-blue/10 bg-white text-blue xl:hidden"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={menuOpen ? "close" : "open"}
                initial={reduceMotion ? false : { opacity: 0, rotate: -35, scale: 0.8 }}
                animate={{ opacity: 1, rotate: 0, scale: 1 }}
                exit={reduceMotion ? undefined : { opacity: 0, rotate: 35, scale: 0.8 }}
                transition={{ duration: reduceMotion ? 0 : 0.16 }}
                className="grid place-items-center"
              >
                {menuOpen ? <X size={19} /> : <Menu size={19} />}
              </motion.span>
            </AnimatePresence>
          </motion.button>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {menuOpen && (
          <motion.nav
            id="mobile-nav"
            initial={reduceMotion ? false : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={reduceMotion ? undefined : { opacity: 0, height: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.22 }}
            className="overflow-hidden border-t border-blue/[0.07] bg-white xl:hidden"
            aria-label="Mobile navigation"
          >
            <div className="section-wrap flex flex-col gap-1 py-3">
              {links.map(([label, id], index) => (
                <motion.a
                  key={id}
                  href={`#${id}`}
                  aria-current={activeSection === id ? "location" : undefined}
                  onClick={() => {
                    setActiveSection(id);
                    closeMenu();
                  }}
                  initial={reduceMotion ? false : { opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: reduceMotion ? 0 : 0.18, delay: reduceMotion ? 0 : index * 0.025 }}
                  className={linkClass(id)}
                >
                  {label}
                </motion.a>
              ))}
              <a href="/keerthi-resume.pdf" download="Keerthi_Mernstack_Resume.pdf" className="mt-2 inline-flex items-center gap-2 rounded-xl bg-dark-blue px-4 py-3 text-sm font-bold text-white">
                <Download size={16} /> Download Resume
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
