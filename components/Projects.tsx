import { ArrowUpRight } from "lucide-react";
import ProjectCard from "@/components/ProjectCard";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { projects, socialLinks } from "@/lib/data";

export default function Projects() {
  const githubLink = socialLinks.find((link) => link.id === "github");
  const [featured, ...rest] = projects;

  return (
    <section id="projects" className="relative py-24 sm:py-32">
      <div className="section-shell">
        <Reveal>
          <SectionHeading
            eyebrow="Featured Projects"
            index="04"
            title={
              <>
                Selected work,
                <br />
                <span className="text-serif-italic">built to think.</span>
              </>
            }
            description="AI-powered platforms, debugging assistants, data analysis tools and interactive applications built through hands-on exploration."
          />
        </Reveal>

        <div className="mt-14 space-y-5">
          <Reveal>
            <ProjectCard project={featured} index={0} featured />
          </Reveal>

          <div className="grid gap-5 md:grid-cols-2">
            {rest.map((project, index) => (
              <Reveal key={project.title} delay={index * 80}>
                <ProjectCard project={project} index={index + 1} />
              </Reveal>
            ))}
          </div>
        </div>

        {githubLink ? (
          <Reveal delay={100}>
            <div className="mt-10 flex justify-center">
              <a
                href={githubLink.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/40 transition hover:text-accent"
              >
                Explore more on GitHub
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </Reveal>
        ) : null}
      </div>
    </section>
  );
}
