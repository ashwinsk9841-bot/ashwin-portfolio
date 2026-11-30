import { BriefcaseBusiness, CalendarDays, CheckCircle2, CircleDot } from "lucide-react";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { experiences } from "@/lib/data";

export default function Experience() {
  return (
    <section id="experience" className="relative py-24 sm:py-28">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Experience"
          title="Where I'm learning in public."
          description="Internship, student community and technical chapter involvement focused on machine learning, web development and AI."
        />

        <div className="relative mt-14">
          <div aria-hidden="true" className="absolute bottom-6 left-[15px] top-6 w-px bg-gradient-to-b from-accent-violet via-accent-cyan to-transparent sm:left-[19px]" />

          <div className="grid gap-6">
            {experiences.map((experience, index) => {
              const isCurrent = experience.status === "Current";

              return (
                <Reveal key={experience.organization} delay={index * 90}>
                  <article className="glass relative overflow-hidden rounded-3xl p-6 pl-14 sm:p-8 sm:pl-20">
                    <span className="absolute left-3 top-8 flex h-6 w-6 items-center justify-center rounded-full border border-accent-violet/50 bg-ink text-accent-cyan sm:left-4 sm:h-8 sm:w-8">
                      {isCurrent ? <CircleDot className="h-3.5 w-3.5" /> : <CheckCircle2 className="h-3.5 w-3.5" />}
                    </span>

                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <div className="flex items-center gap-2 text-sm font-semibold text-accent-cyan">
                          <BriefcaseBusiness className="h-4 w-4" />
                          {experience.organization}
                        </div>
                        <h3 className="mt-3 font-serif text-2xl font-semibold text-white sm:text-3xl">{experience.role}</h3>
                      </div>
                      <span
                        className={`rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] ${
                          isCurrent
                            ? "border-accent-cyan/30 bg-accent-cyan/10 text-accent-cyan"
                            : "border-white/15 bg-white/5 text-slate-300"
                        }`}
                      >
                        {experience.status}
                      </span>
                    </div>

                    <p className="mt-4 inline-flex items-center gap-2 text-sm text-slate-400">
                      <CalendarDays className="h-4 w-4" />
                      {experience.duration}
                    </p>
                    <p className="mt-4 max-w-3xl text-base leading-7 text-slate-300">{experience.description}</p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
