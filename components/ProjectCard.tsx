import { ArrowUpRight, ExternalLink, Github } from "lucide-react";
import TiltCard from "@/components/TiltCard";
import type { Project } from "@/lib/data";

type ProjectCardProps = {
  project: Project;
  index: number;
  featured?: boolean;
};

export default function ProjectCard({ project, index, featured = false }: ProjectCardProps) {
  const number = String(index + 1).padStart(2, "0");

  return (
    <TiltCard intensity={featured ? 3 : 5} className="h-full">
      <article
        className={`surface surface-hover group relative flex h-full flex-col overflow-hidden rounded-2xl ${
          featured ? "lg:grid lg:grid-cols-[1.08fr_0.92fr]" : ""
        }`}
      >
        <div
          className={`project-visual relative overflow-hidden ${
            featured ? "h-64 lg:h-full lg:min-h-[26rem]" : "h-48"
          }`}
        >
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-canvas/50"
          />
          <div
            aria-hidden="true"
            className="absolute -right-10 -top-10 h-44 w-44 rounded-full border border-accent/20"
          />
          <div
            aria-hidden="true"
            className="absolute -right-16 -top-16 h-44 w-44 rounded-full border border-white/[0.06]"
          />

          <div className="absolute left-5 top-5 flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_10px_rgba(255,117,72,0.9)]" />
            <span className="text-[9px] font-semibold uppercase tracking-[0.26em] text-white/60">
              Project {number}
            </span>
          </div>

          <span
            aria-hidden="true"
            className="absolute -bottom-5 right-3 font-display text-[8rem] leading-none text-white/[0.06] transition duration-700 group-hover:text-accent/10 sm:text-[10rem]"
          >
            {project.monogram}
          </span>

          <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-4">
            <div className="min-w-0">
              <p className="text-[9px] uppercase tracking-[0.2em] text-accent-soft/90">{project.category}</p>
              <p className="mt-2 truncate font-display text-2xl leading-none text-cream/90">{project.title}</p>
            </div>
            <div
              aria-hidden="true"
              className="hidden w-28 rotate-2 rounded-xl border border-white/10 bg-canvas/60 p-3 backdrop-blur-sm sm:block"
            >
              <div className="flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-accent/80" />
                <span className="h-1.5 w-1.5 rounded-full bg-white/20" />
                <span className="h-1.5 w-1.5 rounded-full bg-white/20" />
              </div>
              <div className="mt-3 h-1 w-14 rounded-full bg-white/20" />
              <div className="mt-2 h-1 w-10 rounded-full bg-white/10" />
              <div className="mt-2 h-1 w-16 rounded-full bg-accent/30" />
            </div>
          </div>

          <div
            aria-hidden="true"
            className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/[0.05] to-transparent transition-transform duration-[1100ms] group-hover:translate-x-full"
          />
        </div>

        <div className={`flex flex-1 flex-col p-6 sm:p-7 ${featured ? "lg:justify-center lg:p-9" : ""}`}>
          <div className="flex items-center justify-between">
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-accent">Case Study</p>
            <span className="font-display text-xl text-white/20">{number}</span>
          </div>

          <h3
            className={`mt-3 font-display leading-[1.05] text-cream transition-colors duration-300 group-hover:text-accent-soft ${
              featured ? "text-[2.2rem] sm:text-[2.6rem]" : "text-[1.65rem]"
            }`}
          >
            {project.title}
          </h3>

          <p className={`mt-4 text-[13.5px] leading-6 text-[#aeaaa3] ${featured ? "sm:text-[14.5px] sm:leading-7" : ""}`}>
            {project.description}
          </p>

          <div className="mt-5 flex flex-wrap gap-1.5">
            {project.tags.slice(0, featured ? 6 : 4).map((tag) => (
              <span key={tag} className="chip !px-2.5 !py-1 !text-[10.5px]">
                {tag}
              </span>
            ))}
          </div>

          <div className="mt-auto flex flex-wrap items-center gap-2.5 border-t border-white/[0.07] pt-5">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${project.title} GitHub repository`}
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-[10.5px] font-semibold uppercase tracking-[0.12em] text-cream transition duration-300 hover:border-accent/50 hover:bg-accent/[0.08]"
            >
              <Github className="h-3.5 w-3.5" />
              GitHub
            </a>
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open live ${project.title} project`}
              className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2 text-[10.5px] font-semibold uppercase tracking-[0.12em] text-canvas transition duration-300 hover:bg-accent-soft"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              Live Project
            </a>
            <ArrowUpRight className="ml-auto h-4 w-4 text-white/20 transition duration-300 group-hover:text-accent" />
          </div>
        </div>
      </article>
    </TiltCard>
  );
}
