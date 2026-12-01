import { ArrowUp, Github, Instagram, Linkedin, MapPin, Twitter } from "lucide-react";
import { footerContent, personalInfo, socialLinks } from "@/lib/data";

const footerIconMap = {
  linkedin: Linkedin,
  github: Github,
  instagram: Instagram,
  x: Twitter
};

export default function Footer() {
  const externalProfiles = socialLinks.filter((link) => link.external);

  return (
    <footer className="relative overflow-hidden border-t border-white/[0.07] bg-[#060606] pb-8 pt-16">
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-16 left-1/2 -translate-x-1/2 select-none font-display text-[15rem] leading-none text-white/[0.015] sm:text-[22rem]">
        ASHWIN
      </div>

      <div className="section-shell relative">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div>
            <a href="#home" className="inline-flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-accent/40 bg-accent/10 font-display text-lg leading-none text-accent">
                A
              </span>
              <span className="text-[13px] font-semibold tracking-[0.3em] text-cream">
                ASHWIN<span className="text-accent">.</span>
              </span>
            </a>
            <p className="mt-5 max-w-sm text-[13.5px] leading-7 text-[#8f8b84]">{footerContent.tagline}</p>
            <p className="mt-3 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-white/40">
              <MapPin className="h-3.5 w-3.5 text-accent" />
              {footerContent.location}
            </p>
          </div>

          <div className="flex flex-col gap-6 md:items-end">
            <div className="flex flex-wrap items-center gap-2">
              {externalProfiles.map((link) => {
                const Icon = footerIconMap[link.id as keyof typeof footerIconMap] ?? Github;

                return (
                  <a
                    key={link.id}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit ${link.label}`}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.02] text-white/50 transition duration-300 hover:border-accent/40 hover:text-accent"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                );
              })}
            </div>

            <a
              href={`mailto:${personalInfo.email}`}
              className="text-[12px] tracking-wide text-white/40 transition hover:text-accent"
            >
              {personalInfo.email}
            </a>

            <a
              href="#home"
              aria-label="Back to top"
              className="group inline-flex items-center gap-2 text-[10.5px] font-semibold uppercase tracking-[0.2em] text-white/40 transition hover:text-accent"
            >
              Back to top
              <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 transition duration-300 group-hover:border-accent/50 group-hover:bg-accent/10">
                <ArrowUp className="h-3.5 w-3.5" />
              </span>
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/[0.07] pt-6 sm:flex-row">
          <p className="text-[11px] text-white/30">{footerContent.copyright}</p>
          <p className="text-[10px] uppercase tracking-[0.2em] text-white/20">Designed &amp; built by Ashwin</p>
        </div>
      </div>
    </footer>
  );
}
