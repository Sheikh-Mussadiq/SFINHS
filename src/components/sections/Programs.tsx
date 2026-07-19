import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Clock, Award, X, ChevronRight } from "lucide-react";
import { PROGRAMS, PROGRAM_FILTERS, type Program } from "../../data/site";
import SectionHeading from "../ui/SectionHeading";
import Reveal from "../ui/Reveal";
import { StarPattern } from "../ui/Patterns";

export default function Programs() {
  const [filter, setFilter] = useState<(typeof PROGRAM_FILTERS)[number]>("All");
  const [selected, setSelected] = useState<Program | null>(null);
  const reduce = useReducedMotion();

  const filtered = filter === "All" ? PROGRAMS : PROGRAMS.filter((p) => p.category === filter);

  return (
    <section id="programs" className="section-py bg-surface relative overflow-hidden">
      <StarPattern className="absolute inset-0 h-full w-full text-primary" color="var(--primary)" opacity={0.025} />
      <div className="container-px relative z-10">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            index="02"
            label="Academic Programs"
            title={<>Six programs. One<br className="hidden md:block" />standard of excellence.</>}
          />
          <Reveal delay={0.1}>
            <div className="flex flex-wrap gap-2">
              {PROGRAM_FILTERS.map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`rounded-full px-5 py-2.5 text-sm font-medium transition-colors ${
                    filter === f ? "bg-primary text-background" : "border border-primary/15 text-muted hover:border-primary/40 hover:text-primary"
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </Reveal>
        </div>

        {/* Mobile: cards / Desktop: editorial row list */}
        <div className="mt-14 md:border-t md:border-rule">
          <AnimatePresence mode="popLayout">
            {filtered.map((p, i) => (
              <motion.button
                key={p.id}
                layout
                onClick={() => setSelected(p)}
                initial={reduce ? { opacity: 0 } : { opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="group block w-full text-left transition-colors hover:bg-background md:grid md:grid-cols-12 md:items-center md:gap-4 md:border-b md:border-rule md:py-8"
              >
                {/* Mobile card layout */}
                <div className="mb-4 rounded-2xl border border-rule bg-background p-5 shadow-soft md:hidden">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="font-heading text-sm text-accent">{String(i + 1).padStart(2, "0")}</span>
                      <h3 className="mt-1 font-heading text-xl font-medium text-text">{p.title}</h3>
                    </div>
                    <ChevronRight className="mt-1 h-5 w-5 shrink-0 text-muted" />
                  </div>
                  <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted">
                    <span className="font-medium text-primary">{p.category}</span>
                    <span className="flex items-center gap-1.5"><Clock className="h-4 w-4" /> {p.duration}</span>
                    <span className="flex items-center gap-1.5"><Award className="h-4 w-4" /> {p.credits}</span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{p.blurb}</p>
                </div>

                {/* Desktop row layout */}
                <div className="hidden md:col-span-1 md:block">
                  <span className="font-heading text-sm text-accent">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <div className="hidden md:col-span-4 md:block">
                  <h3 className="font-heading text-2xl font-medium text-text transition-colors group-hover:text-primary md:text-3xl">{p.title}</h3>
                </div>
                <div className="hidden md:col-span-2 md:block"><span className="text-sm font-medium text-muted">{p.category}</span></div>
                <div className="hidden md:col-span-2 md:block"><span className="flex items-center gap-1.5 text-sm text-muted"><Clock className="h-4 w-4" /> {p.duration}</span></div>
                <div className="hidden md:col-span-2 md:block"><span className="flex items-center gap-1.5 text-sm text-muted"><Award className="h-4 w-4" /> {p.credits}</span></div>
                <div className="hidden md:col-span-1 md:flex md:justify-end">
                  <ArrowUpRight className="h-5 w-5 text-muted transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Detail panel — bottom sheet on mobile, centered modal on desktop */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] flex items-end justify-center bg-primary-dark/70 p-0 md:items-center md:p-6"
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={reduce ? { opacity: 0 } : { y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={reduce ? { opacity: 0 } : { y: 40, opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-t-3xl bg-background p-6 shadow-card md:rounded-3xl md:p-10"
            >
              {/* Mobile grabber + close */}
              <div className="mb-4 flex items-center justify-between md:hidden">
                <div className="mx-auto h-1.5 w-12 rounded-full bg-rule" />
                <button aria-label="Close" onClick={() => setSelected(null)} className="absolute right-5 top-5 grid h-11 w-11 place-items-center rounded-full border border-rule text-muted active:bg-surface">
                  <X className="h-5 w-5" />
                </button>
              </div>
              <button aria-label="Close" onClick={() => setSelected(null)} className="absolute right-5 top-5 hidden h-11 w-11 place-items-center rounded-full border border-rule text-muted hover:bg-surface md:grid">
                <X className="h-5 w-5" />
              </button>

              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-full bg-primary/10 px-3 py-1.5 text-sm font-medium text-primary">{selected.category}</span>
                <span className="flex items-center gap-1.5 text-sm text-muted"><Clock className="h-4 w-4" /> {selected.duration}</span>
                <span className="flex items-center gap-1.5 text-sm text-muted"><Award className="h-4 w-4" /> {selected.credits}</span>
              </div>
              <h3 className="mt-5 font-heading text-3xl font-medium text-text md:text-4xl">{selected.title}</h3>
              <div className="mt-6 overflow-hidden rounded-2xl">
                <img src={selected.image} alt={selected.title} className="grade-warm h-56 w-full object-cover md:h-64" />
              </div>
              <p className="mt-6 text-base leading-relaxed text-muted">{selected.overview}</p>
              <div className="mt-8">
                <h4 className="font-heading text-base font-medium text-text">Career pathways</h4>
                <div className="mt-3 flex flex-wrap gap-2">
                  {selected.careers.map((c) => (
                    <span key={c} className="rounded-full border border-rule px-4 py-2 text-sm text-muted">{c}</span>
                  ))}
                </div>
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#admissions" onClick={() => setSelected(null)} className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-medium text-primary-dark transition-colors hover:bg-accent/90">
                  Apply for this program <ArrowRight className="h-4 w-4" />
                </a>
                <a href="#contact" onClick={() => setSelected(null)} className="inline-flex items-center gap-2 rounded-full border border-primary/20 px-6 py-3.5 text-sm font-medium text-primary transition-colors hover:bg-primary/5">
                  Talk to admissions
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
