import {
  ArrowUpRight,
  Github,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Twitter,
  type LucideIcon
} from "lucide-react";
import Reveal from "@/components/Reveal";
import { personalInfo, socialLinks } from "@/lib/data";

const socialIconMap: Record<string, LucideIcon> = {
  linkedin: Linkedin,
  github: Github,
  instagram: Instagram,
  x: Twitter
};

const contactCards = [
  {
    id: "email",
    label: "Email",
    value: personalInfo.email,
    href: `mailto:${personalInfo.email}`,
    icon: Mail
  },
  {
    id: "phone",
    label: "Phone",
    value: personalInfo.phone,
    href: `tel:${personalInfo.phone}`,
    icon: Phone
  },
  {
    id: "location",
    label: "Location",
    value: personalInfo.location,
    href: null,
    icon: MapPin
  }
];

export default function Contact() {
  const externalProfiles = socialLinks.filter((link) => link.external);

  return (
    <section id="contact" className="relative py-24 sm:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-24 h-[28rem] w-[28rem] -translate-x-1/2 rounded-full bg-accent/[0.07] blur-[130px]" />

      <div className="section-shell relative">
        <Reveal className="text-center">
          <p className="eyebrow justify-center">Contact Me</p>
          <h2 className="balance mx-auto mt-6 max-w-5xl font-display text-[2.8rem] leading-[0.98] tracking-[-0.02em] text-cream sm:text-[4.6rem] lg:text-[5.6rem]">
            LET&apos;S BUILD SOMETHING
            <br />
            <span className="text-serif-italic">MEANINGFUL.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-[14.5px] leading-7 text-muted">
            Open to internships, collaborations and conversations around AI, machine learning, generative AI and
            frontend development.
          </p>
        </Reveal>

        <Reveal delay={100}>
          <div className="mx-auto mt-9 flex justify-center">
            <a href={`mailto:${personalInfo.email}`} className="btn-accent group">
              Start a Conversation
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </Reveal>

        <div className="mx-auto mt-14 grid max-w-4xl gap-4 sm:grid-cols-3">
          {contactCards.map((card, index) => {
            const Icon = card.icon;
            const inner = (
              <>
                <div className="flex items-center justify-between">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-accent">
                    <Icon className="h-4 w-4" />
                  </span>
                  {card.href ? (
                    <ArrowUpRight className="h-4 w-4 text-white/20 transition group-hover:text-accent" />
                  ) : null}
                </div>
                <p className="mt-6 text-[9px] uppercase tracking-[0.24em] text-white/40">{card.label}</p>
                <p className="mt-2 break-words text-[13.5px] font-medium text-cream">{card.value}</p>
              </>
            );

            const className =
              "surface surface-hover group block h-full rounded-xl p-5 sm:p-6";

            return (
              <Reveal key={card.id} delay={index * 70}>
                {card.href ? (
                  <a href={card.href} className={className}>
                    {inner}
                  </a>
                ) : (
                  <div className={className}>{inner}</div>
                )}
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={120}>
          <div className="mx-auto mt-10 flex max-w-4xl flex-wrap items-center justify-center gap-2.5 border-t border-white/[0.07] pt-8">
            {externalProfiles.map((link) => {
              const Icon = socialIconMap[link.id] ?? Github;

              return (
                <a
                  key={link.id}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit ${link.label}`}
                  className="group inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.02] px-4 py-2.5 text-[10.5px] font-semibold uppercase tracking-[0.12em] text-white/60 transition duration-300 hover:border-accent/40 hover:bg-accent/[0.06] hover:text-accent-soft"
                >
                  <Icon className="h-3.5 w-3.5" />
                  {link.label}
                  <ArrowUpRight className="h-3 w-3 opacity-40 transition group-hover:opacity-100" />
                </a>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
