import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { TESTIMONIALS } from "../../data/site";
import SectionHeading from "../ui/SectionHeading";
import { Star8 } from "../ui/Patterns";

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const reduce = useReducedMotion();

  const go = useCallback((dir: number) => {
    setDirection(dir);
    setIndex((prev) => (prev + dir + TESTIMONIALS.length) % TESTIMONIALS.length);
  }, []);

  useEffect(() => {
    if (reduce) return;
    const id = setInterval(() => go(1), 7000);
    return () => clearInterval(id);
  }, [go, reduce]);

  const active = TESTIMONIALS[index];

  return (
    <section className="section-py bg-surface relative overflow-hidden">
      <Star8 className="absolute right-12 top-20 h-20 w-20 text-accent/15" color="var(--accent)" />
      <div className="container-px relative z-10">
        <SectionHeading index="07" label="Voices" title={<>In their<br />own words.</>} />

        <div className="mt-14 max-w-4xl">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.blockquote
              key={index}
              custom={direction}
              initial={reduce ? { opacity: 0 } : { opacity: 0, x: direction * 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, x: direction * -40 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="relative"
            >
              <p className="font-heading text-2xl font-medium leading-snug text-text md:text-4xl md:leading-[1.25]">
                <span className="text-accent">"</span>{active.quote}<span className="text-accent">"</span>
              </p>
              <footer className="mt-8 flex items-center gap-4">
                <img src={active.avatar} alt={active.name} className="grade-warm h-14 w-14 rounded-full object-cover" />
                <div>
                  <p className="font-heading text-base font-medium text-text">{active.name}</p>
                  <p className="text-sm text-muted">{active.program}</p>
                </div>
              </footer>
            </motion.blockquote>
          </AnimatePresence>

          <div className="mt-10 flex items-center gap-4">
            <button aria-label="Previous" onClick={() => go(-1)} className="grid h-11 w-11 place-items-center rounded-full border border-rule text-primary transition-colors hover:bg-primary hover:text-background">
              <ChevronLeft className="h-5 w-5" />
            </button>
            <div className="flex gap-2">
              {TESTIMONIALS.map((_, i) => (
                <button key={i} aria-label={`Go to slide ${i + 1}`} onClick={() => { setDirection(i > index ? 1 : -1); setIndex(i); }}
                  className={`h-2 rounded-full transition-all duration-300 ${i === index ? "w-8 bg-accent" : "w-2 bg-primary/20 hover:bg-primary/40"}`} />
              ))}
            </div>
            <button aria-label="Next" onClick={() => go(1)} className="grid h-11 w-11 place-items-center rounded-full border border-rule text-primary transition-colors hover:bg-primary hover:text-background">
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
