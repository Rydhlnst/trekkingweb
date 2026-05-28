import { ImageBlock, SectionHeader, SectionWrapper } from "./primitives";

export function BrandPromiseSection() {
  return (
    <SectionWrapper id="pengalaman" className="bg-[var(--surface-2)]">
      <SectionHeader
        eyebrow="Curated Experience"
        title="Pengalaman Trekking yang Lebih Rapi dan Terarah"
        description="Bukan sekadar jalan ke alam. Setiap trip disusun dengan ritme yang nyaman: jalur curug, trek hutan, udara segar, dan pendampingan guide lokal di area Sentul, Bogor."
      />
      <ImageBlock src="/images/gallery-2.svg" alt="Pengalaman trekking Sentul" ratioClassName="aspect-[16/10]" />
    </SectionWrapper>
  );
}
