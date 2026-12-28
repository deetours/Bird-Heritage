"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ROOMS, SITE } from "@/app/lib/config";
import {
  EXPERIENCES,
  FAQ_ITEMS,
  GUESTBOOK_QUOTES,
  HERO_COPY,
  REACH_COPY,
  ROOMS_COPY,
  SKETCHBOOK_PLATES,
  TRUST_STRIP,
} from "@/app/lib/content";
import { inr } from "@/app/lib/format";
import { EnquirySheet } from "../enquiry/EnquirySheet";
import { BirdMark, Icon, WhatsAppGlyph } from "../icons";
import { PhotoFrame, RouteMap } from "../plates";
import { Accordion } from "../ui/Accordion";
import { Button } from "../ui/Button";
import { SectionHead } from "../ui/Misc";
import { Reveal } from "../ui/Reveal";
import { StudioPill } from "./StudioPill";

export function GuestSite() {
  const [sheetOpen, setSheetOpen] = useState(false);
  const [selectedRoom, setSelectedRoom] = useState<"deodar" | "meadow" | "loft">("meadow");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const layer1Ref = useRef<SVGGElement>(null);
  const layer2Ref = useRef<SVGGElement>(null);
  const layer3Ref = useRef<SVGGElement>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    let rafId = 0;
    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        const y = Math.min(window.scrollY, 900);
        if (layer1Ref.current) {
          layer1Ref.current.style.transform = `translate3d(0, ${y * 0.12}px, 0)`;
        }
        if (layer2Ref.current) {
          layer2Ref.current.style.transform = `translate3d(0, ${y * 0.28}px, 0)`;
        }
        if (layer3Ref.current) {
          layer3Ref.current.style.transform = `translate3d(0, ${y * 0.5}px, 0)`;
        }
        rafId = 0;
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  function openEnquiry(roomId: "deodar" | "meadow" | "loft" = "meadow") {
    setSelectedRoom(roomId);
    setSheetOpen(true);
  }

  return (
    <div className="min-h-screen bg-paper text-ink pb-24 sm:pb-0">
      {/* Persistent Demo Ribbon */}
      <div className="bg-pine-950 px-4 py-1.5 text-center font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.14em] text-gold-400">
        {SITE.demoRibbon}
      </div>

      {/* Sticky Header */}
      <header className="sticky top-0 z-30 border-b hairline bg-paper">
        <div className="mx-auto flex max-w-site items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <a
            href="#top"
            className="flex items-center gap-2.5 text-pine-800 hover:text-terra-700 transition-colors"
          >
            <BirdMark className="h-7 w-7 text-pine-800" />
            <div>
              <span className="block font-display text-base font-medium leading-none text-ink">
                {SITE.name}
              </span>
              <span className="mt-0.5 block font-mono text-[9px] uppercase tracking-[0.16em] text-ink-soft">
                SAINJ VALLEY
              </span>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav aria-label="मुख्य नेविगेशन" className="hidden md:flex items-center gap-6 text-sm font-medium text-ink-soft">
            <a href="#rooms" className="hover:text-terra-700 transition-colors">
              ठहरना
            </a>
            <a href="#experiences" className="hover:text-terra-700 transition-colors">
              अनुभव
            </a>
            <a href="#reach" className="hover:text-terra-700 transition-colors">
              पहुँचना
            </a>
            <a href="#faq" className="hover:text-terra-700 transition-colors">
              सवाल-जवाब
            </a>
            <StudioPill inline />
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label={mobileMenuOpen ? "मेनू बंद करें" : "मेनू खोलें"}
            aria-expanded={mobileMenuOpen}
            className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-control border hairline bg-paper-light text-ink md:hidden cursor-pointer"
          >
            <Icon name={mobileMenuOpen ? "x" : "menu"} className="w-5 h-5" />
          </button>
        </div>

        {/* Mobile Nav Drawer */}
        {mobileMenuOpen ? (
          <nav
            aria-label="मोबाइल मेनू"
            className="border-t hairline bg-paper-light px-4 py-3 flex flex-col gap-1 md:hidden"
          >
            {[
              { href: "#rooms", label: "ठहरना (कमरे)" },
              { href: "#experiences", label: "अनुभव" },
              { href: "#reach", label: "पहुँचना" },
              { href: "#faq", label: "सवाल-जवाब" },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex min-h-[44px] items-center rounded-control px-3 text-sm font-medium text-ink hover:bg-paper-deep"
              >
                {item.label}
              </a>
            ))}
            <Link
              href="/studio"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-1 flex min-h-[44px] items-center justify-between rounded-control bg-pine-950 px-3 text-sm font-medium text-gold-400"
            >
              <span>{SITE.studioName} (Owner Demo)</span>
              <Icon name="chevron-right" className="w-4 h-4" />
            </Link>
          </nav>
        ) : null}
      </header>

      {/* HERO (Asymmetric editorial split + 3-layer SVG dawn parallax) */}
      <section
        id="top"
        className="relative overflow-hidden bg-pine-900 text-paper"
      >
        {/* 3-Layer Dawn SVG + Mist */}
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <svg
            viewBox="0 0 1200 600"
            preserveAspectRatio="xMidYMid slice"
            className="h-full w-full"
          >
            <rect width="1200" height="600" fill="#163022" />
            <circle cx="960" cy="130" r="64" fill="#E7BC63" opacity="0.22" />
            <circle cx="960" cy="130" r="34" fill="#E7BC63" opacity="0.72" />
            <g ref={layer1Ref}>
              <path
                d="M0 360 L190 250 L410 325 L680 215 L930 300 L1200 230 L1200 600 L0 600 Z"
                fill="#33566F"
                opacity="0.65"
              />
            </g>
            <g ref={layer2Ref}>
              <path
                d="M0 420 L260 310 L510 385 L790 295 L1040 370 L1200 320 L1200 600 L0 600 Z"
                fill="#1F3D2B"
              />
            </g>
            <g ref={layer3Ref}>
              <path
                d="M0 485 L310 415 L620 465 L920 395 L1200 450 L1200 600 L0 600 Z"
                fill="#10231A"
              />
            </g>
          </svg>
          {/* Dual opposite-phase mist bands */}
          <div className="animate-mist-a absolute inset-x-0 bottom-28 h-12 bg-paper/10 blur-xl" />
          <div className="animate-mist-b absolute inset-x-0 bottom-14 h-10 bg-paper/10 blur-xl" />
        </div>

        <div className="relative z-10 mx-auto max-w-site px-4 py-16 sm:px-6 sm:py-24 lg:py-28">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-gold-400">
              {HERO_COPY.eyebrow}
            </p>
            <h1 className="mt-4 font-hindi text-[42px] sm:text-[60px] font-normal leading-[1.15] text-paper">
              <span className="block">{HERO_COPY.line1}</span>
              <span className="block text-gold-400">{HERO_COPY.line2}</span>
            </h1>
            <p className="mt-5 max-w-xl font-hindi text-base sm:text-lg leading-[1.7] text-paper/85">
              {HERO_COPY.sub}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Button
                variant="wa"
                size="lg"
                onClick={() => openEnquiry("meadow")}
              >
                <WhatsAppGlyph className="w-5 h-5" />
                {HERO_COPY.ctaPrimary}
              </Button>
              <a
                href="#rooms"
                className="inline-flex min-h-[48px] items-center justify-center rounded-control border border-paper/35 px-5 py-3 text-sm font-medium text-paper hover:bg-pine-800 transition-colors"
              >
                {HERO_COPY.ctaSecondary}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST STRIP */}
      <section className="border-b hairline bg-paper-light">
        <div className="mx-auto grid max-w-site grid-cols-2 divide-y sm:grid-cols-4 sm:divide-y-0 sm:divide-x hairline px-4 sm:px-6">
          {TRUST_STRIP.map((item) => (
            <div
              key={item}
              className="flex items-center justify-center gap-2 py-4 px-2 text-center font-hindi text-sm text-ink"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-terra-600 shrink-0" aria-hidden="true" />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ROOMS (ठहरना) */}
      <section id="rooms" className="scroll-mt-20 py-16 sm:py-24">
        <div className="mx-auto max-w-site px-4 sm:px-6">
          <Reveal>
            <SectionHead
              eyebrow={ROOMS_COPY.eyebrow}
              title={ROOMS_COPY.title}
              sub={ROOMS_COPY.sub}
            />
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {ROOMS.map((room, idx) => (
              <Reveal key={room.id} delayMs={idx * 90}>
                <article className="flex h-full flex-col overflow-hidden rounded-card border hairline bg-paper-light shadow-card hover:shadow-lift transition-shadow duration-normal">
                  <div className="p-3 pb-0">
                    <PhotoFrame
                      plateId={room.plateId}
                      photoSlot={room.photoSlot}
                      captionHi={room.captionHi}
                      plateCode={room.plateCode}
                      aspect="4/3"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="font-hindi text-xl font-normal text-ink">
                          {room.nameHi}
                        </h3>
                        <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-soft">
                          {room.nameEn}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-display text-xl font-semibold tabular-nums text-terra-700">
                          {inr(room.rate)}
                        </p>
                        <p className="font-mono text-[10px] text-ink-soft">
                          / रात (नमूना)
                        </p>
                      </div>
                    </div>

                    <div className="mt-3 flex flex-wrap gap-3 border-y hairline py-2.5 text-xs text-ink-soft">
                      <span className="inline-flex items-center gap-1.5">
                        <Icon name="users" className="w-3.5 h-3.5 text-pine-800" />
                        {room.capacity}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Icon name="bed" className="w-3.5 h-3.5 text-pine-800" />
                        {room.bed}
                      </span>
                    </div>

                    <ul className="mt-3.5 flex-1 space-y-1.5 text-sm text-ink-soft">
                      {room.perks.map((perk) => (
                        <li key={perk} className="flex items-start gap-2 font-hindi">
                          <Icon
                            name="check"
                            className="w-4 h-4 text-pine-800 shrink-0 mt-0.5"
                          />
                          <span>{perk}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-5 pt-2">
                      <Button
                        variant="primary"
                        fullWidth
                        onClick={() => openEnquiry(room.id)}
                      >
                        <WhatsAppGlyph className="w-4 h-4" />
                        {ROOMS_COPY.cta}
                      </Button>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <p className="mt-6 font-mono text-xs text-ink-soft">
            * {ROOMS_COPY.sampleNote}
          </p>
        </div>
      </section>

      {/* EXPERIENCES (अनुभव — Pine-900 inverse band) */}
      <section
        id="experiences"
        className="scroll-mt-20 bg-pine-900 py-16 text-paper sm:py-24"
      >
        <div className="mx-auto max-w-site px-4 sm:px-6">
          <Reveal>
            <SectionHead
              eyebrow="FIELD NOTES · अनुभव"
              title="सैंज में दिन कैसे बीतता है"
              sub="यहाँ कोई तय टूर पैकेज नहीं — बस सुबह की धुंध, चूल्हे का खाना और देवदार का सन्नाटा।"
              inverse
            />
          </Reveal>

          <div className="mt-12 space-y-12">
            {EXPERIENCES.map((exp, idx) => {
              const reversed = idx % 2 === 1;
              return (
                <Reveal key={exp.id}>
                  <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
                    <div className={`lg:col-span-6 ${reversed ? "lg:order-2" : ""}`}>
                      <PhotoFrame
                        plateId={exp.plateId}
                        photoSlot={exp.photoSlot}
                        captionHi={exp.captionHi}
                        plateCode={exp.plateCode}
                        aspect="16/10"
                      />
                    </div>
                    <div className={`lg:col-span-6 ${reversed ? "lg:order-1" : ""}`}>
                      <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-gold-400">
                        {exp.tag}
                      </p>
                      <h3 className="mt-2 font-hindi text-2xl sm:text-3xl font-normal text-paper">
                        {exp.title}
                      </h3>
                      <p className="mt-3 font-hindi text-base sm:text-[17px] leading-[1.7] text-paper/80">
                        {exp.body}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* SKETCHBOOK STRIP */}
      <section className="border-b hairline bg-paper-deep py-12 sm:py-16">
        <div className="mx-auto max-w-site px-4 sm:px-6">
          <div className="mb-6 flex items-baseline justify-between gap-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-terra-700">
              SKETCHBOOK · घर और आसपास के दृश्य
            </p>
            <span className="font-mono text-[11px] text-ink-soft">
              {SITE.photosEnabled ? "असली फ़ोटो" : "चित्र प्लेट (फ़ोटो आने पर बदल जाएँगी)"}
            </span>
          </div>
          <div className="flex gap-4 overflow-x-auto pb-3">
            {SKETCHBOOK_PLATES.map((sk) => (
              <div key={sk.id} className="w-[260px] shrink-0 sm:w-[290px]">
                <PhotoFrame
                  plateId={sk.plateId}
                  photoSlot={sk.photoSlot}
                  captionHi={sk.captionHi}
                  plateCode={sk.plateCode}
                  aspect="4/3"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* REACH (पहुँचना) */}
      <section id="reach" className="scroll-mt-20 py-16 sm:py-24">
        <div className="mx-auto max-w-site px-4 sm:px-6">
          <Reveal>
            <SectionHead
              eyebrow={REACH_COPY.eyebrow}
              title={REACH_COPY.title}
              sub={REACH_COPY.sub}
            />
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-7">
              <RouteMap stamp={REACH_COPY.stamp} />
              <div className="mt-5">
                <Button
                  variant="terra"
                  onClick={() => openEnquiry("meadow")}
                >
                  <WhatsAppGlyph className="w-4 h-4" />
                  {REACH_COPY.cta}
                </Button>
              </div>
            </div>

            <div className="space-y-4 lg:col-span-5">
              {REACH_COPY.steps.map((st) => (
                <div
                  key={st.step}
                  className="rounded-card border hairline bg-paper-light p-4 shadow-card"
                >
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-terra-700">
                    {st.step}
                  </p>
                  <h3 className="mt-1 font-hindi text-lg font-normal text-ink">
                    {st.title}
                  </h3>
                  <p className="mt-1 font-hindi text-sm leading-relaxed text-ink-soft">
                    {st.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* GUEST BOOK (SAMPLE) */}
      <section className="border-y hairline bg-paper-light py-16 sm:py-20">
        <div className="mx-auto max-w-site px-4 sm:px-6">
          <SectionHead
            eyebrow="GUEST BOOK · नमूना टिप्पणियाँ"
            title="मेहमानों की डायरी से"
            sub="नीचे दिए गए अनुभव उदाहरण (SAMPLE) हैं — असली साइट पर आपके मेहमानों की सच्ची बातें लगेंगी।"
          />

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
            {GUESTBOOK_QUOTES.map((gb) => (
              <blockquote
                key={gb.id}
                className="flex flex-col justify-between rounded-card border hairline bg-paper p-5 shadow-card"
              >
                <div>
                  <span className="inline-block rounded-full bg-gold-100 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-gold-700">
                    {gb.tag}
                  </span>
                  <p className="mt-3 font-hindi text-base leading-[1.7] text-ink">
                    “{gb.quote}”
                  </p>
                </div>
                <footer className="mt-4 border-t hairline pt-3 text-xs text-ink-soft">
                  <p className="font-semibold text-ink">{gb.author}</p>
                  <p className="mt-0.5 font-mono text-[11px]">{gb.stay}</p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="scroll-mt-20 py-16 sm:py-24">
        <div className="mx-auto max-w-site px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <SectionHead
                eyebrow="FAQ · ज़रूरी बातें"
                title="आने से पहले के सवाल"
                sub="साफ़ और ईमानदार जानकारी, ताकि आने पर कोई उलझन न रहे।"
              />
            </div>
            <div className="lg:col-span-8">
              <Accordion items={FAQ_ITEMS} defaultOpenId="faq-reach" />
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t hairline-inverse bg-pine-950 py-10 text-paper">
        <div className="mx-auto flex max-w-site flex-col gap-6 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div className="flex items-start gap-3">
            <BirdMark className="h-7 w-7 text-gold-400 shrink-0 mt-0.5" />
            <div>
              <p className="font-display text-lg font-medium text-paper">
                {SITE.name}
              </p>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-paper/70">
                {SITE.locationLabel}
              </p>
              <p className="mt-2 font-hindi text-sm text-gold-400">
                {SITE.ownershipLine}
              </p>
            </div>
          </div>

          <div className="flex flex-col items-start gap-2 sm:items-end">
            <p className="font-mono text-[11px] text-paper/70">{SITE.demoRibbon}</p>
            <Link
              href="/studio"
              className="inline-flex min-h-[40px] items-center gap-2 rounded-control border border-gold-400/40 px-3.5 py-1.5 text-xs font-medium text-gold-400 hover:bg-pine-900"
            >
              <span>{SITE.studioName} (मालिक डेमो)</span>
              <Icon name="chevron-right" className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </footer>

      {/* Mobile Sticky Bottom WhatsApp Bar */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t hairline bg-paper-light p-3 shadow-deep sm:hidden">
        <Button
          variant="wa"
          size="md"
          fullWidth
          onClick={() => openEnquiry("meadow")}
        >
          <WhatsAppGlyph className="w-5 h-5" />
          {HERO_COPY.ctaPrimary}
        </Button>
      </div>

      {/* Desktop Floating WhatsApp CTA */}
      <div className="hidden sm:block fixed bottom-6 right-6 z-30">
        <Button
          variant="wa"
          size="lg"
          onClick={() => openEnquiry("meadow")}
          className="shadow-deep"
        >
          <WhatsAppGlyph className="w-5 h-5" />
          {HERO_COPY.ctaPrimary}
        </Button>
      </div>

      {/* Floating Girivah Studio Pill */}
      <StudioPill />

      {/* Enquiry Sheet */}
      <EnquirySheet
        open={sheetOpen}
        onClose={() => setSheetOpen(false)}
        initialRoomId={selectedRoom}
      />
    </div>
  );
}
