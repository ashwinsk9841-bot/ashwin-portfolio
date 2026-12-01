import { BrainCircuit, Code2, Database, LayoutTemplate, Server, type LucideIcon } from "lucide-react";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import TiltCard from "@/components/TiltCard";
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
    <section id="skills" className="relative py-24 sm:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-0 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="section-shell">
        <Reveal>
          <SectionHeading
            eyebrow="What I Explore"
            index="02"
            title={
              <>
                A toolkit for building
                <br />
                <span className="text-serif-italic">intelligent products.</span>
              </>
            }
            description="Programming, frontend craft, backend APIs, AI workflows and the tools that bring ideas into production."
          />
        </Reveal>

        <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, index) => {
            const Icon = iconMap[group.icon];
            const featured = group.icon === "brain";

            return (
              <Reveal
                key={group.title}
                delay={index * 80}
                className={featured ? "md:col-span-2" : ""}
              >
                <TiltCard intensity={5} className="h-full">
                  <article className="surface surface-hover group relative h-full overflow-hidden rounded-2xl p-6 sm:p-7">
                    <div
                      aria-hidden="true"
                      className="absolute left-0 top-0 h-px w-0 bg-gradient-to-r from-accent to-transparent transition-all duration-500 group-hover:w-full"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute -right-12 -top-12 h-32 w-32 rounded-full bg-accent/[0.07] opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
                    />

                    <div className="relative flex items-start justify-between">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-accent transition duration-500 group-hover:border-accent/40 group-hover:bg-accent/10">
                        <Icon className="h-5 w-5" />
                      </span>
                      <div className="text-right">
                        <span className="font-display text-2xl leading-none text-white/20 transition group-hover:text-accent/40">
                          0{index + 1}
                        </span>
                        <p className="mt-1 text-[9px] uppercase tracking-[0.2em] text-white/25">{group.items.length} skills</p>
                      </div>
                    </div>

                    <h3 className="relative mt-6 min-h-[3.1rem] text-[19px] font-bold uppercase leading-[1.15] tracking-[0.075em] text-accent-soft transition duration-300 group-hover:text-accent group-hover:drop-shadow-[0_0_10px_rgba(255,117,72,0.28)] sm:min-h-0 sm:text-[24px] sm:font-extrabold sm:tracking-[0.08em]">
                      {group.title}
                    </h3>

                    <div className="relative mt-5 flex flex-wrap gap-2">
                      {group.items.map((item) => (
                        <span
                          key={item}
                          className="rounded-full border border-white/[0.08] bg-white/[0.025] px-3 py-1.5 text-[11.5px] text-[#b9b5ae] transition duration-300 group-hover:border-white/[0.14] group-hover:text-cream"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </article>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
