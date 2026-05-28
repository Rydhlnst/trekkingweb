import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ScrollAnimation } from "@/components/uilayouts/scroll-animation";

type SectionWrapperProps = {
  id?: string;
  className?: string;
  children: React.ReactNode;
};

export function SectionWrapper({ id, className, children }: SectionWrapperProps) {
  return (
    <ScrollAnimation as="section" id={id} direction="up" className={cn("bg-[var(--surface-1)]", className)}>
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 md:py-28 lg:px-8">{children}</div>
    </ScrollAnimation>
  );
}

type SectionHeaderProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  className?: string;
};

export function SectionHeader({ eyebrow, title, description, className }: SectionHeaderProps) {
  return (
    <ScrollAnimation as="header" direction="up" className={cn("mb-12 md:mb-16", className)}>
      {eyebrow ? <p className="text-xs uppercase tracking-[0.2em] text-[var(--muted)]">{eyebrow}</p> : null}
      <h2 className="mt-3 text-3xl leading-tight tracking-tight text-[var(--foreground)] md:text-5xl">{title}</h2>
      {description ? <p className="mt-4 max-w-3xl text-base leading-7 text-[var(--muted)] md:text-lg">{description}</p> : null}
    </ScrollAnimation>
  );
}

type ImageBlockProps = {
  src: string;
  alt: string;
  ratioClassName: string;
  className?: string;
  priority?: boolean;
};

export function ImageBlock({ src, alt, ratioClassName, className, priority }: ImageBlockProps) {
  return (
    <div
      className={cn("relative overflow-hidden rounded-none bg-[#d7ddd5]", ratioClassName, className)}
      aria-label={alt}
      role="img"
    >
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        loading={priority ? "eager" : "lazy"}
        className="object-cover"
        sizes="(max-width: 1024px) 100vw, 50vw"
      />
    </div>
  );
}

type CTAButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "outline";
  className?: string;
};

export function CTAButton({ href, children, variant = "primary", className }: CTAButtonProps) {
  return (
    <Button
      asChild
      variant="default"
      className={cn(
        "h-12 rounded-none px-6 text-sm font-medium tracking-wide",
        variant === "primary"
          ? "bg-[var(--accent)] text-white hover:bg-[#263f2d]"
          : "bg-[#dfe7dc] text-[var(--foreground)] hover:bg-[#d4dfd1]",
        className
      )}
    >
      <Link href={href}>{children}</Link>
    </Button>
  );
}

type PackageCardProps = {
  image: string;
  name: string;
  description: string;
  duration: string;
  difficulty: string;
  idealFor: string;
  price: string;
};

export function PackageCard({
  image,
  name,
  description,
  duration,
  difficulty,
  idealFor,
  price,
}: PackageCardProps) {
  return (
    <ScrollAnimation as="article" direction="up" className="flex h-fit flex-col bg-[#f0ede6] rounded-none shadow-[0_6px_20px_rgba(25,35,24,0.04)]">
      <ImageBlock
        src={image}
        alt={`Guide lokal mendampingi peserta ${name.toLowerCase()} di jalur trekking Sentul Bogor`}
        ratioClassName="aspect-[4/3]"
      />
      <div className="flex flex-col p-6 md:p-8">
        <h3 className="text-xl leading-snug text-[var(--foreground)] md:text-2xl">{name}</h3>
        <p className="mt-3 text-sm leading-6 text-[var(--muted)]">{description}</p>
        <dl className="mt-6 space-y-2 text-sm leading-6 text-[var(--foreground)]">
          <div className="flex justify-between gap-4 pt-1">
            <dt className="text-[var(--muted)]">Durasi</dt>
            <dd>{duration}</dd>
          </div>
          <div className="flex justify-between gap-4 pt-1">
            <dt className="text-[var(--muted)]">Level</dt>
            <dd>{difficulty}</dd>
          </div>
          <div className="flex justify-between gap-4 pt-1">
            <dt className="text-[var(--muted)]">Ideal untuk</dt>
            <dd className="text-right">{idealFor}</dd>
          </div>
        </dl>
        <p className="mt-6 text-base font-medium text-[var(--foreground)]">{price}</p>
        <CTAButton href="#kontak" className="mt-6 w-full">
          Booking Trekking Sentul
        </CTAButton>
      </div>
    </ScrollAnimation>
  );
}

type RouteCardProps = {
  name: string;
  difficulty: string;
  duration: string;
  highlight: string;
  image: string;
};

export function RouteCard({ name, difficulty, duration, highlight, image }: RouteCardProps) {
  return (
    <ScrollAnimation as="article" direction="up" className="grid gap-6 bg-[#f0ede6] p-4 shadow-[0_6px_20px_rgba(25,35,24,0.04)] md:grid-cols-2 md:p-6">
      <ImageBlock
        src={image}
        alt={`Pemandangan rute ${name} untuk trekking Sentul Bogor`}
        ratioClassName="aspect-[4/3]"
      />
      <div className="flex flex-col justify-between">
        <div>
          <h3 className="text-xl leading-snug text-[var(--foreground)] md:text-2xl">{name}</h3>
          <p className="mt-3 text-sm leading-6 text-[var(--muted)]">{highlight}</p>
        </div>
        <dl className="mt-6 grid grid-cols-2 gap-4 text-sm">
          <div className="pt-1">
            <dt className="text-[var(--muted)]">Difficulty</dt>
            <dd className="mt-1 text-[var(--foreground)]">{difficulty}</dd>
          </div>
          <div className="pt-1">
            <dt className="text-[var(--muted)]">Duration</dt>
            <dd className="mt-1 text-[var(--foreground)]">{duration}</dd>
          </div>
        </dl>
      </div>
    </ScrollAnimation>
  );
}

type FeatureRowProps = {
  index: number;
  text: string;
};

export function FeatureRow({ index, text }: FeatureRowProps) {
  return (
    <div className="flex min-h-14 items-center justify-between py-4">
      <p className="text-base leading-7 text-[var(--foreground)] md:text-lg">{text}</p>
      <span className="text-sm text-[var(--muted)]">0{index + 1}</span>
    </div>
  );
}

export function InlineLinkArrow({ href, label }: { href: string; label: string }) {
  return (
    <Link href={href} className="inline-flex items-center gap-2 text-sm text-[var(--foreground)] hover:opacity-80">
      <span>{label}</span>
      <ArrowRight className="size-4" />
    </Link>
  );
}
