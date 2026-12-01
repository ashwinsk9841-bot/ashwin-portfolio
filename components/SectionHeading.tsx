import type { ReactNode } from "react";

type SectionHeadingProps = {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  align?: "left" | "center";
  index?: string;
};

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  index
}: SectionHeadingProps) {
  const centered = align === "center";

  return (
    <div className={centered ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <div className={`flex items-center gap-4 ${centered ? "justify-center" : ""}`}>
        <p className="eyebrow">{eyebrow}</p>
        {index ? (
          <span className="text-[11px] font-medium tracking-[0.24em] text-white/25">{index}</span>
        ) : null}
      </div>
      <h2 className="balance mt-5 font-display text-[2.6rem] leading-[1.02] tracking-[-0.01em] text-cream sm:text-6xl lg:text-[4.2rem]">
        {title}
      </h2>
      {description ? (
        <p className={`mt-5 max-w-xl text-[15px] leading-7 text-muted sm:text-base ${centered ? "mx-auto" : ""}`}>
          {description}
        </p>
      ) : null}
    </div>
  );
}
