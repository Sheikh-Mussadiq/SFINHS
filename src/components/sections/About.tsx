import { motion, useReducedMotion } from "framer-motion";
import { ABOUT_PILLARS } from "../../data/site";
import Reveal, { RevealStagger, RevealItem } from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";
import { StarPattern, CornerOrnament } from "../ui/Patterns";

export default function About() {
  const reduce = useReducedMotion();

  return (
    <section id="about" className="section-py relative overflow-hidden">
      <StarPattern className="absolute inset-0 h-full w-full text-primary" color="var(--primary)" opacity={0.03} />

      <div className="container-px relative z-10">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-20">
          {/* Left — image with geometric corner ornament */}
          <div className="lg:col-span-5">
            <Reveal className="relative">
              <div className="relative overflow-hidden rounded-2xl">
                <motion.img
                  src="https://images.unsplash.com/photo-1559757148-5c350d0d3c56?auto=format&fit=crop&w=1000&q=80"
                  alt="Students in clinical training"
                  className="grade-warm h-[520px] w-full object-cover"
                  initial={reduce ? undefined : { scale: 1.08 }}
                  whileInView={reduce ? undefined : { scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.4, ease: "easeOut" }}
                />
              </div>
              <CornerOrnament className="absolute -left-3 -top-3 h-12 w-12 text-accent" color="var(--accent)" />
              {/* Caption block */}
              <div className="absolute -bottom-6 -right-4 max-w-[220px] rounded-xl bg-background p-5 shadow-card sm:-right-8">
                <p className="font-heading text-2xl font-medium text-text">1994</p>
                <p className="mt-1 text-sm leading-relaxed text-muted">
                  The year SFINHS admitted its first cohort of nursing students.
                </p>
              </div>
            </Reveal>
          </div>

          {/* Right — narrative + pillars */}
          <div className="lg:col-span-7">
            <SectionHeading
              index="01"
              label="About the Institute"
              title={<>A school built for the<br />practice of healthcare.</>}
              intro="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat."
            />

            <RevealStagger className="mt-12 divide-y divide-rule border-y border-rule">
              {ABOUT_PILLARS.map((p) => (
                <RevealItem key={p.no}>
                  <div className="group grid grid-cols-12 gap-4 py-7 transition-colors hover:bg-surface/60">
                    <div className="col-span-2 font-heading text-sm font-medium text-accent">{p.no}</div>
                    <div className="col-span-10">
                      <h3 className="font-heading text-xl font-medium text-text">{p.title}</h3>
                      <p className="mt-2 max-w-xl text-base leading-relaxed text-muted">{p.desc}</p>
                    </div>
                  </div>
                </RevealItem>
              ))}
            </RevealStagger>
          </div>
        </div>
      </div>
    </section>
  );
}
