import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, X } from "lucide-react";
import { GithubIcon } from "./BrandIcons";
import { PROJECTS, driveThumb, drivePreview, type Project } from "./data";

export function Projects() {
  const [open, setOpen] = useState<Project | null>(null);

  return (
    <section id="projects" className="relative px-4 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Selected work</p>
          <h2 className="mt-2 text-4xl font-bold tracking-tight sm:text-5xl">
            Featured <span className="text-gradient">Projects</span>
          </h2>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((p, i) => (
            <motion.article
              key={p.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              whileHover={{ y: -6 }}
              className="group relative overflow-hidden rounded-2xl glass"
            >
              <button
                onClick={() => setOpen(p)}
                className="block w-full text-left"
                aria-label={`Play ${p.title} demo`}
              >
                <div className="relative aspect-video overflow-hidden">
                  <img
                    src={driveThumb(p.driveId)}
                    alt={`${p.title} preview`}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).style.display = "none";
                    }}
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(180deg, transparent 40%, color-mix(in oklab, var(--card) 80%, transparent))",
                    }}
                  />
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 transition group-hover:opacity-100">
                    <span className="grid h-14 w-14 place-items-center rounded-full bg-white/90 text-black shadow-2xl">
                      <Play size={22} className="ml-0.5" />
                    </span>
                  </div>
                  <span className="absolute left-3 top-3 rounded-full bg-black/40 px-2.5 py-1 text-[10px] uppercase tracking-wider text-white backdrop-blur">
                    {p.stack}
                  </span>
                </div>
              </button>

              <div className="p-5">
                <h3 className="text-lg font-semibold">{p.title}</h3>
                <p className="mt-1.5 text-sm text-muted-foreground">{p.description}</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {p.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-md border border-border/60 px-2 py-0.5 text-[11px] text-muted-foreground"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <div className="mt-4 flex items-center justify-between">
                  <button
                    onClick={() => setOpen(p)}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-gradient"
                  >
                    <Play size={14} /> Watch demo
                  </button>
                  {p.github && (
                    <a
                      href={p.github}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-border/60 px-2.5 py-1 text-xs hover:bg-accent/10"
                    >
                      <GithubIcon size={13} /> GitHub
                    </a>
                  )}
                </div>
              </div>

              {/* hover glow */}
              <div className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition group-hover:opacity-100"
                style={{
                  background:
                    "linear-gradient(120deg, rgba(168,85,247,0.18), rgba(96,165,250,0.18))",
                  filter: "blur(20px)",
                  zIndex: -1,
                }}
              />
            </motion.article>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4"
            onClick={() => setOpen(null)}
          >
            <div className="absolute inset-0 bg-black/70 backdrop-blur-xl" />
            <motion.div
              initial={{ scale: 0.92, opacity: 0, y: 16 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="relative z-10 w-full max-w-4xl overflow-hidden rounded-2xl glass"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between border-b border-border/40 px-5 py-3">
                <div>
                  <h3 className="text-base font-semibold">{open.title}</h3>
                  <p className="text-xs text-muted-foreground">{open.stack}</p>
                </div>
                <button
                  onClick={() => setOpen(null)}
                  aria-label="Close"
                  className="grid h-9 w-9 place-items-center rounded-lg hover:bg-accent/10"
                >
                  <X size={16} />
                </button>
              </div>
              <div className="aspect-video w-full bg-black">
                <iframe
                  src={drivePreview(open.driveId)}
                  title={open.title}
                  allow="autoplay"
                  allowFullScreen
                  className="h-full w-full"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}