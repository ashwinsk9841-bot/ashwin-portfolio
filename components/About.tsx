import { ArrowUpRight, Download, GraduationCap, MapPin, Sparkles } from "lucide-react";
import Reveal from "@/components/Reveal";
import { aboutText, personalInfo, resume } from "@/lib/data";

export default function About() {
  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="section-shell">
        <div className="grid gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20">
          <div>
            <Reveal>
              <div className="flex items-center gap-4">
                <p className="eyebrow">About Me</p>
                <span className="text-[11px] font-medium tracking-[0.24em] text-white/25">01</span>
              </div>
              <h2 className="balance mt-6 font-display text-[2.7rem] leading-[1.02] text-cream sm:text-6xl lg:text-[4rem]">
                Curious Mind.
                <br />
                <span className="text-serif-italic">Continuous Builder.</span>
              </h2>
            </Reveal>

            <Reveal delay={100}>
              <p className="mt-8 max-w-2xl text-[15.5px] leading-[1.9] text-[#c9c5be] sm:text-[16.5px]">
                {aboutText}
              </p>
            </Reveal>

            <Reveal delay={160}>
              <div className="mt-9 flex flex-wrap items-center gap-3">
                <a href="#projects" className="btn-accent group">
                  View Projects
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
                <a href={resume.href} download={resume.download} className="btn-ghost">
                  <Download className="h-4 w-4" />
                  Download Resume
                </a>
              </div>
            </Reveal>

            <Reveal delay={220}>
              <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.06] sm:grid-cols-3">
                {[
                  { value: "05", label: "AI Projects" },
                  { value: "03", label: "Experiences" },
                  { value: "2029", label: "Graduating" }
                ].map((stat) => (
                  <div key={stat.label} className="bg-canvas/80 px-6 py-5">
                    <p className="font-display text-3xl leading-none text-cream">{stat.value}</p>
                    <p className="mt-2 text-[10px] uppercase tracking-[0.22em] text-white/40">{stat.label}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          <Reveal delay={140} className="lg:pt-6">
            <div className="surface relative overflow-hidden rounded-[1.75rem]">
              <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/70 to-transparent" />
              <div aria-hidden="true" className="absolute -right-16 -top-16 h-44 w-44 rounded-full bg-accent/10 blur-3xl" />

              <div className="relative p-7 sm:p-8">
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-accent/25 bg-accent/10 text-accent">
                    <Sparkles className="h-5 w-5" />
                  </span>
                  <span className="text-[10px] uppercase tracking-[0.24em] text-white/30">Profile</span>
                </div>

                <p className="mt-8 font-display text-3xl text-cream">{personalInfo.name}</p>
                <p className="mt-1 text-[12px] uppercase tracking-[0.18em] text-accent-soft">{personalInfo.degree}</p>

                <div className="mt-7 space-y-4 border-t border-white/[0.07] pt-6">
                  <div className="flex items-start gap-3">
                    <GraduationCap className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                    <div>
                      <p className="text-[9px] uppercase tracking-[0.22em] text-white/40">Institution</p>
                      <p className="mt-1 text-[13px] leading-5 text-cream">{personalInfo.college}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                    <div>
                      <p className="text-[9px] uppercase tracking-[0.22em] text-white/40">Location</p>
                      <p className="mt-1 text-[13px] leading-5 text-cream">{personalInfo.location}</p>
                    </div>
                  </div>
                </div>

                <div className="mt-7 flex flex-wrap gap-2">
                  {["AI", "Machine Learning", "Generative AI", "Frontend"].map((tag) => (
                    <span key={tag} className="chip">{tag}</span>
                  ))}
                </div>
              </div>

              <div className="relative border-t border-white/[0.07] bg-white/[0.015] px-7 py-5 sm:px-8">
                <p className="font-display text-lg italic leading-snug text-white/60">
                  &ldquo;Learning in public, building with intent.&rdquo;
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
