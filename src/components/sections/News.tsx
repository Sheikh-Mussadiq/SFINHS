import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Calendar } from "lucide-react";
import { NEWS } from "../../data/site";
import SectionHeading from "../ui/SectionHeading";
import Reveal from "../ui/Reveal";
import { ArabesqueDivider } from "../ui/Patterns";

export default function News() {
  const reduce = useReducedMotion();
  const featured = NEWS.find((n) => n.featured) ?? NEWS[0];
  const rest = NEWS.filter((n) => n !== featured);

  return (
    <section id="news" className="section-py">
      <div className="container-px">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading index="06" label="News & Events" title={<>From the<br className="hidden md:block" />newsroom.</>} />
          <Reveal delay={0.1}>
            <a href="#news" className="link-underline inline-flex items-center gap-1.5 text-sm font-medium text-primary">View all stories <ArrowUpRight className="h-4 w-4" /></a>
          </Reveal>
        </div>

        <ArabesqueDivider className="mt-10 h-5 w-full text-accent" color="var(--accent)" />

        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Featured article */}
          <Reveal className="lg:col-span-7">
            <a href="#news" className="group block">
              <div className="relative overflow-hidden rounded-2xl">
                <motion.img
                  src={featured.image}
                  alt={featured.title}
                  className="grade-warm h-64 w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 md:h-[420px]"
                  initial={reduce ? undefined : { scale: 1.05 }}
                  whileInView={reduce ? undefined : { scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.2 }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/70 via-transparent to-transparent" />
                <span className="absolute left-5 top-5 rounded-full bg-background px-3 py-1.5 text-sm font-medium text-primary">{featured.category}</span>
              </div>
              <div className="mt-5 flex items-center gap-2 text-sm text-muted"><Calendar className="h-4 w-4 text-accent" /> {featured.date}</div>
              <h3 className="mt-3 max-w-xl font-heading text-2xl font-medium leading-snug text-text transition-colors group-hover:text-primary md:text-3xl">{featured.title}</h3>
              <p className="mt-3 max-w-xl text-base leading-relaxed text-muted">{featured.excerpt}</p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-primary">Read story <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" /></span>
            </a>
          </Reveal>

          {/* Secondary list */}
          <div className="lg:col-span-5">
            <div className="border-t border-rule">
              {rest.map((item, i) => (
                <Reveal key={item.title} delay={i * 0.08}>
                  {/* Mobile: stacked card / Desktop: side-by-side */}
                  <a href="#news" className="group block border-b border-rule py-6">
                    {/* Mobile stacked */}
                    <div className="md:hidden">
                      <div className="overflow-hidden rounded-xl">
                        <img src={item.image} alt={item.title} className="grade-warm h-40 w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                      </div>
                      <div className="mt-3 flex items-center gap-2 text-sm text-muted">
                        <span className="font-medium text-accent">{item.category}</span><span>·</span><span>{item.date}</span>
                      </div>
                      <h4 className="mt-2 font-heading text-lg font-medium leading-snug text-text transition-colors group-hover:text-primary">{item.title}</h4>
                    </div>
                    {/* Desktop side-by-side */}
                    <div className="hidden md:grid md:grid-cols-12 md:gap-4">
                      <div className="col-span-4">
                        <div className="overflow-hidden rounded-xl">
                          <img src={item.image} alt={item.title} className="grade-warm h-24 w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                        </div>
                      </div>
                      <div className="col-span-8">
                        <div className="flex items-center gap-2 text-sm text-muted">
                          <span className="font-medium text-accent">{item.category}</span><span>·</span><span>{item.date}</span>
                        </div>
                        <h4 className="mt-2 font-heading text-base font-medium leading-snug text-text transition-colors group-hover:text-primary">{item.title}</h4>
                      </div>
                    </div>
                  </a>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
