import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Facebook, Twitter, Instagram, Linkedin, Youtube, MapPin, Phone, Mail, ArrowRight } from "lucide-react";
import Logo from "../ui/Logo";
import { NAV_LINKS, PROGRAMS } from "../../data/site";
import { StarPattern, ArabesqueDivider } from "../ui/Patterns";

const socials = [Facebook, Twitter, Instagram, Linkedin, Youtube];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const reduce = useReducedMotion();

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSent(true); setEmail("");
    setTimeout(() => setSent(false), 3000);
  };

  return (
    <footer id="contact" className="relative overflow-hidden bg-primary-dark text-background">
      <StarPattern className="absolute inset-0 h-full w-full text-accent" color="var(--accent)" opacity={0.04} />

      <div className="container-px relative py-16 md:py-20">
        <ArabesqueDivider className="mb-16 h-5 w-full text-accent" color="var(--accent)" />

        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Logo light size={44} />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-background/70">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </p>
            <form onSubmit={submit} className="mt-8 max-w-sm">
              <label className="text-xs font-medium text-background/60">Newsletter</label>
              <div className="mt-3 flex items-center gap-2 rounded-full border border-background/15 bg-background/5 p-1.5">
                <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Your email address"
                  className="flex-1 bg-transparent px-4 py-2 text-sm text-background placeholder-background/40 focus:outline-none" />
                <motion.button type="submit" whileHover={reduce ? undefined : { scale: 1.05 }} whileTap={{ scale: 0.95 }}
                  className="grid h-11 w-11 place-items-center rounded-full bg-accent text-primary-dark" aria-label="Subscribe">
                  <ArrowRight className="h-4 w-4" />
                </motion.button>
              </div>
              {sent && <p className="mt-2 text-xs text-accent">Thanks for subscribing.</p>}
            </form>
          </div>

          <div className="lg:col-span-2">
            <h4 className="font-heading text-sm font-medium text-background">Explore</h4>
            <ul className="mt-5 space-y-1">
              {NAV_LINKS.map((link) => (
                <li key={link.label}><a href={link.href} className="block rounded-lg px-1 py-2 text-sm text-background/70 transition-colors hover:text-background">{link.label}</a></li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h4 className="font-heading text-sm font-medium text-background">Programs</h4>
            <ul className="mt-5 space-y-1">
              {PROGRAMS.slice(0, 5).map((p) => (
                <li key={p.id}><a href="#programs" className="block rounded-lg px-1 py-2 text-sm text-background/70 transition-colors hover:text-background">{p.title}</a></li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h4 className="font-heading text-sm font-medium text-background">Contact</h4>
            <ul className="mt-5 space-y-4 text-sm text-background/70">
              <li className="flex items-start gap-3"><MapPin className="mt-0.5 h-5 w-5 shrink-0 text-accent" /><span>123 Healthcare Avenue, City, Country</span></li>
              <li className="flex items-center gap-3"><Phone className="h-5 w-5 shrink-0 text-accent" /><span>+1 (555) 123-4567</span></li>
              <li className="flex items-center gap-3"><Mail className="h-5 w-5 shrink-0 text-accent" /><span>admissions@sfinhs.edu</span></li>
            </ul>
            <div className="mt-6 flex gap-2.5">
              {socials.map((Icon, i) => (
                <motion.a key={i} href="#" aria-label="Social link" whileHover={reduce ? undefined : { y: -3 }}
                  className="grid h-11 w-11 place-items-center rounded-full border border-background/15 text-background/70 transition-colors hover:border-accent hover:bg-accent hover:text-primary-dark">
                  <Icon className="h-4 w-4" />
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-background/10 pt-8 text-xs text-background/50 md:flex-row">
          <p>© {new Date().getFullYear()} Shaikha Fatima Institute of Nursing & Allied Health Sciences.</p>
          <div className="flex gap-6"><a href="#" className="hover:text-background">Privacy</a><a href="#" className="hover:text-background">Terms</a></div>
        </div>
      </div>
    </footer>
  );
}
