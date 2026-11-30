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
import SectionHeading from "@/components/SectionHeading";
import { personalInfo, socialLinks } from "@/lib/data";

const socialIconMap: Record<string, LucideIcon> = {
  linkedin: Linkedin,
  github: Github,
  instagram: Instagram,
  x: Twitter
};

type ContactCard = {
  id: string;
  label: string;
  value: string;
  href: string | null;
  icon: LucideIcon;
};

const contactCards: ContactCard[] = [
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
    <section id="contact" className="relative py-24 sm:py-28">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Contact"
          title="Let's connect."
          description="Reach out to discuss AI, machine learning, generative AI, frontend development or new learning opportunities."
          align="center"
        />

        <Reveal className="mx-auto mt-14 max-w-4xl" delay={80}>
          <div className="glass-strong overflow-hidden rounded-[2rem] p-7 sm:p-10">
            <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="font-display text-4xl text-white sm:text-5xl">Open to conversations.</p>
                <p className="mt-4 max-w-xl text-base leading-7 text-slate-300">
                  I&apos;m always interested in learning from new people, sharing ideas and collaborating on
                  AI-powered applications and intelligent digital experiences.
                </p>
              </div>
              <a
                href={`mailto:${personalInfo.email}`}
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-accent-violet to-accent-cyan px-6 py-3 text-sm font-bold text-white shadow-glow transition hover:-translate-y-0.5"
              >
                Say Hello
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>

            <div className="mt-9 grid gap-4 sm:grid-cols-3">
              {contactCards.map((card) => {
                const Icon = card.icon;
                const content = (
                  <>
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                      <Icon className="h-4 w-4 text-accent-cyan" />
                      {card.label}
                    </div>
                    <p className="mt-4 break-words text-sm font-semibold text-white sm:text-base">{card.value}</p>
                    {card.href ? <ArrowUpRight className="absolute right-4 top-4 h-4 w-4 text-slate-500" /> : null}
                  </>
                );

                const className =
                  "relative rounded-2xl border border-white/10 bg-white/5 p-4 transition duration-300 hover:border-white/20 hover:bg-white/10";

                return card.href ? (
                  <a key={card.id} href={card.href} className={className}>
                    {content}
                  </a>
                ) : (
                  <div key={card.id} className={className}>
                    {content}
                  </div>
                );
              })}
            </div>

            <div className="mt-9 flex flex-wrap gap-3 border-t border-white/10 pt-7">
              {externalProfiles.map((link) => {
                const Icon = socialIconMap[link.id] ?? Github;

                return (
                  <a
                    key={link.id}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit ${link.label}`}
                    className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold text-slate-300 transition hover:border-accent-cyan/50 hover:text-white"
                  >
                    <Icon className="h-4 w-4" />
                    {link.label}
                  </a>
                );
              })}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
