"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  ArrowDownRight,
  ArrowUpRight,
  Download,
  Github,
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
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setRoleIndex((index) => (index + 1) % heroRoles.length);
    }, 2400);

    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) {
      return;
    }

    const canParallax = window.matchMedia(
      "(hover: hover) and (pointer: fine) and (min-width: 768px) and (prefers-reduced-motion: no-preference)"
    ).matches;

    if (!canParallax) {
      return;
    }

    let frame = 0;

    const onMove = (event: MouseEvent) => {
      if (frame) {
        window.cancelAnimationFrame(frame);
      }

      frame = window.requestAnimationFrame(() => {
        const x = event.clientX / window.innerWidth - 0.5;
        const y = event.clientY / window.innerHeight - 0.5;
        stage.style.transform = `translate3d(${(x * 18).toFixed(2)}px, ${(y * 18).toFixed(2)}px, 0)`;
      });
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", onMove);
      if (frame) {
        window.cancelAnimationFrame(frame);
      }
    };
  }, []);

  const externalProfiles = socialLinks.filter((link) => link.external);

  return (
    <section id="home" className="relative overflow-hidden pb-20 pt-32 sm:pb-24 sm:pt-36 lg:pt-40">
      <div aria-hidden="true" className="grid-lines pointer-events-none absolute inset-x-0 top-0 h-[52rem]" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-10%] top-24 h-[34rem] w-[34rem] rounded-full bg-accent/[0.09] blur-[150px]"
      />

      <div className="section-shell relative grid grid-cols-1 items-center gap-16 lg:grid-cols-[1.08fr_0.92fr] lg:gap-10">
        <div className="relative z-10 w-full min-w-0">
          <div
            className="inline-flex animate-fade-up items-center gap-2.5 rounded-full border border-accent/25 bg-accent/[0.07] px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.24em] text-accent-soft"
            style={{ animationDelay: "60ms" }}
          >
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-70" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
            </span>
            {heroContent.kicker}
          </div>

          <h1
            className="mt-7 animate-fade-up text-cream"
            style={{ animationDelay: "140ms" }}
          >
            <span className="block text-[13px] font-medium uppercase tracking-[0.4em] text-white/40 sm:text-sm">
              Hi, I&apos;m
            </span>
            <span className="mt-3 block font-display text-[4.6rem] leading-[0.82] tracking-[-0.02em] sm:text-[7rem] lg:text-[8.4rem]">
              ASHWIN<span className="text-accent">.</span>
            </span>
          </h1>

          <div
            className="mt-7 flex animate-fade-up items-center gap-3"
            style={{ animationDelay: "220ms" }}
          >
            <span className="h-px w-10 bg-accent/70" />
            <p key={heroRoles[roleIndex]} className="animate-fade-up font-display text-xl italic text-accent-soft sm:text-2xl">
              {heroRoles[roleIndex]}
            </p>
          </div>

          <p
            className="balance mt-5 max-w-xl animate-fade-up text-[1.55rem] leading-[1.18] text-cream sm:text-[2rem]"
            style={{ animationDelay: "280ms" }}
          >
            Exploring Artificial Intelligence, Machine Learning &amp; <span className="text-serif-italic">Generative AI.</span>
          </p>

          <p
            className="mt-6 max-w-xl animate-fade-up text-[14.5px] leading-7 text-muted sm:text-[15.5px]"
            style={{ animationDelay: "360ms" }}
          >
            {heroContent.subtitle}
          </p>

          <div
            className="mt-9 flex animate-fade-up flex-wrap items-center gap-3"
            style={{ animationDelay: "440ms" }}
          >
            <a href="#projects" className="btn-accent group">
              View My Work
              <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>
            <a href="#contact" className="btn-ghost group">
              Get In Touch
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>

          <div
            className="mt-9 flex animate-fade-up flex-wrap items-center gap-x-6 gap-y-3 text-[11px] uppercase tracking-[0.16em] text-white/40"
            style={{ animationDelay: "520ms" }}
          >
            <a href={resume.href} download={resume.download} className="inline-flex items-center gap-2 transition hover:text-accent">
              <Download className="h-3.5 w-3.5" />
              Download Resume
            </a>
            <span className="inline-flex items-center gap-2">
              <MapPin className="h-3.5 w-3.5 text-accent" />
              {personalInfo.location}
            </span>
            <div className="flex items-center gap-2" aria-label="Social profiles">
              {externalProfiles.map((link) => {
                const Icon = socialIconMap[link.id as keyof typeof socialIconMap] ?? Github;
                return (
                  <a
                    key={link.id}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit ${link.label}`}
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 text-white/50 transition duration-300 hover:border-accent/50 hover:text-accent"
                  >
                    <Icon className="h-3.5 w-3.5" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        <div ref={stageRef} className="relative mx-auto w-full min-w-0 max-w-[26rem] transition-transform duration-300 ease-out">
          <div
            aria-hidden="true"
            className="absolute inset-x-4 -top-4 bottom-6 rounded-[3rem] border border-accent/20"
            style={{ transform: "rotate(-4deg)" }}
          />
          <div
            aria-hidden="true"
            className="absolute -inset-8 animate-pulse-glow rounded-[4rem] bg-accent/20 blur-[80px]"
          />

          <div className="relative animate-fade-up" style={{ animationDelay: "320ms" }}>
            <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-card p-2.5 shadow-portrait">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[1.55rem] bg-panel">
                <Image
                  src={profileImage.src}
                  alt={profileImage.alt}
                  fill
                  priority
                  sizes="(max-width: 768px) 88vw, 420px"
                  className="object-cover object-[center_18%] transition-transform duration-[1200ms] ease-out hover:scale-[1.03]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-canvas/80 via-canvas/5 to-transparent" />
                <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/10" />

                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3">
                  <div>
                    <p className="text-[9px] font-semibold uppercase tracking-[0.28em] text-accent">Portfolio 2026</p>
                    <p className="mt-1 font-display text-2xl leading-none text-cream">Ashwin</p>
                  </div>
                  <span className="rounded-full border border-white/20 bg-canvas/50 px-3 py-1.5 text-[9px] uppercase tracking-[0.16em] text-white/70 backdrop-blur">
                    {personalInfo.batch}
                  </span>
                </div>
              </div>
            </div>

            <div className="absolute left-0 top-8 flex items-center gap-2 rounded-full border border-accent/30 bg-canvas/80 px-3.5 py-2 text-[9px] font-semibold uppercase tracking-[0.18em] text-accent-soft shadow-lift backdrop-blur sm:-left-8">
              <Sparkles className="h-3 w-3" />
              {heroContent.floatingLabel}
            </div>

            <div className="absolute -right-3 bottom-16 hidden rounded-2xl border border-white/10 bg-canvas/80 px-4 py-3 text-center shadow-lift backdrop-blur sm:block">
              <p className="font-display text-2xl leading-none text-accent">05</p>
              <p className="mt-1 text-[8px] uppercase tracking-[0.2em] text-white/50">AI Projects</p>
            </div>
          </div>

          <div
            aria-hidden="true"
            className="orbit-ring pointer-events-none absolute -inset-4 rounded-[3.4rem] border border-dashed border-white/[0.09] sm:-inset-6"
          >
            <span className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent shadow-[0_0_16px_rgba(255,117,72,0.9)]" />
          </div>
        </div>
      </div>
    </section>
  );
}
