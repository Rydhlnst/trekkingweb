import { packages } from "./data";
import { PackageCard, SectionHeader, SectionWrapper } from "./primitives";

export function PackageSection() {
  return (
    <SectionWrapper id="paket" className="bg-[var(--surface-1)]">
      <SectionHeader
        eyebrow="Paket"
        title="Paket Trekking Sentul"
        description="Pilihan paket trekking Sentul Bogor untuk pemula, private trip, komunitas, hingga corporate gathering dengan guide lokal."
      />
      <div className="grid gap-6 md:gap-8 lg:grid-cols-3">
        {packages.map((item) => (
          <PackageCard
            key={item.name}
            image={item.image}
            name={item.name}
            description={item.description}
            duration={item.duration}
            difficulty={item.difficulty}
            idealFor={item.idealFor}
            price={item.price}
          />
        ))}
      </div>
    </SectionWrapper>
  );
}
