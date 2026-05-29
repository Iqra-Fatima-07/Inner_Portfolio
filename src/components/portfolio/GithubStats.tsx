import { motion } from "framer-motion";
import { useTheme } from "./theme";

function GithubIcon({ size = 18, className }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
    </svg>
  );
}

const USER = "Iqra-Fatima-07";

export function GithubStats() {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const statsTheme = isDark ? "tokyonight" : "graywhite";
  const streakTheme = isDark ? "tokyonight" : "graywhite";

  return (
    <section id="github" className="relative px-4 py-20">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mb-8 flex items-center gap-3"
        >
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg glass">
            <GithubIcon size={18} className="text-[rgb(var(--neon-1))]" />
          </span>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            GitHub <span className="text-gradient">Activity</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="glass rounded-2xl p-4 sm:p-6"
        >
          <div className="overflow-x-auto">
            <img
              src={`https://ghchart.rshah.org/${isDark ? "a855f7" : "7c3aed"}/${USER}`}
              alt={`${USER} GitHub contribution heatmap`}
              loading="lazy"
              className="min-w-[680px] w-full"
            />
          </div>
        </motion.div>

        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <motion.a
            href={`https://github.com/${USER}`}
            target="_blank"
            rel="noreferrer"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="glass rounded-2xl p-3 transition hover:scale-[1.01]"
          >
            <img
              src={`https://github-readme-stats.vercel.app/api?username=${USER}&show_icons=true&hide_border=true&include_all_commits=true&count_private=true&theme=${statsTheme}`}
              alt={`${USER} GitHub stats`}
              loading="lazy"
              className="w-full"
            />
          </motion.a>
          <motion.a
            href={`https://github.com/${USER}`}
            target="_blank"
            rel="noreferrer"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="glass rounded-2xl p-3 transition hover:scale-[1.01]"
          >
            <img
              src={`https://github-readme-streak-stats.herokuapp.com/?user=${USER}&hide_border=true&theme=${streakTheme}`}
              alt={`${USER} GitHub streak`}
              loading="lazy"
              className="w-full"
            />
          </motion.a>
        </div>
      </div>
    </section>
  );
}