const items = [
  "Artificial Intelligence",
  "Machine Learning",
  "Generative AI",
  "LLM Systems",
  "AI Agents",
  "RAG",
  "Frontend Development",
  "Intelligent Products"
];

export default function Marquee() {
  const track = [...items, ...items];

  return (
    <div className="relative overflow-hidden border-y border-white/[0.07] bg-panel/40 py-5">
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-canvas to-transparent" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-canvas to-transparent" />
      <div className="marquee-track items-center gap-10">
        {track.map((item, index) => (
          <div key={`${item}-${index}`} className="flex shrink-0 items-center gap-10">
            <span className="text-[11px] font-medium uppercase tracking-[0.28em] text-white/40">{item}</span>
            <span aria-hidden="true" className="text-accent">✦</span>
          </div>
        ))}
      </div>
    </div>
  );
}
