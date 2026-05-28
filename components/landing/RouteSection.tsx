import { routes } from "./data";
import { RouteCard, SectionHeader, SectionWrapper } from "./primitives";

export function RouteSection() {
  return (
    <SectionWrapper id="rute" className="bg-[var(--surface-3)]">
      <SectionHeader
        eyebrow="Route Showcase"
        title="Rute Trekking Populer di Sentul"
        description="Jelajahi rute curug dan jalur hutan di Sentul, Bogor dengan tingkat kesulitan, durasi, dan karakter perjalanan yang jelas."
      />
      <div className="grid gap-6 md:gap-8 lg:grid-cols-2">
        {routes.map((route) => (
          <RouteCard
            key={route.name}
            name={route.name}
            difficulty={route.difficulty}
            duration={route.duration}
            highlight={route.highlight}
            image={route.image}
          />
        ))}
      </div>
    </SectionWrapper>
  );
}
