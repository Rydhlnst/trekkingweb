import { galleryImages } from "./data";
import { ImageBlock, SectionHeader, SectionWrapper } from "./primitives";

export function GallerySection() {
  const masonryRatios = [
    "aspect-[3/4]",
    "aspect-[4/3]",
    "aspect-[5/4]",
    "aspect-[4/5]",
    "aspect-[1/1]",
    "aspect-[4/3]",
  ];
  const galleryAlts = [
    "Peserta trekking berjalan di jalur alam Sentul Bogor",
    "Pemandangan curug saat trekking di Sentul",
    "Guide lokal mendampingi peserta private trekking Sentul",
    "Rute hutan dan sungai untuk trekking Sentul pemula",
    "Aktivitas family trekking Sentul saat akhir pekan",
    "Group trip trekking Sentul untuk komunitas kantor",
  ];

  return (
    <SectionWrapper className="bg-[var(--surface-2)]">
      <SectionHeader
        eyebrow="Experience Gallery"
        title="Visual perjalanan yang membuat Anda ingin segera berangkat."
        description="Galeri ini menunjukkan suasana jalur, kualitas momen, dan nuansa alam Sentul yang jadi alasan banyak peserta kembali lagi."
      />
      <div className="columns-1 gap-6 md:columns-2 lg:columns-3">
        {galleryImages.map((src, idx) => (
          <div key={`${src}-${idx}`} className="mb-6 break-inside-avoid">
            <ImageBlock
              src={src}
              alt={galleryAlts[idx % galleryAlts.length]}
              ratioClassName={masonryRatios[idx % masonryRatios.length]}
            />
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}
