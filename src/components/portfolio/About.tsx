import { motion } from "framer-motion";
import { useState } from "react";
import profile from "@/assets/profile.jpeg";
import { Cpu, Code2, Sparkles, BookOpen, GraduationCap, Trophy, School, Sparkle } from "lucide-react";

const journey = [
  {
    y: "2024–2028",
    t: "B.Tech CSE (AI Specialization)",
    org: "Ballari Institute of Technology & Management",
    score: "CGPA 9.83",
    badge: "Topped — Highest CGPA",
    icon: GraduationCap,
    accent: "from-[rgb(var(--neon-1))] to-[rgb(var(--neon-2))]",
    tags: ["AI", "DSA · C++", "Full Stack"],
  },
  {
    y: "2024",
    t: "Class XII — PCMB",
    org: "Nalanda College",
    score: "93%",
    badge: "Distinction",
    icon: Trophy,
    accent: "from-emerald-400 to-cyan-400",
    tags: ["Physics", "Chemistry", "Maths", "Biology"],
  },
  {
    y: "2022",
    t: "Class X — CBSE",
    org: "Kendriya Vidyalaya",
    score: "96.4%",
    badge: "School Topper",
    icon: School,
    accent: "from-amber-400 to-pink-400",
    tags: ["Foundations", "Olympiads"],
  },
];

