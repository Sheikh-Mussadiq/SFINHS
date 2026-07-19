import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { HERO_STAT } from "../../data/site";
import AnimatedCounter from "../ui/AnimatedCounter";
import { StarPattern, Star8 } from "../ui/Patterns";

export default function Hero() {
  const reduce = useReducedMotion();

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-primary pt-32 pb-20 text-background md:pt-40 md:pb-28"
    >
      {/* Geometric star pattern overlay */}
      <StarPattern
        className="absolute inset-0 h-full w-full text-accent"
        color="var(--accent)"
        opacity={0.08}
      />
      {/* Warm gold glow */}
      <div className="absolute -right-32 top-0 h-[500px] w-[500px] rounded-full bg-accent/15 blur-3xl" />
      <div className="absolute -left-20 bottom-0 h-96 w-96 rounded-full bg-secondary/20 blur-3xl" />

      {/* Large decorative star — top right */}
      <motion.div
        initial={reduce ? undefined : { opacity: 0, rotate: -20 }}
        animate={{ opacity: 1, rotate: 0 }}
        transition={{ duration: 1.2, delay: 0.3 }}
        className="absolute right-8 top-24 hidden md:block lg:right-16"
      >
        <Star8 className="h-32 w-32 text-accent/30" color="var(--accent)" />
      </motion.div>

      <div className="container-px relative z-10">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left — editorial typography */}
          <div className="lg:col-span-7">
            <motion.div
              initial={reduce ? { opacity: 0 } : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="flex items-center gap-3"
            >
              <span className="h-px w-10 bg-accent/50" />
              <span className="text-sm font-medium text-background/70">
                Shaikha Fatima Institute · Est. 1994
              </span>
            </motion.div>

            <motion.h1
              initial={reduce ? { opacity: 0 } : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.08 }}
              className="mt-6 font-heading text-4xl font-medium leading-[1.05] text-background sm:text-5xl lg:text-6xl xl:text-[4.25rem]"
            >
              Educating the hands
              <br />
              that heal. The minds
              <br />
              that <span className="italic text-accent">discover.</span>
            </motion.h1>

            <motion.p
              initial={reduce ? { opacity: 0 } : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.16 }}
              className="mt-7 max-w-xl text-base leading-relaxed text-background/75 md:text-lg"
            >
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
              enim ad minim veniam, quis nostrud exercitation.
            </motion.p>

            <motion.div
              initial={reduce ? { opacity: 0 } : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.24 }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <motion.a
                href="#admissions"
                whileHover={reduce ? undefined : { y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 rounded-full bg-accent px-7 py-4 text-base font-medium text-primary-dark transition-colors hover:bg-accent/90"
              >
                Begin your application <ArrowRight className="h-4 w-4" />
              </motion.a>
              <motion.a
                href="#programs"
                whileHover={reduce ? undefined : { y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 rounded-full border border-background/25 px-7 py-4 text-base font-medium text-background transition-colors hover:bg-background/10"
              >
                Explore programs
              </motion.a>
            </motion.div>
          </div>

          {/* Right — hero stat with geometric frame */}
          <div className="lg:col-span-5">
            <motion.div
              initial={reduce ? { opacity: 0 } : { opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.3 }}
              className="relative border-l border-accent/30 pl-8"
            >
              <Star8 className="absolute -left-4 -top-4 h-8 w-8 text-accent" color="var(--accent)" />
              <p className="font-heading text-6xl font-medium text-background md:text-7xl">
                <AnimatedCounter value={HERO_STAT.value} suffix={HERO_STAT.suffix} />
              </p>
              <p className="mt-4 max-w-xs text-base leading-relaxed text-background/70">
                {HERO_STAT.label}
              </p>

              {/* Geometric divider */}
              <svg viewBox="0 0 200 20" className="mt-10 h-5 w-full" fill="none" preserveAspectRatio="none">
                <line x1="0" y1="10" x2="80" y2="10" stroke="var(--accent)" strokeWidth="1" opacity="0.4" />
                <line x1="120" y1="10" x2="200" y2="10" stroke="var(--accent)" strokeWidth="1" opacity="0.4" />
                <path
                  d="M100 2 L106 8 L112 2 L118 8 L112 14 L106 8 L100 14 L94 8 L100 2 Z"
                  stroke="var(--accent)" strokeWidth="1" fill="var(--accent)" fillOpacity="0.3"
                />
              </svg>

              <p className="mt-6 font-heading text-base italic text-background/60">
                "Caring with knowledge, healing with compassion."
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
