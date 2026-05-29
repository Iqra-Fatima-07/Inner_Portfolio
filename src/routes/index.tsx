import { createFileRoute } from "@tanstack/react-router";
import { ThemeProvider } from "@/components/portfolio/theme";
import { FlowingMesh } from "@/components/portfolio/FlowingMesh";
import { Nav } from "@/components/portfolio/Nav";
import { Hero } from "@/components/portfolio/Hero";
import { About } from "@/components/portfolio/About";
import { Projects } from "@/components/portfolio/Projects";
import { SkillsGlobe } from "@/components/portfolio/SkillsGlobe";
import { GithubStats } from "@/components/portfolio/GithubStats";
import { Credentials } from "@/components/portfolio/Credentials";
import { Contact } from "@/components/portfolio/Contact";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  return (
    <ThemeProvider>
      <div className="relative min-h-screen text-foreground">
        <FlowingMesh />
        <Nav />
        <main>
          <Hero />
          <About />
          <Projects />
          <SkillsGlobe />
          <GithubStats />
          <Credentials />
          <Contact />
        </main>
      </div>
    </ThemeProvider>
  );
}
