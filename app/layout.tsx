import type { Metadata, Viewport } from "next";
import {
  Archivo,
  Fraunces,
  IBM_Plex_Mono,
  Tiro_Devanagari_Hindi,
} from "next/font/google";
import "./globals.css";
import { Toaster } from "./components/ui/Toaster";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

const tiro = Tiro_Devanagari_Hindi({
  subsets: ["devanagari", "latin"],
  weight: "400",
  variable: "--font-tiro",
  display: "swap",
});

const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo",
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Bird Heritage Homestay · Sainj Valley, Kullu (Demo Preview)",
  description:
    "काष्ठ-कुणी Field Journal — सैंज घाटी में घर जैसा पहाड़ी ठहराव। Demo preview for Bird Heritage Homestay.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#1F3D2B",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="hi"
      className={`${fraunces.variable} ${tiro.variable} ${archivo.variable} ${plexMono.variable}`}
    >
      <body className="min-h-screen bg-paper font-sans text-ink antialiased">
        <div className="paper-grain" aria-hidden="true" />
        {children}
        <Toaster />
      </body>
    </html>
  );
}
