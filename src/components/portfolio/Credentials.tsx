import { ExternalLink } from "lucide-react";
import { CERTS_URL } from "./data";

export function Credentials() {
  return (
    <section id="credentials" className="relative px-4 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">/credentials</p>
          <h2 className="mt-2 text-4xl font-bold tracking-tight sm:text-5xl">
            <span className="text-gradient">Certifications</span>
          </h2>
        </div>

        <div className="flex justify-center">
          <a
            href={CERTS_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[rgb(var(--neon-1))] to-[rgb(var(--neon-2))] px-5 py-3 text-sm font-medium text-white shadow-[0_14px_40px_-14px_rgba(168,85,247,0.7)] transition hover:scale-[1.03]"
          >
            View All Certificates <ExternalLink size={14} />
          </a>
        </div>
      </div>
    </section>
  );
}