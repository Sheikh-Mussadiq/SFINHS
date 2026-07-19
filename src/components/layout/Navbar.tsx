import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, X, ArrowRight } from "lucide-react";
import { NAV_LINKS } from "../../data/site";
import Logo from "../ui/Logo";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("#home");
  const reduce = useReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const offset = 120;
      const els = Array.from(document.querySelectorAll<HTMLElement>("section[id], footer[id]"));
      let current = "#home";
      for (const el of els) {
        const rect = el.getBoundingClientRect();
        if (rect.top <= offset && rect.bottom >= offset) current = `#${el.id}`;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const activeIndex = NAV_LINKS.findIndex((l) => l.href === active);

  return (
    <motion.header
      initial={reduce ? { opacity: 0 } : { y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${scrolled ? "bg-background/95 shadow-soft py-2.5" : "bg-transparent py-4"}`}
    >
      <nav className="container-px flex items-center justify-between">
        <a href="#home" aria-label="SFINHS home"><Logo light={!scrolled} /></a>

        <ul className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link, i) => {
            const isActive = i === activeIndex;
            return (
              <li key={link.label}>
                <a href={link.href} className={`relative rounded-full px-4 py-2.5 text-sm font-medium transition-colors duration-300 ${
                  isActive ? (scrolled ? "text-primary" : "text-background") : (scrolled ? "text-muted hover:text-primary" : "text-background/75 hover:text-background")
                }`}>
                  {link.label}
                  {isActive && <motion.span layoutId="nav-active" className="absolute inset-x-3 -bottom-0.5 h-px bg-accent" transition={{ type: "spring", stiffness: 300, damping: 30 }} />}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="hidden md:block">
          <motion.a href="#admissions" whileHover={reduce ? undefined : { y: -2 }} whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-primary-dark transition-colors hover:bg-accent/90">
            Apply Now <ArrowRight className="h-4 w-4" />
          </motion.a>
        </div>

        <button aria-label="Toggle menu" onClick={() => setOpen((o) => !o)} className={`grid h-11 w-11 place-items-center rounded-xl md:hidden ${scrolled ? "text-primary" : "text-background"}`}>
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }} className="overflow-hidden md:hidden">
            <div className="container-px mt-3 rounded-2xl border border-rule bg-background p-4 shadow-card">
              <ul className="flex flex-col">
                {NAV_LINKS.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      onClick={(e) => {
                        // Let the anchor navigation start first, then close
                        // the menu. Closing synchronously collapses the menu
                        // in the same frame as the scroll, which makes the
                        // browser land at the wrong offset on mobile.
                        e.preventDefault();
                        const target = document.querySelector(link.href);
                        if (target) {
                          target.scrollIntoView({ behavior: "smooth", block: "start" });
                        }
                        // Defer close so layout settles after scroll begins
                        setTimeout(() => setOpen(false), 150);
                      }}
                      className="block rounded-xl px-4 py-3.5 text-base font-medium text-text hover:bg-surface hover:text-primary"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
              <a
                href="#admissions"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector("#admissions")?.scrollIntoView({ behavior: "smooth", block: "start" });
                  setTimeout(() => setOpen(false), 150);
                }}
                className="mt-3 flex items-center justify-center gap-2 rounded-full bg-accent px-5 py-3.5 text-base font-medium text-primary-dark"
              >
                Apply Now <ArrowRight className="h-5 w-5" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
