import { motion } from "framer-motion";
import { useState } from "react";
import { Mail, FileText, Code2, Send } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";
import { SOCIALS, RESUME_URL } from "./data";

const links = [
  { i: <GithubIcon size={18} />, label: "GitHub", value: "Iqra-Fatima-07", href: SOCIALS.github },
  { i: <LinkedinIcon size={18} />, label: "LinkedIn", value: "iqra-fatima007", href: SOCIALS.linkedin },
  { i: <Code2 size={18} />, label: "LeetCode", value: "iqra-fatima", href: SOCIALS.leetcode },
  { i: <Mail size={18} />, label: "Email", value: SOCIALS.email, href: `mailto:${SOCIALS.email}` },
];

export function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio enquiry from ${form.name || "someone"}`);
    const body = encodeURIComponent(
      `${form.message}\n\n— ${form.name}${form.email ? ` (${form.email})` : ""}`
    );
    window.location.href = `mailto:${SOCIALS.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <section id="contact" className="relative px-4 py-24">
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-3xl glass p-8 sm:p-12 text-center"
        >
          <div className="pointer-events-none absolute -top-24 left-1/2 h-64 w-[120%] -translate-x-1/2 rounded-full bg-gradient-to-r from-[rgb(var(--neon-1))]/25 via-[rgb(var(--neon-2))]/25 to-[rgb(var(--neon-1))]/25 blur-3xl" />

          <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">/contact</p>
          <h2 className="mt-2 text-4xl font-bold tracking-tight sm:text-5xl">
            Let's build something <span className="text-gradient">intelligent</span>.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm text-muted-foreground">
            Open to internships, collaborations and meaningful AI / full-stack
            opportunities. The fastest reply lands in my inbox.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a
              href={`mailto:${SOCIALS.email}`}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[rgb(var(--neon-1))] to-[rgb(var(--neon-2))] px-5 py-3 text-sm font-medium text-white shadow-[0_14px_40px_-14px_rgba(168,85,247,0.7)] transition hover:scale-[1.03]"
            >
              <Mail size={16} /> Email me
            </a>
            <a
              href={RESUME_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl glass px-5 py-3 text-sm font-medium hover:bg-accent/10"
            >
              <FileText size={16} /> View Resume
            </a>
          </div>

          <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center gap-3 rounded-xl border border-border/60 px-4 py-3 text-left transition hover:border-[rgb(var(--neon-1))]/60 hover:shadow-[0_0_30px_-10px_rgba(168,85,247,0.6)]"
              >
                <span className="grid h-9 w-9 place-items-center rounded-lg bg-gradient-to-br from-[rgb(var(--neon-1))]/20 to-[rgb(var(--neon-2))]/20 text-[rgb(var(--neon-1))]">
                  {l.i}
                </span>
                <span className="min-w-0">
                  <span className="block text-[10px] uppercase tracking-wider text-muted-foreground">
                    {l.label}
                  </span>
                  <span className="block truncate text-sm font-medium">{l.value}</span>
                </span>
              </a>
            ))}
          </div>

          <form
            onSubmit={onSubmit}
            className="mt-10 grid gap-4 text-left sm:grid-cols-2"
          >
            <input
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Your name"
              className="rounded-xl border border-border/60 bg-background/40 px-4 py-3 text-sm outline-none transition focus:border-[rgb(var(--neon-1))]/60 focus:shadow-[0_0_24px_-8px_rgba(168,85,247,0.6)]"
            />
            <input
              required
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="Your email"
              className="rounded-xl border border-border/60 bg-background/40 px-4 py-3 text-sm outline-none transition focus:border-[rgb(var(--neon-1))]/60 focus:shadow-[0_0_24px_-8px_rgba(168,85,247,0.6)]"
            />
            <textarea
              required
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              placeholder="Tell me about your project, role, or idea…"
              rows={5}
              className="sm:col-span-2 resize-none rounded-xl border border-border/60 bg-background/40 px-4 py-3 text-sm outline-none transition focus:border-[rgb(var(--neon-1))]/60 focus:shadow-[0_0_24px_-8px_rgba(168,85,247,0.6)]"
            />
            <div className="sm:col-span-2 flex items-center justify-between gap-3">
              <p className="text-xs text-muted-foreground">
                {sent ? "Opening your mail client…" : "Goes straight to my inbox."}
              </p>
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[rgb(var(--neon-1))] to-[rgb(var(--neon-2))] px-5 py-3 text-sm font-medium text-white shadow-[0_14px_40px_-14px_rgba(168,85,247,0.7)] transition hover:scale-[1.03]"
              >
                Send message <Send size={14} />
              </button>
            </div>
          </form>
        </motion.div>

        <footer className="py-10 text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} Iqra Fatima. Crafted with care, caffeine and curiosity.
        </footer>
      </div>
    </section>
  );
}