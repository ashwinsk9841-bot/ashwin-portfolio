"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import {
  ArrowDown,
  Download,
  Github,
  GraduationCap,
  Instagram,
  Linkedin,
  MapPin,
  Sparkles,
  Twitter
} from "lucide-react";
import { heroContent, heroRoles, personalInfo, profileImage, resume, socialLinks } from "@/lib/data";

const socialIconMap = {
  linkedin: Linkedin,
  github: Github,
  instagram: Instagram,
  x: Twitter
};

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setRoleIndex((index) => (index + 1) % heroRoles.length);
    }, 2200);

    return () => window.clearInterval(interval);
  }, []);

  const externalProfiles = socialLinks.filter((link) => link.external);

  return (
    <section id="home" className="relative overflow-hidden pb-24 pt-32 sm:pb-28 sm:pt-40">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-52 top-20 h-96 w-96 rounded-full bg-accent-violet/20 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-72 h-96 w-96 rounded-full bg-accent-cyan/10 blur-[130px]"
      />

      <div className="section-shell relative grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-slate-300">
            <Sparkles className="h-4 w-4 text-accent-cyan" />
            {heroContent.kicker}
          </div>

          <h1 className="mt-7 font-display text-[3.3rem] leading-[0.94] tracking-tight text-white sm:text-6xl lg:text-7xl">
            Exploring <span className="gradient-text">AI, Machine Learning</span>{" "}
            <span className="text-slate-400">&amp;</span> <span className="gradient-text">Generative AI</span>
          </h1>

          <p className="mt-6 text-lg font-medium text-slate-300">
            I&apos;m{" "}
            <span key={heroRoles[roleIndex]} className="inline-block animate-fade-up gradient-text">
              {heroRoles[roleIndex]}
            </span>
          </p>

          <p className="mt-5 max-w-2xl text-base leading-7 text-slate-400 sm:text-lg">{heroContent.subtitle}</p>

          <div className="mt-9 flex flex-wrap gap-4">
            <a
              href={resume.href}
              download={resume.download}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-accent-violet to-accent-cyan px-6 py-3 text-sm font-bold uppercase tracking-[0.14em] text-white shadow-glow transition duration-300 hover:-translate-y-0.5 hover:shadow-lift"
            >
              <Download className="h-4 w-4" />
              Download Resume
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-bold text-white transition duration-300 hover:-translate-y-0.5 hover:border-accent-cyan/50 hover:bg-white/10"
            >
              Contact Me
              <ArrowDown className="h-4 w-4" />
            </a>
          </div>

          <div className="mt-9 flex flex-wrap gap-3 text-sm text-slate-300">
            <span className="glass inline-flex items-center gap-2 rounded-full px-4 py-2">
              <GraduationCap className="h-4 w-4 text-accent-violet" />
              {personalInfo.degree}
            </span>
            <span className="glass inline-flex items-center gap-2 rounded-full px-4 py-2">
              <MapPin className="h-4 w-4 text-accent-cyan" />
              {personalInfo.location}
            </span>
            <span className="glass inline-flex items-center rounded-full px-4 py-2">{personalInfo.batch}</span>
          </div>

          <div className="mt-8 flex items-center gap-3" aria-label="Social profiles">
            {externalProfiles.map((link) => {
              const Icon = socialIconMap[link.id as keyof typeof socialIconMap] ?? Github;

              return (
                <a
                  key={link.id}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit ${link.label}`}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-300 transition duration-300 hover:-translate-y-0.5 hover:border-accent-cyan/50 hover:text-white"
                >
                  <Icon className="h-4 w-4" />
                </a>
              );
            })}
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-md">
          <div
            aria-hidden="true"
            className="absolute -inset-6 rounded-[3rem] bg-gradient-to-br from-accent-violet/25 via-transparent to-accent-cyan/20 blur-2xl"
          />
          <div
            aria-hidden="true"
            className="absolute left-1/2 top-1/2 h-[26rem] w-[26rem] -translate-x-1/2 -translate-y-1/2 animate-orbit rounded-full border border-white/10"
          >
            <span className="absolute -top-1 left-1/2 h-2 w-2 rounded-full bg-accent-cyan shadow-[0_0_18px_rgba(34,211,238,0.9)]" />
          </div>

          <div className="glass relative overflow-hidden rounded-[2rem] p-3 shadow-lift">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem] bg-gradient-to-br from-violet-500/20 via-slate-900 to-cyan-500/10">
              <Image
                src={profileImage.src}
                alt={profileImage.alt}
                fill
                priority
                sizes="(max-width: 768px) 90vw, 480px"
                className="object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5">
                <p className="font-display text-3xl text-white">{personalInfo.name}</p>
                <p className="text-sm text-slate-300">{personalInfo.batch}</p>
              </div>
            </div>
          </div>

          <div className="glass absolute -bottom-5 -left-4 hidden rounded-2xl px-4 py-3 text-sm font-semibold text-white sm:block">
            B.E. CSE
          </div>
          <div className="glass absolute -right-3 top-10 hidden rounded-2xl px-4 py-3 text-sm font-semibold text-white sm:block">
            AI · ML · GenAI
          </div>
        </div>
      </div>
    </section>
  );
}
