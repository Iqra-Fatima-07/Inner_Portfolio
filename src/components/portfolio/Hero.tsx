import { motion } from "framer-motion";
import { ArrowRight, FileText, Sparkles, Mail } from "lucide-react";
import profile from "@/assets/profile.jpeg";
import { RESUME_URL, SOCIALS } from "./data";

function GithubIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
    </svg>
  );
}
function LinkedinIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}
function LeetcodeIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M13.483 0a1.374 1.374 0 00-.961.438L7.11 6.007a1.374 1.374 0 000 1.976l6.37 6.407a1.375 1.375 0 001.951 0 1.374 1.374 0 000-1.951l-4.505-4.539 4.505-4.539a1.374 1.374 0 000-1.951 1.375 1.375 0 00-.948-.4zM8.037 10.295a1.375 1.375 0 00-1.326.99l-2.004 7.268a1.375 1.375 0 002.65.733l2.004-7.268a1.374 1.374 0 00-1.324-1.723zm3.296 2.68a1.374 1.374 0 00-1.137.629l-2.652 4.08a1.374 1.374 0 102.29 1.488l2.652-4.08a1.374 1.374 0 00-1.153-2.117z" />
    </svg>
  );
}

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center justify-center px-4 pt-28"
    >
      <div className="grid w-full max-w-6xl items-center gap-10 md:grid-cols-[1.2fr_1fr]">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 rounded-full glass px-3 py-1 text-xs"
          >
            <Sparkles size={12} className="text-[rgb(var(--neon-1))]" />
            Available for AI / Full Stack opportunities
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="mt-5 text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl md:text-7xl"
          >
            Hi, I'm <span className="text-gradient">Iqra Fatima</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25 }}
          className="mt-5 max-w-xl text-lg text-muted-foreground whitespace-pre-line"
        >
          AI Engineer · Full Stack Developer · AI Systems Builder. {"\n"}I design
          intelligent, scalable, production-ready systems — from autonomous
          agents to delightful product UIs.
        </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-8 flex flex-wrap gap-3"
          >
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[rgb(var(--neon-1))] to-[rgb(var(--neon-2))] px-5 py-3 text-sm font-medium text-white shadow-[0_14px_40px_-14px_rgba(168,85,247,0.7)] transition hover:scale-[1.03]"
            >
              Explore Projects
              <ArrowRight size={16} className="transition group-hover:translate-x-0.5" />
            </a>
            <a
              href={RESUME_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl glass px-5 py-3 text-sm font-medium transition hover:bg-accent/10"
            >
              <FileText size={16} /> View Resume
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55, duration: 0.6 }}
            className="mt-6 flex items-center gap-3"
          >
            {[
              { href: SOCIALS.github, icon: GithubIcon, label: "GitHub" },
              { href: SOCIALS.linkedin, icon: LinkedinIcon, label: "LinkedIn" },
              { href: SOCIALS.leetcode, icon: LeetcodeIcon, label: "LeetCode" },
              { href: `mailto:${SOCIALS.email}`, icon: Mail, label: "Email" },
            ].map(({ href, icon: Icon, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="inline-flex items-center justify-center rounded-lg glass w-9 h-9 text-muted-foreground transition hover:text-[rgb(var(--neon-1))] hover:scale-110 hover:shadow-[0_0_20px_rgba(168,85,247,0.35)]"
              >
                <Icon size={18} />
              </a>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="mt-10 grid max-w-md grid-cols-3 gap-4 text-center"
          >
            {[
              { k: "9.83", v: "CGPA" },
              { k: "15+", v: "Projects" },
              { k: "5+", v: "AI Agents" },
            ].map((s) => (
              <div key={s.v} className="glass rounded-xl px-3 py-3">
                <div className="text-xl font-semibold text-gradient">{s.k}</div>
                <div className="text-[11px] uppercase tracking-wider text-muted-foreground">
                  {s.v}
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="relative mx-auto aspect-square w-[min(420px,80vw)]"
        >
          {/* Floating profile portrait */}
          <div className="absolute inset-6 animate-floaty">
            <div className="absolute -inset-3 rounded-full bg-gradient-to-br from-[rgb(var(--neon-1))] to-[rgb(var(--neon-2))] opacity-60 blur-2xl" />
            <div className="relative h-full w-full overflow-hidden rounded-full glow-ring">
              <img
                src={profile}
                alt="Iqra Fatima"
                className="h-full w-full object-cover"
                loading="eager"
              />
            </div>
          </div>

          {/* Orbit rings */}
          <div className="absolute inset-0 rounded-full border border-dashed border-[rgb(var(--neon-1))]/30 animate-[spin_24s_linear_infinite]" />
          <div className="absolute inset-4 rounded-full border border-[rgb(var(--neon-2))]/25 animate-[spin_38s_linear_infinite_reverse]" />
        </motion.div>
      </div>
    </section>
  );
}