import { featureRows } from "./data";
import { FeatureRow, SectionHeader, SectionWrapper } from "./primitives";

export function WhyChooseUs() {
  return (
    <SectionWrapper className="bg-[var(--surface-3)]">
      <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <SectionHeader
          eyebrow="Why Choose Us"
          title="Kenapa Memilih Trekking Sentul"
          description="Pengalaman alam Sentul yang lebih rapi dan terarah dengan pendampingan guide lokal dan rute yang disesuaikan kemampuan peserta."
          className="mb-0"
        />
        <div className="space-y-1">
          {featureRows.map((item, index) => (
            <FeatureRow key={item} index={index} text={item} />
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
