import { ArrowUpRight, Building2, CalendarDays, Download, GraduationCap, MapPin, Sparkles } from "lucide-react";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { aboutText, personalInfo, resume } from "@/lib/data";

export default function About() {
  return (
    <section id="about" className="relative py-24 sm:py-28">
      <div className="section-shell grid items-center gap-12 lg:grid-cols-[1.08fr_0.92fr]">
        <Reveal>
          <SectionHeading
            eyebrow="About"
            title="Curious mind, practical builder."
            description="A student-focused profile built around learning, experimenting and creating useful AI-powered experiences."
          />
          <p className="mt-8 text-base leading-8 text-slate-300 sm:text-lg">{aboutText}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-bold text-ink transition duration-300 hover:-translate-y-0.5"
            >
              View Projects
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href={resume.href}
              download={resume.download}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm font-bold text-white transition duration-300 hover:border-accent-cyan/50 hover:bg-white/10"
            >
              <Download className="h-4 w-4" />
              Download Resume
            </a>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div className="glass relative rounded-[2rem] p-6 sm:p-8">
            <div className="absolute -right-10 -top-10 h-36 w-36 rounded-full bg-accent-violet/20 blur-3xl" />
            <div className="relative">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-accent-violet to-accent-cyan text-white">
                  <Sparkles className="h-5 w-5" />
                </span>
                <div>
                  <p className="eyebrow">Profile</p>
                  <p className="mt-1 font-display text-3xl text-white">{personalInfo.name}</p>
                </div>
              </div>

              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <GraduationCap className="h-5 w-5 text-accent-violet" />
                  <p className="mt-4 text-xs uppercase tracking-[0.2em] text-slate-500">Degree</p>
                  <p className="mt-1 text-sm font-semibold text-white">{personalInfo.degree}</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <Building2 className="h-5 w-5 text-accent-cyan" />
                  <p className="mt-4 text-xs uppercase tracking-[0.2em] text-slate-500">College</p>
                  <p className="mt-1 text-sm font-semibold text-white">{personalInfo.college}</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <CalendarDays className="h-5 w-5 text-accent-pink" />
                  <p className="mt-4 text-xs uppercase tracking-[0.2em] text-slate-500">Batch</p>
                  <p className="mt-1 text-sm font-semibold text-white">{personalInfo.batch}</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <MapPin className="h-5 w-5 text-accent-violet" />
                  <p className="mt-4 text-xs uppercase tracking-[0.2em] text-slate-500">Location</p>
                  <p className="mt-1 text-sm font-semibold text-white">{personalInfo.location}</p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
