import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const jakartaSans = Plus_Jakarta_Sans({
  variable: "--font-jakarta-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://trekkingsentul.example.com"),
  title: "Trekking Sentul Bogor | Private Trip, Guide Lokal & Paket Trekking",
  description:
    "Nikmati pengalaman trekking Sentul bersama guide lokal. Cocok untuk pemula, keluarga, komunitas, hingga corporate gathering. Booking mudah via WhatsApp.",
  keywords: [
    "trekking Sentul",
    "trekking Sentul Bogor",
    "paket trekking Sentul",
    "private trekking Sentul",
    "guide trekking Sentul",
    "wisata alam Sentul",
    "curug Sentul",
    "hiking Sentul",
    "family trekking Sentul",
    "trekking pemula Sentul",
  ],
  openGraph: {
    title: "Trekking Sentul Bogor | Private Trip, Guide Lokal & Paket Trekking",
    description:
      "Nikmati pengalaman trekking Sentul bersama guide lokal. Cocok untuk pemula, keluarga, komunitas, hingga corporate gathering.",
    type: "website",
    locale: "id_ID",
    siteName: "Trekking Sentul",
    images: [
      {
        url: "/images/hero-placeholder.svg",
        width: 1200,
        height: 630,
        alt: "Trekking Sentul Bogor bersama guide lokal",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Trekking Sentul Bogor | Private Trip, Guide Lokal & Paket Trekking",
    description:
      "Trekking Sentul untuk pemula, keluarga, komunitas, hingga corporate gathering. Booking mudah via WhatsApp.",
    images: ["/images/hero-placeholder.svg"],
  },
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${jakartaSans.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
