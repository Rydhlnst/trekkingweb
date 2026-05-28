import { testimonials } from "./data";
import { SectionHeader, SectionWrapper } from "./primitives";

export function Testimonials() {
  return (
    <SectionWrapper className="bg-[var(--surface-1)]">
      <SectionHeader
        eyebrow="Testimonials"
        title="Apa kata peserta setelah trekking bersama kami."
      />
      <div className="grid gap-6 md:gap-8 lg:grid-cols-3">
        {testimonials.map((item) => (
          <article key={item.name} className="flex h-full flex-col bg-[#f0ede6] p-6 shadow-[0_6px_20px_rgba(25,35,24,0.04)] md:p-8">
            <p className="text-base leading-7 text-[var(--foreground)] md:text-lg">&ldquo;{item.quote}&rdquo;</p>
            <div className="mt-8 pt-4">
              <p className="text-sm text-[var(--foreground)]">{item.name}</p>
              <p className="text-sm text-[var(--muted)]">{item.role}</p>
            </div>
          </article>
        ))}
      </div>
    </SectionWrapper>
  );
}
