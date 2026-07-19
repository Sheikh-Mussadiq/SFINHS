import { motion, useReducedMotion } from "framer-motion";
import { CLINICAL_PARTNERS } from "../../data/site";
import SectionHeading from "../ui/SectionHeading";
import Reveal, { RevealStagger, RevealItem } from "../ui/Reveal";
import { StarPattern, Star8 } from "../ui/Patterns";

export default function Clinical() {
  const reduce = useReducedMotion();

  return (
    <section id="clinical" className="relative bg-primary py-20 text-background md:py-32">
      <StarPattern className="absolute inset-0 h-full w-full text-accent" color="var(--accent)" opacity={0.06} />
      <div className="absolute -right-32 top-1/4 hidden h-96 w-96 rounded-full bg-accent/10 blur-3xl md:block" />

      {/* Decorative star — desktop only */}
      <motion.div
        initial={reduce ? undefined : { opacity: 0, rotate: -15 }}
        whileInView={{ opacity: 1, rotate: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="absolute right-12 top-12 hidden lg:block"
      >
        <Star8 className="h-24 w-24 text-accent/20" color="var(--accent)" />
      </motion.div>

      <div className="container-px relative z-10">
        <SectionHeading
          index="04"
          label="Clinical Impact"
          light
          title={<>Where the classroom<br className="hidden md:block" />meets the bedside.</>}
          intro="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
        />

        {/* Mobile: compact stat header + stacked items / Desktop: sticky-scroll */}
        <div className="mt-12 lg:mt-16 lg:grid lg:grid-cols-12 lg:gap-16">
          {/* Mobile stat header */}
          <div className="mb-8 lg:hidden">
            <Reveal>
              <div className="flex items-baseline gap-4">
                <p className="font-heading text-6xl font-medium text-background">12</p>
                <p className="flex-1 text-base leading-relaxed text-background/70">
                  affiliated teaching hospitals across the region, providing every student with structured clinical rotations from year one.
                </p>
              </div>
              <div className="mt-6 h-px w-full bg-accent/30" />
            </Reveal>
          </div>

          {/* Desktop sticky column */}
          <div className="hidden lg:col-span-5 lg:block">
            <div className="lg:sticky lg:top-32">
              <Reveal>
                <p className="font-heading text-7xl font-medium text-background md:text-8xl">12</p>
                <p className="mt-4 max-w-xs text-base leading-relaxed text-background/70">
                  affiliated teaching hospitals across the region, providing every student with structured clinical rotations from year one.
                </p>
                <div className="mt-8 h-px w-full bg-accent/30" />
                <p className="mt-6 font-heading text-base italic text-accent/80">"A network built over three decades."</p>
              </Reveal>
            </div>
          </div>

          {/* Scrolling items — both mobile and desktop */}
          <RevealStagger className="lg:col-span-7">
            {CLINICAL_PARTNERS.map((item) => (
              <RevealItem key={item.no}>
                <motion.div
                  whileHover={reduce ? undefined : { x: 6 }}
                  transition={{ type: "spring", stiffness: 250, damping: 22 }}
                  className="grid grid-cols-12 gap-3 border-b border-background/10 py-6 md:gap-4 md:py-8"
                >
                  <div className="col-span-2 font-heading text-sm text-accent md:text-base">{item.no}</div>
                  <div className="col-span-10">
                    <div className="flex flex-wrap items-baseline justify-between gap-3">
                      <h3 className="font-heading text-xl font-medium text-background md:text-3xl">{item.title}</h3>
                      <div className="text-right">
                        <p className="font-heading text-xl font-medium text-accent md:text-2xl">{item.stat}</p>
                        <p className="text-xs text-background/50 md:text-[11px]">{item.statLabel}</p>
                      </div>
                    </div>
                    <p className="mt-3 max-w-xl text-sm leading-relaxed text-background/70 md:text-base">{item.desc}</p>
                  </div>
                </motion.div>
              </RevealItem>
            ))}
          </RevealStagger>
        </div>
      </div>
    </section>
  );
}
