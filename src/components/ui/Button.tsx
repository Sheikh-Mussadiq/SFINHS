import { motion } from "framer-motion";
import type { ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost" | "outline" | "dark" | "gold";
type Size = "sm" | "md" | "lg";

type ButtonProps = {
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  href?: string;
  className?: string;
  onClick?: () => void;
  icon?: ReactNode;
};

const base = "inline-flex items-center justify-center gap-2 rounded-full font-medium transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2";

const sizes: Record<Size, string> = {
  sm: "px-5 py-2 text-sm",
  md: "px-6 py-3 text-sm",
  lg: "px-8 py-4 text-base",
};

const variants: Record<Variant, string> = {
  primary: "bg-accent text-primary-dark hover:bg-accent/90 hover:-translate-y-0.5",
  secondary: "bg-primary text-background hover:bg-primary-dark hover:-translate-y-0.5",
  ghost: "text-primary hover:bg-primary/5",
  outline: "border border-primary/20 text-primary hover:border-primary hover:bg-primary/5",
  dark: "bg-primary-dark text-background hover:bg-primary hover:-translate-y-0.5",
  gold: "bg-warm-gradient text-primary-dark hover:-translate-y-0.5",
};

export default function Button({ children, variant = "primary", size = "md", href = "#", className = "", icon, onClick }: ButtonProps) {
  const classes = `${base} ${sizes[size]} ${variants[variant]} ${className}`;
  return (
    <motion.a href={href} onClick={onClick} className={classes} whileTap={{ scale: 0.97 }}>
      <span>{children}</span>
      {icon && <span className="inline-flex">{icon}</span>}
    </motion.a>
  );
}
