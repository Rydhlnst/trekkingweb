import { SectionWrapper } from "./primitives";

export function LocalSEOSection() {
  return (
    <SectionWrapper className="bg-[var(--surface-4)]">
      <div className="max-w-5xl">
        <h2 className="text-3xl leading-tight tracking-tight text-[var(--foreground)] md:text-5xl">
          Trekking Sentul untuk Pemula, Keluarga, dan Group Trip
        </h2>
        <p className="mt-5 text-base leading-7 text-[var(--muted)] md:text-lg">
          Lokasi Sentul, Bogor sangat dekat dari Jakarta, Depok, Bekasi, Tangerang, dan pusat Kota
          Bogor, sehingga cocok untuk short weekend nature escape. Anda bisa memilih rute curug,
          jalur hutan, atau hiking ringan dengan pendampingan guide lokal. Tersedia opsi private
          trekking maupun group trip untuk keluarga, komunitas, hingga corporate gathering.
        </p>
      </div>
    </SectionWrapper>
  );
}
