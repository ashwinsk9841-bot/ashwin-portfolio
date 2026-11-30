import { Building2, CalendarDays, GraduationCap, MapPin } from "lucide-react";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { education } from "@/lib/data";

export default function Education() {
  return (
    <section id="education" className="relative py-24 sm:py-28">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Education"
          title="Academic foundation."
          description="Pursuing Computer Science and Engineering with a focus on AI, machine learning and modern web technologies."
          align="center"
        />

        <Reveal className="mx-auto mt-14 max-w-3xl" delay={80}>
          <article className="glass relative overflow-hidden rounded-[2rem] p-7 sm:p-10">
            <div aria-hidden="true" className="absolute -right-16 -top-16 h-52 w-52 rounded-full bg-accent-cyan/15 blur-3xl" />
            <div className="relative flex flex-col gap-7 sm:flex-row sm:items-start">
              <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-3xl bg-gradient-to-br from-accent-violet to-accent-cyan text-white shadow-glow">
                <GraduationCap className="h-7 w-7" />
              </span>
              <div>
                <p className="eyebrow">{education.duration}</p>
                <h3 className="mt-3 font-display text-3xl text-white sm:text-4xl">{education.degree}</h3>
                <p className="mt-2 text-lg font-semibold text-slate-200">{education.field}</p>
                <p className="mt-2 text-base text-slate-300">{education.college}</p>

                <div className="mt-7 flex flex-wrap gap-3 text-sm text-slate-300">
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2">
                    <CalendarDays className="h-4 w-4 text-accent-cyan" />
                    {education.duration}
                  </span>
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2">
                    <MapPin className="h-4 w-4 text-accent-violet" />
                    {education.location}
                  </span>
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2">
                    <Building2 className="h-4 w-4 text-accent-pink" />
                    Sathyabama Institute of Science and Technology
                  </span>
                </div>
              </div>
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  );
}
