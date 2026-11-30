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
    <footer className="relative border-t border-white/10 bg-[#050812]/80 py-12">
      <div className="section-shell">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div>
            <p className="font-display text-4xl tracking-tight text-white">{footerContent.name}</p>
            <p className="mt-3 max-w-xl text-sm leading-7 text-slate-400">{footerContent.tagline}</p>
            <p className="mt-3 inline-flex items-center gap-2 text-sm text-slate-500">
              <MapPin className="h-4 w-4 text-accent-cyan" />
              {footerContent.location}
            </p>
          </div>

          <div className="flex flex-col gap-5 md:items-end">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-slate-300">
              {externalProfiles.map((link, index) => {
                const Icon = footerIconMap[link.id as keyof typeof footerIconMap] ?? Github;

                return (
                  <span key={link.id} className="inline-flex items-center gap-3">
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Visit ${link.label}`}
                      className="inline-flex items-center gap-1.5 transition hover:text-white"
                    >
                      <Icon className="h-4 w-4" />
                      {link.label}
                    </a>
                    {index < externalProfiles.length - 1 ? <span className="text-slate-600">|</span> : null}
                  </span>
                );
              })}
            </div>
            <a
              href={`mailto:${personalInfo.email}`}
              className="text-sm text-slate-400 transition hover:text-accent-cyan"
            >
              {personalInfo.email}
            </a>
            <a
              href="#home"
              aria-label="Back to top"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-300 transition hover:border-accent-cyan/50 hover:text-white"
            >
              <ArrowUp className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-center text-xs text-slate-500">
          {footerContent.copyright}
        </div>
      </div>
    </footer>
  );
}
