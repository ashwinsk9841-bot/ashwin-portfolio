import { ArrowRight } from "lucide-react";
import ProjectCard from "@/components/ProjectCard";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { projects, socialLinks } from "@/lib/data";

export default function Projects() {
  const githubLink = socialLinks.find((link) => link.id === "github");

  return (
    <section id="projects" className="relative py-24 sm:py-28">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Projects"
          title="Selected work."
          description="AI-powered platforms, debugging assistants, data analysis tools and interactive applications built through hands-on exploration."
          align="center"
        />

        <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project, index) => (
            <Reveal key={project.title} delay={index * 70}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>

        {githubLink ? (
          <div className="mt-10 flex justify-center">
            <a
              href={githubLink.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:border-accent-violet/50 hover:bg-white/10"
            >
              Explore more on GitHub
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        ) : null}
      </div>
    </section>
  );
}
