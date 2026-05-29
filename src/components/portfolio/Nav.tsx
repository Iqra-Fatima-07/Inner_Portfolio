import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Moon, Sun, FileText } from "lucide-react";
import { useTheme } from "./theme";
import { RESUME_URL } from "./data";

const links = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "credentials", label: "Credentials" },
  { id: "contact", label: "Contact" },
];

export function Nav() {
  const { theme, toggle } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4"
    >
      <nav
        className={`glass flex w-full max-w-6xl items-center justify-between rounded-2xl px-4 py-2.5 transition-all ${
          scrolled ? "shadow-lg" : ""
        }`}
      >
        <a href="#home" className="flex items-center gap-2">
          <span className="grid h-8 w-8 place-items-center rounded-xl bg-gradient-to-br from-[rgb(var(--neon-1))] to-[rgb(var(--neon-2))] text-white font-bold">
            IF
          </span>
          <span className="hidden sm:block font-semibold tracking-tight">
            Iqra<span className="text-gradient">.dev</span>
          </span>
        </a>

        <ul className="hidden md:flex items-center gap-1">
          {links.map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                className="relative rounded-lg px-3 py-1.5 text-sm text-foreground/80 transition hover:text-foreground"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <button
            aria-label="Toggle theme"
            onClick={toggle}
            className="grid h-9 w-9 place-items-center rounded-lg border border-border/70 transition hover:bg-accent/10"
          >
            <span suppressHydrationWarning>
              {mounted ? (theme === "dark" ? <Sun size={16} /> : <Moon size={16} />) : <Sun size={16} />}
            </span>
          </button>
          <a
            href={RESUME_URL}
            target="_blank"
            rel="noreferrer"
            className="group relative hidden sm:inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-[rgb(var(--neon-1))] to-[rgb(var(--neon-2))] px-3.5 py-2 text-sm font-medium text-white shadow-[0_8px_24px_-8px_rgba(168,85,247,0.6)] transition hover:scale-[1.03]"
          >
            <FileText size={14} />
            Resume
          </a>
          <button
            className="md:hidden grid h-9 w-9 place-items-center rounded-lg border border-border/70"
            onClick={() => setOpen((o) => !o)}
            aria-label="Menu"
          >
            <span className="block h-0.5 w-4 bg-current" />
          </button>
        </div>

        {open && (
          <div className="absolute left-0 right-0 top-full mt-2 md:hidden glass rounded-2xl p-2">
            {links.map((l) => (
              <a
                key={l.id}
                href={`#${l.id}`}
                onClick={() => setOpen(false)}
                className="block rounded-lg px-3 py-2 text-sm hover:bg-accent/10"
              >
                {l.label}
              </a>
            ))}
          </div>
        )}
      </nav>
    </motion.header>
  );
}