import { bookingSteps } from "./data";
import { SectionHeader, SectionWrapper } from "./primitives";

export function BookingFlow() {
  return (
    <SectionWrapper className="bg-[var(--surface-4)]">
      <SectionHeader
        eyebrow="Booking Flow"
        title="Cara Booking Trekking Sentul"
        description="Ikuti langkah sederhana ini untuk booking trekking Sentul secara cepat dan jelas."
      />
      <ol className="space-y-3">
        {bookingSteps.map((step, index) => (
          <li key={step} className="grid grid-cols-[48px_1fr] gap-4 bg-[#ebe7dd] p-5 md:grid-cols-[64px_1fr] md:p-6">
            <span className="text-2xl leading-none tracking-tight text-[var(--muted)] md:text-3xl">
              {index + 1}.
            </span>
            <p className="text-base leading-7 text-[var(--foreground)] md:text-lg">{step}</p>
          </li>
        ))}
      </ol>
    </SectionWrapper>
  );
}
