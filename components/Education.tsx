import { GraduationCap, MapPin } from "lucide-react";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { education } from "@/lib/data";

export default function Education() {
  return (
    <section id="education" className="relative py-24 sm:py-32">
      <div className="section-shell">
        <Reveal>
          <SectionHeading
            eyebrow="Education"
            index="05"
            title={
              <>
                An academic foundation
                <br />
                <span className="text-serif-italic">for intelligent systems.</span>
              </>
            }
            align="center"
            description="Pursuing Computer Science and Engineering with a focus on AI, machine learning and modern web technologies."
          />
        </Reveal>

        <Reveal className="mx-auto mt-14 max-w-4xl" delay={100}>
          <article className="surface relative overflow-hidden rounded-[1.75rem]">
            <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/60 to-transparent" />
            <div aria-hidden="true" className="absolute -right-20 -top-20 h-56 w-56 rounded-full bg-accent/[0.08] blur-3xl" />

            <div className="relative grid gap-8 p-7 sm:p-10 md:grid-cols-[0.62fr_1fr] md:items-center">
              <div className="md:border-r md:border-white/[0.07] md:pr-10">
                <p className="text-[10px] uppercase tracking-[0.26em] text-white/40">Batch</p>
                <p className="mt-3 font-display text-[3.2rem] leading-none text-cream sm:text-[4rem]">2025–29</p>
                <div className="mt-4 flex items-center gap-2 text-[11px] uppercase tracking-[0.14em] text-accent">
                  <GraduationCap className="h-4 w-4" />
                  B.E. CSE
                </div>
              </div>

              <div>
                <h3 className="font-display text-[1.9rem] leading-tight text-cream sm:text-[2.3rem]">
                  {education.degree}
                </h3>
                <p className="mt-2 text-[15px] font-medium text-accent-soft">{education.field}</p>
                <p className="mt-3 text-[14px] leading-6 text-[#b0aca5]">{education.college}</p>
                <p className="mt-3 inline-flex items-center gap-2 text-[11.5px] uppercase tracking-[0.14em] text-white/40">
                  <MapPin className="h-3.5 w-3.5 text-accent" />
                  {education.location}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {["Artificial Intelligence", "Machine Learning", "Generative AI", "Frontend"].map((tag) => (
                    <span key={tag} className="chip">{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  );
}
