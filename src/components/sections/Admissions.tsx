import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Check, ArrowRight, ArrowLeft } from "lucide-react";
import { ADMISSION_STEPS } from "../../data/site";
import SectionHeading from "../ui/SectionHeading";
import Reveal from "../ui/Reveal";
import { StarPattern } from "../ui/Patterns";

export default function Admissions() {
  const [step, setStep] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const reduce = useReducedMotion();
  const total = ADMISSION_STEPS.length;
  const current = ADMISSION_STEPS[step];

  const next = () => (step < total - 1 ? setStep(step + 1) : setSubmitted(true));
  const back = () => setStep(Math.max(0, step - 1));
  const reset = () => { setSubmitted(false); setStep(0); };

  return (
    <section id="admissions" className="section-py bg-surface relative overflow-hidden">
      <StarPattern className="absolute inset-0 h-full w-full text-primary" color="var(--primary)" opacity={0.025} />
      <div className="container-px relative z-10">
        <SectionHeading
          index="05"
          label="Admissions"
          title={<>Four steps from<br className="hidden md:block" />applicant to student.</>}
          intro="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
        />

        <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:gap-16">
          {/* Mobile: horizontal step progress / Desktop: vertical stepper */}
          <div className="lg:col-span-4">
            {/* Mobile horizontal */}
            <div className="lg:hidden">
              <div className="flex items-center gap-2">
                {ADMISSION_STEPS.map((s, i) => (
                  <div key={s.step} className="flex flex-1 items-center gap-2">
                    <div className={`grid h-9 w-9 shrink-0 place-items-center rounded-full border-2 transition-colors ${
                      i < step ? "border-accent bg-accent text-primary-dark" : i === step ? "border-primary bg-primary text-background" : "border-rule bg-background text-muted"
                    }`}>
                      {i < step ? <Check className="h-4 w-4" /> : <span className="text-sm font-medium">{s.step}</span>}
                    </div>
                    {i < total - 1 && <div className={`h-0.5 flex-1 rounded-full ${i < step ? "bg-accent" : "bg-rule"}`} />}
                  </div>
                ))}
              </div>
              <p className="mt-4 font-heading text-lg font-medium text-text">{current.title}</p>
            </div>

            {/* Desktop vertical */}
            <ol className="relative hidden border-l border-rule lg:block">
              {ADMISSION_STEPS.map((s, i) => {
                const done = i < step;
                const active = i === step;
                return (
                  <li key={s.step} className="mb-8 ml-6 last:mb-0">
                    <span className={`absolute -left-[13px] grid h-6 w-6 place-items-center rounded-full border-2 transition-colors ${
                      done ? "border-accent bg-accent text-primary-dark" : active ? "border-primary bg-primary text-background" : "border-rule bg-background text-muted"
                    }`}>
                      {done ? <Check className="h-3 w-3" /> : <span className="text-[10px]">{s.step}</span>}
                    </span>
                    <p className={`text-sm font-medium transition-colors ${active ? "text-text" : done ? "text-muted" : "text-muted/70"}`}>{s.title}</p>
                  </li>
                );
              })}
            </ol>
          </div>

          <div className="lg:col-span-8">
            <Reveal>
              <div className="rounded-3xl border border-rule bg-background p-6 shadow-soft md:p-10">
                <div className="mb-8">
                  <div className="flex items-center justify-between text-sm text-muted">
                    <span>Step {step + 1} of {total}</span>
                    <span>{Math.round(((step + 1) / total) * 100)}%</span>
                  </div>
                  <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-surface">
                    <motion.div className="h-full bg-accent" initial={false} animate={{ width: `${((step + 1) / total) * 100}%` }} transition={{ duration: 0.4 }} />
                  </div>
                </div>

                <AnimatePresence mode="wait">
                  {submitted ? (
                    <motion.div
                      key="done"
                      initial={reduce ? { opacity: 0 } : { opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="py-10 text-center"
                    >
                      <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-accent/15 text-accent">
                        <Check className="h-8 w-8" />
                      </div>
                      <h3 className="mt-6 font-heading text-2xl font-medium text-text">Application submitted</h3>
                      <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Our admissions team will be in touch within five working days.
                      </p>
                      <button onClick={reset} className="mt-6 inline-flex items-center gap-2 rounded-full border border-primary/20 px-5 py-3 text-sm font-medium text-primary transition-colors hover:bg-primary/5">
                        Start a new application
                      </button>
                    </motion.div>
                  ) : (
                    <motion.div
                      key={step}
                      initial={reduce ? { opacity: 0 } : { opacity: 0, x: 30 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={reduce ? { opacity: 0 } : { opacity: 0, x: -30 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <h3 className="hidden font-heading text-2xl font-medium text-text lg:block">{current.title}</h3>
                      <p className="mt-2 text-sm text-muted lg:mt-2">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
                      <div className="mt-6 grid gap-4 sm:grid-cols-2">
                        {current.fields.map((field) => (
                          <label key={field} className="block">
                            <span className="text-sm font-medium text-muted">{field}</span>
                            <input type="text" placeholder="—" className="mt-1.5 w-full rounded-xl border border-rule bg-background px-4 py-3.5 text-base text-text placeholder-muted/50 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary" />
                          </label>
                        ))}
                      </div>
                      <div className="mt-8 flex items-center justify-between">
                        <button onClick={back} disabled={step === 0} className="inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-medium text-muted transition-colors hover:text-text disabled:opacity-40 disabled:hover:text-muted">
                          <ArrowLeft className="h-4 w-4" /> Back
                        </button>
                        <button onClick={next} className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-medium text-primary-dark transition-colors hover:bg-accent/90">
                          {step === total - 1 ? "Submit application" : "Continue"}
                          <ArrowRight className="h-4 w-4" />
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
