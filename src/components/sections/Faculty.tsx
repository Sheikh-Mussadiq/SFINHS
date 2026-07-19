import { motion, useReducedMotion } from "framer-motion";
import { FACULTY } from "../../data/site";
import SectionHeading from "../ui/SectionHeading";
import { RevealStagger, RevealItem } from "../ui/Reveal";

export default function Faculty() {
  const reduce = useReducedMotion();

  return (
    <section id="faculty" className="section-py">
      <div className="container-px">
        <SectionHeading
          index="03"
          label="Faculty"
          title={<>Practitioners who teach.<br />Researchers who mentor.</>}
          intro="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation."
        />

        <RevealStagger className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {FACULTY.map((member) => (
            <RevealItem key={member.name} className="h-full">
              <motion.article
                whileHover={reduce ? undefined : { y: -6 }}
                transition={{ type: "spring", stiffness: 280, damping: 22 }}
                className="group relative overflow-hidden rounded-2xl bg-surface"
              >
                <div className="relative aspect-[4/5] overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="grade-warm h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 flex items-end bg-gradient-to-t from-primary-dark/95 via-primary-dark/40 to-transparent p-5 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                    <p className="text-sm leading-relaxed text-background/90">{member.bio}</p>
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-heading text-lg font-medium text-text">{member.name}</h3>
                  <p className="mt-1 text-sm font-medium text-primary">{member.role}</p>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{member.specialty}</p>
                </div>
              </motion.article>
            </RevealItem>
          ))}
        </RevealStagger>
      </div>
    </section>
  );
}
