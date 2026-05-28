"use client";

import Link from "next/link";
import { IoLogoWhatsapp } from "@react-icons/all-files/io/IoLogoWhatsapp";
import { ScrollAnimation } from "@/components/uilayouts/scroll-animation";

const whatsappNumber = "6285814073172";
const whatsappMessage =
  "Halo tim Trekking Sentul, saya ingin tanya tentang paket trekking (rute, jadwal, dan harga). Bisa dibantu informasinya?";

export function WhatsAppFloat() {
  const href = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <ScrollAnimation as="div" direction="up" delay={0.2} className="fixed right-5 bottom-5 z-[70] md:right-8 md:bottom-8">
      <Link
        href={href}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat WhatsApp Trekking Sentul"
        className="inline-flex h-14 w-14 items-center justify-center bg-[#2f4a35] text-white shadow-[0_8px_20px_rgba(18,26,18,0.25)] transition hover:bg-[#263f2d] rounded-none"
      >
        <IoLogoWhatsapp className="size-8" />
      </Link>
    </ScrollAnimation>
  );
}
