import Link from "next/link";
import { CTAButton, SectionWrapper } from "./primitives";

export function FinalCTA() {
  return (
    <SectionWrapper id="kontak" className="bg-[#1f2d22]">
      <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-white/60">Final Call</p>
          <h2 className="mt-4 text-3xl leading-tight tracking-tight text-white md:text-5xl">
            Mulai perjalanan trekking Sentul dengan rute yang lebih aman, rapi, dan terarah.
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-7 text-white/75 md:text-lg">
            Konsultasi singkat dengan tim kami untuk menyesuaikan rute, durasi, dan kebutuhan peserta.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <CTAButton href="https://wa.me/6285814073172" className="bg-[#e6e1d6] text-[#1f2d22] hover:bg-[#dbd5c8]">
              Booking via WhatsApp
            </CTAButton>
            <CTAButton href="mailto:leuwihejotrekking@gmail.com" variant="outline" className="bg-white/20 text-white hover:bg-white/30">
              Konsultasi Paket
            </CTAButton>
          </div>
        </div>
        <div className="bg-white/10 p-6 md:p-8">
          <p className="text-sm text-white/60">Kontak Cepat</p>
          <div className="mt-4 space-y-3 text-base leading-7 text-white md:text-lg">
            <Link href="tel:+6285814073172" className="block pb-2">
              +62 858-1407-3172
            </Link>
            <Link href="mailto:leuwihejotrekking@gmail.com" className="block pb-2">
              leuwihejotrekking@gmail.com
            </Link>
          </div>

          <Link
            href="https://maps.google.com/?q=Sentul,Bogor"
            target="_blank"
            rel="noreferrer"
            className="mt-4 block overflow-hidden rounded-none"
            aria-label="Buka lokasi Sentul di Google Maps"
          >
            <iframe
              title="Peta lokasi Sentul Bogor"
              src="https://maps.google.com/maps?q=Sentul,Bogor&t=&z=12&ie=UTF8&iwloc=&output=embed"
              className="h-44 w-full rounded-none"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </Link>

          <p className="mt-3 text-xs text-white/70">
            Klik peta untuk membuka Google Maps.
          </p>
        </div>
      </div>
    </SectionWrapper>
  );
}
