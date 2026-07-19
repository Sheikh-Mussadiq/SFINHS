import type { ReactNode } from "react";
import Reveal from "./Reveal";

type Props = {
  index?: string;
  label?: string;
  title: ReactNode;
  intro?: string;
  align?: "left" | "center";
  light?: boolean;
};

export default function SectionHeading({
  index,
  label,
  title,
  intro,
  align = "left",
  light = false,
}: Props) {
  return (
    <div className={`max-w-3xl ${align === "center" ? "mx-auto text-center" : "text-left"}`}>
      <Reveal>
        <div className={`flex items-center gap-3 ${align === "center" ? "justify-center" : ""}`}>
          {index && (
            <span className={`font-heading text-sm font-medium ${light ? "text-accent" : "text-accent"}`}>
              {index}
            </span>
          )}
          {label && (
            <span className={`text-sm font-medium ${light ? "text-background/70" : "text-muted"}`}>
              {label}
            </span>
          )}
          <span className={`h-px w-10 ${light ? "bg-accent/40" : "bg-rule"}`} />
        </div>
      </Reveal>

      <Reveal delay={0.05}>
        <h2 className={`mt-5 text-3xl font-medium leading-[1.1] md:text-4xl lg:text-[2.75rem] ${light ? "text-background" : "text-text"}`}>
          {title}
        </h2>
      </Reveal>

      {intro && (
        <Reveal delay={0.1}>
          <p className={`mt-6 max-w-2xl text-base leading-relaxed md:text-lg ${light ? "text-background/70" : "text-muted"} ${align === "center" ? "mx-auto" : ""}`}>
            {intro}
          </p>
        </Reveal>
      )}
    </div>
  );
}
