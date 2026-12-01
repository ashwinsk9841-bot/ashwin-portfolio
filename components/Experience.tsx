"use client";

import { useEffect, useRef } from "react";
import { ArrowUpRight, CalendarDays, CircleDot } from "lucide-react";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { experiences } from "@/lib/data";

export default function Experience() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const fill = fillRef.current;
    if (!section || !fill) {
      return;
    }

    let frame = 0;

    const update = () => {
      frame = 0;
      const rect = section.getBoundingClientRect();
      const start = window.innerHeight * 0.72;
      const total = rect.height + start * 0.4;
      const travelled = start - rect.top;
      const progress = Math.max(0, Math.min(travelled / total, 1));
      fill.style.height = `${progress * 100}%`;
    };

    const onScroll = () => {
      if (!frame) {
        frame = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) {
        window.cancelAnimationFrame(frame);
      }
    };
  }, []);

  return (
    <section id="experience" className="relative py-24 sm:py-32">
      <div className="section-shell">
        <Reveal>
          <SectionHeading
            eyebrow="Experience"
            index="03"
            title={
              <>
                Learning in public,
                <br />
                <span className="text-serif-italic">shipping in practice.</span>
              </>
            }
            description="Internship, student community and technical chapter involvement focused on machine learning, web development and AI."
          />
        </Reveal>

        <div ref={sectionRef} className="relative mt-14 pl-8 sm:pl-12">
          <div aria-hidden="true" className="absolute bottom-0 left-[3px] top-1 w-px bg-white/[0.08] sm:left-[5px]" />
          <div
            ref={fillRef}
            aria-hidden="true"
            className="absolute left-[3px] top-1 w-px bg-gradient-to-b from-accent-soft via-accent to-accent-deep shadow-[0_0_14px_rgba(255,117,72,0.7)] sm:left-[5px]"
            style={{ height: "0%" }}
          />

          <div className="grid gap-5">
            {experiences.map((experience, index) => {
              const isCurrent = experience.status === "Current";

              return (
                <Reveal key={experience.organization} delay={index * 90}>
                  <div className="group relative">
                    <span className="absolute -left-8 top-7 flex h-[9px] w-[9px] items-center justify-center rounded-full border border-accent/60 bg-canvas sm:-left-12 sm:h-[13px] sm:w-[13px]">
                      <span className={`h-[3px] w-[3px] rounded-full sm:h-1 sm:w-1 ${isCurrent ? "animate-blink bg-accent" : "bg-accent/60"}`} />
                    </span>

                    <article className="surface surface-hover relative overflow-hidden rounded-2xl p-6 sm:p-8">
                      <div aria-hidden="true" className="absolute inset-y-0 left-0 w-px bg-gradient-to-b from-accent/50 via-accent/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                      <div className="flex flex-wrap items-start justify-between gap-4">
                        <div>
                          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-accent-soft">
                            {experience.organization}
                          </p>
                          <h3 className="mt-2.5 font-display text-[1.6rem] leading-tight text-cream sm:text-[1.9rem]">
                            {experience.role}
                          </h3>
                        </div>
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[9px] font-semibold uppercase tracking-[0.18em] ${
                            isCurrent
                              ? "border-accent/30 bg-accent/10 text-accent-soft"
                              : "border-white/10 bg-white/[0.03] text-white/50"
                          }`}
                        >
                          {isCurrent ? <CircleDot className="h-3 w-3" /> : null}
                          {experience.status}
                        </span>
                      </div>

                      <p className="mt-3 inline-flex items-center gap-2 text-[11.5px] tracking-wide text-white/40">
                        <CalendarDays className="h-3.5 w-3.5 text-accent/70" />
                        {experience.duration}
                      </p>

                      <p className="mt-4 max-w-3xl text-[14.5px] leading-7 text-[#b4b0a9]">
                        {experience.description}
                      </p>
                    </article>
                  </div>
                </Reveal>
              );
            })}
          </div>

          <Reveal delay={120}>
            <a
              href="#projects"
              className="group mt-8 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/40 transition hover:text-accent"
            >
              See what I&apos;ve built
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
