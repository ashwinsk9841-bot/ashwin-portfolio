import { BrainCircuit, Code2, Database, LayoutTemplate, Server, type LucideIcon } from "lucide-react";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { skillGroups, type SkillGroup } from "@/lib/data";

const iconMap: Record<SkillGroup["icon"], LucideIcon> = {
  code: Code2,
  layout: LayoutTemplate,
  server: Server,
  brain: BrainCircuit,
  tools: Database
};

export default function Skills() {
  return (
    <section id="skills" className="relative py-24 sm:py-28">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Skills"
          title="Tools I use to explore and build."
          description="A practical toolkit spanning programming, frontend development, backend APIs, AI workflows and deployment."
          align="center"
        />

        <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {skillGroups.map((group, index) => {
            const Icon = iconMap[group.icon];

            return (
              <Reveal key={group.title} delay={index * 80}>
                <article className="glass group relative h-full overflow-hidden rounded-3xl p-6 transition duration-300 hover:-translate-y-2 hover:border-white/20">
                  <div
                    aria-hidden="true"
                    className={`absolute inset-x-0 top-0 h-24 bg-gradient-to-b ${group.gradient}`}
                  />
                  <div className="relative">
                    <div className="flex items-start justify-between">
                      <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/10 text-white">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="font-display text-4xl text-white/10">0{index + 1}</span>
                    </div>
                    <h3 className="mt-7 font-serif text-xl font-semibold text-white">{group.title}</h3>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {group.items.map((item) => (
                        <span
                          key={item}
                          className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-300 transition duration-300 group-hover:border-white/20 group-hover:text-white"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
