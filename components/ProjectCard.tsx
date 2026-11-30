import { ExternalLink, Github } from "lucide-react";
import type { Project } from "@/lib/data";

type ProjectCardProps = {
  project: Project;
};

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="glass group flex h-full flex-col overflow-hidden rounded-3xl border-white/10 transition duration-300 hover:-translate-y-2 hover:border-white/20 hover:shadow-lift">
      <div className={`relative h-48 overflow-hidden ${project.gradient}`}>
        <div aria-hidden="true" className="absolute inset-0 grid-backdrop opacity-50" />
        <div aria-hidden="true" className="absolute -right-10 -top-12 h-36 w-36 rounded-full bg-white/10 blur-2xl transition duration-500 group-hover:scale-125" />
        <div aria-hidden="true" className="absolute bottom-0 left-1/3 h-28 w-28 rounded-full border border-white/15" />
        <div className="absolute left-5 top-5 flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-white/70" />
          <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-white/70">Project</span>
        </div>
        <div className="absolute inset-x-5 bottom-5 flex items-end justify-between">
          <span className="font-display text-5xl leading-none text-white/80">{project.monogram}</span>
          <div aria-hidden="true" className="hidden h-16 w-24 rotate-3 rounded-2xl border border-white/15 bg-white/10 backdrop-blur sm:block">
            <div className="m-3 h-2 w-10 rounded-full bg-white/30" />
            <div className="m-3 h-2 w-14 rounded-full bg-white/15" />
          </div>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent-cyan">{project.category}</p>
        <h3
          className={`mt-3 bg-gradient-to-r bg-clip-text font-display text-3xl leading-tight text-transparent ${project.accent}`}
        >
          {project.title}
        </h3>
        <p className="mt-4 text-sm leading-7 text-slate-300">{project.description}</p>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-[11px] font-medium text-slate-300"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap gap-3 border-t border-white/10 pt-5">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-bold text-white transition hover:border-accent-violet/50 hover:bg-white/10"
          >
            <Github className="h-4 w-4" />
            GitHub
          </a>
          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-bold text-ink transition hover:bg-accent-cyan"
          >
            <ExternalLink className="h-4 w-4" />
            Live Project
          </a>
        </div>
      </div>
    </article>
  );
}
