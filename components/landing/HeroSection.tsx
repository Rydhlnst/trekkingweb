"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollAnimation } from "@/components/uilayouts/scroll-animation";
import {
  Carousel,
  Slider,
  SliderContainer,
  SliderNextButton,
  SliderPrevButton,
  useCarousel,
} from "@/components/uilayouts/carousel";

const heroSlides = [
  {
    id: "hero-1",
    src: "/images/gallery-main.svg",
    alt: "Peserta trekking berjalan di jalur alam Sentul Bogor",
  },
  {
    id: "hero-2",
    src: "/images/gallery-1.svg",
    alt: "Pemandangan curug saat trekking di Sentul",
  },
  {
    id: "hero-3",
    src: "/images/gallery-2.svg",
    alt: "Guide lokal mendampingi peserta private trekking Sentul",
  },
  {
    id: "hero-4",
    src: "/images/gallery-3.svg",
    alt: "Rute hutan dan sungai untuk trekking Sentul pemula",
  },
  {
    id: "hero-5",
    src: "/images/gallery-4.svg",
    alt: "Group trip trekking Sentul untuk komunitas dan keluarga",
  },
];

const trustIndicators = ["3+ Rute Populer", "Guide Lokal", "Private & Group Trip"];

function HeroAutoPlay({ paused }: { paused: boolean }) {
  const { emblaApi } = useCarousel();

  useEffect(() => {
    if (!emblaApi || paused) return;
    const timer = setInterval(() => {
      if (emblaApi.canScrollNext()) emblaApi.scrollNext();
      else emblaApi.scrollTo(0);
    }, 4800);
    return () => clearInterval(timer);
  }, [emblaApi, paused]);

  return null;
}

function HeroIndicators() {
  const { scrollSnaps, selectedIndex, onDotButtonClick } = useCarousel();

  return (
    <div className="flex items-center gap-1.5">
      {scrollSnaps.map((_, index) => (
        <button
          key={`hero-dot-${index}`}
          type="button"
          aria-label={`Go to slide ${index + 1}`}
          onClick={() => onDotButtonClick(index)}
          className={`h-2.5 w-2.5 rounded-none ${
            selectedIndex === index ? "bg-white" : "bg-white/45"
          }`}
        />
      ))}
    </div>
  );
}

export function HeroSection() {
  const [isPaused, setIsPaused] = useState(false);

  return (
    <ScrollAnimation as="section" id="home" direction="up" className="bg-[var(--surface-3)]" viewport={{ once: true, amount: 0.2 }}>
      <Carousel
        options={{ align: "start", loop: true }}
        className="relative left-1/2 right-1/2 w-screen max-w-none -translate-x-1/2"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <HeroAutoPlay paused={isPaused} />

        <SliderContainer>
          {heroSlides.map((slide) => (
            <Slider key={slide.id} className="basis-full">
              <div className="relative min-h-[76vh] w-full overflow-hidden rounded-none md:min-h-[82vh]">
                <Image
                  src={slide.src}
                  alt={slide.alt}
                  fill
                  priority={slide.id === "hero-1"}
                  loading={slide.id === "hero-1" ? "eager" : "lazy"}
                  className="object-cover"
                  sizes="(min-width: 1280px) 1280px, 100vw"
                />
                <div className="absolute inset-0 bg-black/30" />
              </div>
            </Slider>
          ))}
        </SliderContainer>

        <div className="pointer-events-none absolute inset-0 z-20">
          <div className="mx-auto flex h-full w-full items-end justify-start px-4 py-8 sm:px-6 md:items-center md:py-12 lg:px-10">
            <div className="pointer-events-auto w-full max-w-xl bg-black/45 p-5 text-left backdrop-blur-[1px] md:max-w-2xl md:p-8 lg:ml-6">
              <p className="text-xs uppercase tracking-[0.2em] text-white/75">Web Trekking Sentul</p>
              <h1 className="mt-4 text-4xl leading-[0.95] tracking-tight text-white md:text-6xl lg:text-7xl">
                Trekking Sentul Bogor dengan Guide Lokal dan Rute yang Aman
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-7 text-white/85 md:text-lg">
                Nikmati private trekking Sentul untuk liburan yang lebih tenang dan berkesan, dengan
                pilihan rute fleksibel untuk pemula, keluarga, komunitas, dan corporate gathering.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <Button asChild className="h-12 rounded-none bg-white px-6 text-sm text-[#101210] hover:bg-white/90">
                  <Link href="#kontak">Booking via WhatsApp</Link>
                </Button>
                <Button asChild variant="outline" className="h-12 rounded-none bg-white/20 px-6 text-sm text-white hover:bg-white/25">
                  <Link href="#paket">Lihat Paket</Link>
                </Button>
              </div>

              <div className="mt-8 grid grid-cols-1 md:grid-cols-3">
                {trustIndicators.map((item) => (
                  <div key={item} className="py-3">
                    <p className="text-sm leading-6 text-white/90">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="absolute right-4 bottom-4 left-4 z-30 flex items-center justify-between md:right-6 md:bottom-6 md:left-6">
          <HeroIndicators />
          <div className="flex items-center gap-1.5">
            <SliderPrevButton
              aria-label="Slide sebelumnya"
              className="inline-flex h-10 w-10 items-center justify-center rounded-none bg-black/45 text-white"
            >
              <ChevronLeft className="size-4" />
            </SliderPrevButton>
            <SliderNextButton
              aria-label="Slide berikutnya"
              className="inline-flex h-10 w-10 items-center justify-center rounded-none bg-black/45 text-white"
            >
              <ChevronRight className="size-4" />
            </SliderNextButton>
          </div>
        </div>
      </Carousel>
    </ScrollAnimation>
  );
}