export function About() {
  return (
    <section id="about" className="relative px-4 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">/about</p>
          <h2 className="mt-2 text-4xl font-bold tracking-tight sm:text-5xl">
            Engineer · Builder · <span className="text-gradient">Systems Thinker</span>
          </h2>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1fr_1.2fr]">
          {/* Profile dashboard */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative overflow-hidden rounded-3xl glass p-6"
          >
            <div className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[rgb(var(--neon-1))]/20 to-transparent" />
            {/* scanning line */}
            <div className="pointer-events-none absolute inset-x-0 top-0 h-full overflow-hidden rounded-3xl">
              <div
                className="absolute inset-x-0 h-24 animate-scan"
                style={{
                  background:
                    "linear-gradient(180deg, transparent, rgba(168,85,247,0.18), transparent)",
                }}
              />
            </div>

            <div className="relative flex items-center gap-4">
              <div className="relative">
                <div className="absolute -inset-1 rounded-full bg-gradient-to-br from-[rgb(var(--neon-1))] to-[rgb(var(--neon-2))] opacity-70 blur" />
                <img
                  src={profile}
                  alt="Iqra Fatima"
                  className="relative h-20 w-20 rounded-full object-cover"
                />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-lg font-semibold">Iqra Fatima</h3>
                  <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-semibold text-emerald-500">
                    ● ONLINE
                  </span>
                </div>
                <p className="text-sm text-muted-foreground">
                  AI Engineer · Full Stack Developer
                </p>
                <p className="text-xs text-muted-foreground">India · UTC+5:30</p>
              </div>
            </div>

            <div className="relative mt-6 grid grid-cols-2 gap-3">
              {[
                { i: <Cpu size={14} />, k: "Focus", v: "AI Agents · RAG" },
                { i: <Code2 size={14} />, k: "Stack", v: "Next.js · FastAPI" },
                { i: <BookOpen size={14} />, k: "Learning", v: "LangGraph · MCP" },
                { i: <Sparkles size={14} />, k: "Mode", v: "Building daily" },
              ].map((s) => (
                <div key={s.k} className="rounded-xl border border-border/60 p-3">
                  <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-wider text-muted-foreground">
                    {s.i} {s.k}
                  </div>
                  <div className="mt-1 text-sm font-medium">{s.v}</div>
                </div>
              ))}
            </div>

            <div className="relative mt-5 rounded-xl border border-border/60 p-3 text-xs font-mono text-muted-foreground">
              <div>$ status --identity</div>
              <div className="text-foreground">
                building intelligent · scalable · production-ready systems
              </div>
            </div>
          </motion.div>

          {/* Story + Timeline */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-4 text-[15px] leading-relaxed text-foreground/85"
            >
              <p>
                I'm <strong>Iqra Fatima</strong>, an aspiring <strong>AI Engineer</strong> and{" "}
                <strong>Full Stack Developer</strong> focused on designing and building
                intelligent, scalable, production-ready software systems.
              </p>
              <p>
                My core strength is <em>problem-solving and system thinking</em>, which I
                actively develop through DSA in C++ alongside hands-on exploration of AI,
                Machine Learning and modern web technologies.
              </p>
              <p>
                I enjoy building AI-powered applications, automation systems and full-stack
                products that combine strong backend logic with clean, intuitive user
                experiences. I prefer learning by building — every concept becomes a real
                project that simulates production.
              </p>
              <p>
                I aim to grow into a high-impact AI engineer who designs intelligent
                systems across generative AI, automation and scalable backend
                architectures — with consistency, clarity and continuous improvement.
              </p>
            </motion.div>

            <EducationTimeline />
          </div>
        </div>
      </div>
    </section>
  );
}

function EducationTimeline() {
  const [active, setActive] = useState(0);
  return (
    <div className="mt-10">
      <div className="flex items-center justify-between">
        <h3 className="text-sm uppercase tracking-[0.25em] text-muted-foreground">
          Education · Journey
        </h3>
        <div className="flex items-center gap-1 text-[10px] uppercase tracking-wider text-muted-foreground">
          <Sparkle size={12} className="text-[rgb(var(--neon-1))]" />
          hover · tap to explore
        </div>
      </div>

      {/* Year rail */}
      <div className="relative mt-5">
        <div className="absolute left-0 right-0 top-1/2 h-px -translate-y-1/2 bg-gradient-to-r from-transparent via-border to-transparent" />
        <div className="relative flex justify-between">
          {journey.map((j, i) => (
            <button
              key={j.y}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              onClick={() => setActive(i)}
              className="group relative flex flex-col items-center gap-2"
            >
              <span
                className={`relative grid h-9 w-9 place-items-center rounded-full border transition-all ${
                  active === i
                    ? "border-transparent scale-110"
                    : "border-border/70 bg-background/60"
                }`}
              >
                {active === i && (
                  <motion.span
                    layoutId="edu-dot"
                    className={`absolute inset-0 rounded-full bg-gradient-to-br ${j.accent}`}
                    transition={{ type: "spring", stiffness: 260, damping: 24 }}
                  />
                )}
                {active === i && (
                  <span
                    className={`absolute -inset-1 rounded-full bg-gradient-to-br ${j.accent} opacity-40 blur-md`}
                  />
                )}
                <j.icon
                  size={16}
                  className={`relative ${
                    active === i ? "text-white" : "text-muted-foreground"
                  }`}
                />
              </span>
              <span
                className={`text-[11px] font-mono transition-colors ${
                  active === i ? "text-foreground" : "text-muted-foreground"
                }`}
              >
                {j.y}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Active card */}
      <motion.div
        key={active}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
        className="relative mt-6 overflow-hidden rounded-2xl glass p-5"
      >
        <div
          className={`pointer-events-none absolute -top-16 -right-16 h-40 w-40 rounded-full bg-gradient-to-br ${journey[active].accent} opacity-20 blur-3xl`}
        />
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span
                className={`rounded-full bg-gradient-to-r ${journey[active].accent} px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white`}
              >
                {journey[active].badge}
              </span>
              <span className="text-[11px] font-mono text-muted-foreground">
                {journey[active].y}
              </span>
            </div>
            <h4 className="mt-2 text-lg font-semibold">{journey[active].t}</h4>
            <p className="text-sm text-muted-foreground">{journey[active].org}</p>
          </div>
          <div className="text-right">
            <div className="text-[10px] uppercase tracking-wider text-muted-foreground">
              Score
            </div>
            <div
              className={`bg-gradient-to-r ${journey[active].accent} bg-clip-text text-2xl font-bold text-transparent`}
            >
              {journey[active].score}
            </div>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {journey[active].tags.map((t) => (
            <span
              key={t}
              className="rounded-full border border-border/70 bg-background/40 px-2.5 py-1 text-[11px] text-foreground/80"
            >
              {t}
            </span>
          ))}
        </div>

        {/* Progress strip */}
        <div className="mt-5 h-1 w-full overflow-hidden rounded-full bg-border/60">
          <motion.div
            key={`bar-${active}`}
            initial={{ width: 0 }}
            animate={{ width: "100%" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className={`h-full bg-gradient-to-r ${journey[active].accent}`}
          />
        </div>
      </motion.div>
    </div>
  );
}