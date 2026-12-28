"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ROOMS, SITE } from "@/app/lib/config";
import {
  EXPERIENCES,
  EXPERIENCES_HEAD,
  FAQ_COPY,
  FAQ_ITEMS,
  FOOTER_COPY,
  GUESTBOOK_COPY,
  GUESTBOOK_QUOTES,
  HERO_COPY,
  NAV_CTA,
  NAV_LINKS,
  PULL_QUOTE,
  REACH_COPY,
  ROOM_DECK_OVERRIDES,
  ROOMS_COPY,
  SKETCHBOOK_COPY,
  SKETCHBOOK_PLATES,
  TRUST_STRIP,
} from "@/app/lib/content";
import { inr } from "@/app/lib/format";
import { EnquirySheet } from "../enquiry/EnquirySheet";
import { BirdMark, Icon, WhatsAppGlyph } from "../icons";
import { HeroArt, PhotoFrame, RouteMap } from "../plates";
import { Accordion } from "../ui/Accordion";
import { Button } from "../ui/Button";
import { Reveal } from "../ui/Reveal";
import { StudioPill } from "./StudioPill";

export function GuestSite() {
  const [sheetOpen, setSheetOpen] = useState(false);
  const [selectedRoom, setSelectedRoom] = useState<"deodar" | "meadow" | "loft">("meadow");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  function openEnquiry(roomId: "deodar" | "meadow" | "loft" = "meadow") {
    setSelectedRoom(roomId);
    setSheetOpen(true);
  }

  const featureRoom = ROOMS[0];
  const featureOverride = ROOM_DECK_OVERRIDES[featureRoom.id];
  const ledgerRooms = ROOMS.slice(1);

  return (
    <div className="min-h-screen bg-paper text-ink pb-24 sm:pb-0">
      {/* Persistent Demo Ribbon */}
      <div className="bg-pine-950 px-4 py-1.5 text-center font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.16em] text-gold-400">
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
              <span className="mt-0.5 block font-mono text-[9.5px] uppercase tracking-[0.16em] text-ink-soft">
                SAINJ VALLEY
              </span>
            </div>
          </a>

          {/* Desktop Nav (Ghost CTA per D1 green budget) */}
          <nav
            aria-label="मुख्य नेविगेशन"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-ink-soft"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-hindi hover:text-terra-700 transition-colors"
              >
                {link.label}
              </a>
            ))}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => openEnquiry("meadow")}
            >
              <WhatsAppGlyph className="w-4 h-4 text-pine-800" />
              <span>{NAV_CTA}</span>
            </Button>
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
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex min-h-[44px] items-center rounded-control px-3 font-hindi text-sm font-medium text-ink hover:bg-paper-deep"
              >
                {item.label}
              </a>
            ))}
            <Link
              href="/studio"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-1 flex min-h-[44px] items-center justify-between rounded-control bg-pine-900 px-3 text-sm font-medium text-gold-400"
            >
              <span>{SITE.studioName} (Owner Demo)</span>
              <Icon name="chevron-right" className="w-4 h-4" />
            </Link>
          </nav>
        ) : null}
      </header>

      {/* HERO (90vh, lower-left editorial text on pine-950 foreground band) */}
      <section
        id="top"
        className="relative flex min-h-[86vh] sm:min-h-[90vh] items-end overflow-hidden bg-pine-950 text-paper"
      >
        <HeroArt />

        <div className="relative z-10 mx-auto w-full max-w-site px-4 pb-12 pt-28 sm:px-6 sm:pb-16 lg:pb-20">
          <div className="max-w-2xl">
            <p
              style={{ animationDelay: "100ms" }}
              className="hero-stagger font-mono text-[10.5px] sm:text-[11px] uppercase tracking-[0.18em] text-gold-400"
            >
              {HERO_COPY.eyebrow}
            </p>
            <h1 className="mt-4 font-hindi text-[clamp(42px,6vw,64px)] font-normal leading-[1.15] text-paper">
              <span
                style={{ animationDelay: "220ms" }}
                className="hero-stagger block"
              >
                {HERO_COPY.line1}
              </span>
              <span
                style={{ animationDelay: "380ms" }}
                className="hero-stagger block text-gold-400"
              >
                {HERO_COPY.line2}
              </span>
            </h1>
            <p
              style={{ animationDelay: "540ms" }}
              className="hero-stagger mt-5 max-w-xl font-hindi text-base sm:text-[17px] leading-[1.7] text-paper/85"
            >
              {HERO_COPY.sub}
            </p>
            <div
              style={{ animationDelay: "700ms" }}
              className="hero-stagger mt-8 flex flex-wrap items-center gap-3.5"
            >
              {/* Solid Green #1 (Hero CTA) */}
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
                className="inline-flex min-h-[48px] items-center justify-center rounded-control border border-paper/35 px-5 py-3 font-hindi text-sm font-medium text-paper hover:bg-pine-800 transition-colors"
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
              key={item.label}
              className="flex items-center justify-center gap-2.5 py-4 px-2 text-center font-hindi text-sm text-ink"
            >
              <Icon name={item.icon} className="w-4 h-4 text-terra-700 shrink-0" />
              <span>{item.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ROOMS (Feature 7/5 + 2 Ledger Rows 4/8 — no equal-card trio) */}
      <section id="rooms" className="scroll-mt-20 py-16 sm:py-24">
        <div className="mx-auto max-w-site px-4 sm:px-6">
          <Reveal>
            <div className="max-w-2xl">
              <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-terra-700">
                {ROOMS_COPY.eyebrow}
              </p>
              <h2 className="mt-2 font-hindi text-[clamp(28px,3.5vw,38px)] font-normal leading-[1.3] text-ink">
                {ROOMS_COPY.title}
              </h2>
              <p className="mt-3 font-hindi text-[16.5px] sm:text-[17px] leading-[1.7] text-ink-soft">
                {ROOMS_COPY.sub}
              </p>
            </div>
          </Reveal>

          {/* Feature Room (7/5) */}
          <Reveal>
            <article className="mt-10 grid grid-cols-1 gap-6 border-t hairline pt-8 lg:grid-cols-12 lg:items-center lg:gap-10">
              <div className="lg:col-span-7">
                <PhotoFrame
                  plateId={featureRoom.plateId}
                  photoSlot={featureRoom.photoSlot}
                  captionHi={featureOverride.captionHi}
                  plateCode={featureRoom.plateCode}
                  aspect="4/3"
                />
              </div>
              <div className="lg:col-span-5 space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-ink-soft">
                      {featureOverride.nameEn}
                    </p>
                    <h3 className="mt-1 font-hindi text-2xl font-normal text-ink">
                      {featureOverride.nameHi}
                    </h3>
                  </div>
                  <div className="text-right">
                    <p className="font-display text-[28px] font-semibold leading-none tabular-nums text-terra-700">
                      {inr(featureRoom.rate)}
                    </p>
                    <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.12em] text-ink-soft">
                      / रात · SAMPLE
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-4 border-y hairline py-2.5 text-xs text-ink-soft">
                  <span className="inline-flex items-center gap-1.5">
                    <Icon name="users" className="w-3.5 h-3.5 text-pine-800" />
                    {featureOverride.capacity}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Icon name="bed" className="w-3.5 h-3.5 text-pine-800" />
                    {featureOverride.bed}
                  </span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {featureOverride.perks.map((perk) => (
                    <span
                      key={perk}
                      className="rounded-full border border-moss-500/35 bg-pine-50 px-3 py-1 font-hindi text-xs text-ink"
                    >
                      {perk}
                    </span>
                  ))}
                </div>

                <div className="pt-1">
                  <Button
                    variant="ghost"
                    onClick={() => openEnquiry(featureRoom.id)}
                  >
                    <WhatsAppGlyph className="w-4 h-4 text-pine-800" />
                    {ROOMS_COPY.cta}
                  </Button>
                </div>
              </div>
            </article>
          </Reveal>

          {/* 2 Ledger Rows (4/8 desktop, plate-top + details mobile, hairline-separated, no shadow cards) */}
          <div className="mt-8 divide-y hairline border-y hairline">
            {ledgerRooms.map((room) => {
              const ov = ROOM_DECK_OVERRIDES[room.id];
              return (
                <Reveal key={room.id}>
                  <article className="grid grid-cols-1 gap-6 py-8 md:grid-cols-12 md:items-center md:gap-8">
                    <div className="md:col-span-4">
                      <PhotoFrame
                        plateId={room.plateId}
                        photoSlot={room.photoSlot}
                        captionHi={ov.captionHi}
                        plateCode={room.plateCode}
                        aspect="4/3"
                      />
                    </div>
                    <div className="md:col-span-8 space-y-3.5">
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-ink-soft">
                            {ov.nameEn}
                          </p>
                          <h3 className="mt-1 font-hindi text-2xl font-normal text-ink">
                            {ov.nameHi}
                          </h3>
                        </div>
                        <div className="text-right">
                          <p className="font-display text-[28px] font-semibold leading-none tabular-nums text-terra-700">
                            {inr(room.rate)}
                          </p>
                          <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.12em] text-ink-soft">
                            / रात · SAMPLE
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-4 text-xs text-ink-soft">
                        <span className="inline-flex items-center gap-1.5">
                          <Icon name="users" className="w-3.5 h-3.5 text-pine-800" />
                          {ov.capacity}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <Icon name="bed" className="w-3.5 h-3.5 text-pine-800" />
                          {ov.bed}
                        </span>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {ov.perks.map((perk) => (
                          <span
                            key={perk}
                            className="rounded-full border border-moss-500/35 bg-pine-50 px-3 py-1 font-hindi text-xs text-ink"
                          >
                            {perk}
                          </span>
                        ))}
                      </div>

                      <div className="pt-1">
                        <Button
                          variant="ghost"
                          onClick={() => openEnquiry(room.id)}
                        >
                          <WhatsAppGlyph className="w-4 h-4 text-pine-800" />
                          {ROOMS_COPY.cta}
                        </Button>
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>

          <p className="mt-5 font-hindi text-xs text-ink-soft">
            * {ROOMS_COPY.sampleNote}
          </p>
        </div>
      </section>

      {/* EXPERIENCES (Pine-900 inverse band + Pull-Quote pause between E2 & E3) */}
      <section
        id="experiences"
        className="scroll-mt-20 bg-pine-900 py-16 text-paper sm:py-24"
      >
        <div className="mx-auto max-w-site px-4 sm:px-6">
          <Reveal>
            <div className="max-w-2xl">
              <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-gold-400">
                {EXPERIENCES_HEAD.eyebrow}
              </p>
              <h2 className="mt-2 font-hindi text-[clamp(28px,3.5vw,38px)] font-normal leading-[1.3] text-paper">
                {EXPERIENCES_HEAD.title}
              </h2>
            </div>
          </Reveal>

          <div className="mt-12 space-y-12">
            {EXPERIENCES.map((exp, idx) => {
              const reversed = idx % 2 === 1;
              return (
                <React.Fragment key={exp.id}>
                  <Reveal>
                    <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
                      <div className={`lg:col-span-7 ${reversed ? "lg:order-2" : ""}`}>
                        <PhotoFrame
                          plateId={exp.plateId}
                          photoSlot={exp.photoSlot}
                          captionHi={exp.captionHi}
                          plateCode={exp.plateCode}
                          aspect="16/10"
                        />
                      </div>
                      <div className={`lg:col-span-5 ${reversed ? "lg:order-1" : ""}`}>
                        <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-gold-400">
                          {exp.tag}
                        </p>
                        <h3 className="mt-2 font-hindi text-[22px] sm:text-2xl font-normal text-paper">
                          {exp.title}
                        </h3>
                        <p className="mt-3 font-hindi text-[16.5px] sm:text-[17px] leading-[1.7] text-paper/80">
                          {exp.body}
                        </p>
                      </div>
                    </div>
                  </Reveal>

                  {/* Pull-Quote Pause between E2 (idx=1) and E3 (idx=2) */}
                  {idx === 1 ? (
                    <Reveal>
                      <div className="border-y hairline-inverse py-16 sm:py-24 text-center">
                        <p className="mx-auto max-w-3xl font-hindi text-[clamp(30px,4.5vw,44px)] font-normal leading-[1.3] text-paper">
                          {PULL_QUOTE.prefix}{" "}
                          <span className="text-gold-400">{PULL_QUOTE.highlight}</span>{" "}
                          {PULL_QUOTE.suffix}
                        </p>
                      </div>
                    </Reveal>
                  ) : null}
                </React.Fragment>
              );
            })}
          </div>
        </div>
      </section>

      {/* SKETCHBOOK STRIP */}
      <section className="border-b hairline bg-paper-deep py-12 sm:py-16">
        <div className="mx-auto max-w-site px-4 sm:px-6">
          <div className="mb-6 flex items-baseline justify-between gap-4">
            <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-terra-700">
              {SKETCHBOOK_COPY.eyebrow}
            </p>
            <span className="font-mono text-[11px] text-ink-soft">
              {SKETCHBOOK_COPY.hint}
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

      {/* REACH (Map 7-col + Numbered Ledger 5-col + Terra CTA) */}
      <section id="reach" className="scroll-mt-20 py-16 sm:py-24">
        <div className="mx-auto max-w-site px-4 sm:px-6">
          <Reveal>
            <div className="max-w-2xl">
              <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-terra-700">
                {REACH_COPY.eyebrow}
              </p>
              <h2 className="mt-2 font-hindi text-[clamp(28px,3.5vw,38px)] font-normal leading-[1.3] text-ink">
                {REACH_COPY.title}
              </h2>
            </div>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-7">
              <RouteMap stamp={REACH_COPY.stamp} />
              <div className="mt-5">
                <Button variant="terra" onClick={() => openEnquiry("meadow")}>
                  <WhatsAppGlyph className="w-4 h-4" />
                  {REACH_COPY.cta}
                </Button>
              </div>
            </div>

            <div className="divide-y hairline border-y hairline lg:col-span-5">
              {REACH_COPY.steps.map((st) => (
                <div key={st.step} className="flex items-start gap-4 py-4">
                  <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-control bg-pine-800 text-paper">
                    <Icon name={st.icon} className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-terra-700">
                      STEP {st.step}
                    </p>
                    <h3 className="mt-0.5 font-hindi text-lg font-normal text-ink">
                      {st.title}
                    </h3>
                    <p className="mt-1 font-hindi text-sm leading-relaxed text-ink-soft">
                      {st.body}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* GUEST BOOK (3-col staggered on desktop, middle -24px translate) */}
      <section className="border-y hairline bg-paper-light py-16 sm:py-24">
        <div className="mx-auto max-w-site px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-terra-700">
              {GUESTBOOK_COPY.eyebrow}
            </p>
            <h2 className="mt-2 font-hindi text-[clamp(28px,3.5vw,38px)] font-normal leading-[1.3] text-ink">
              {GUESTBOOK_COPY.title}
            </h2>
            <p className="mt-3 font-hindi text-sm text-ink-soft">
              {GUESTBOOK_COPY.note}
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3 md:items-start">
            {GUESTBOOK_QUOTES.map((gb, idx) => (
              <blockquote
                key={gb.id}
                className={`flex flex-col justify-between rounded-card border hairline bg-paper p-6 shadow-card ${
                  idx === 1 ? "md:-translate-y-6" : ""
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="font-display text-4xl leading-none text-gold-500"
                      aria-hidden="true"
                    >
                      “
                    </span>
                    <span className="rounded-full bg-haze-500/15 px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-haze-700">
                      {gb.tag}
                    </span>
                  </div>
                  <p className="mt-2 font-hindi text-[16.5px] leading-[1.7] text-ink">
                    {gb.quote}
                  </p>
                </div>
                <footer className="mt-5 border-t hairline pt-3 text-xs text-ink-soft">
                  <p className="font-hindi font-normal text-ink">{gb.author}</p>
                  <p className="mt-0.5 font-mono text-[11px]">{gb.stay}</p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ (Two-column, first open, side WhatsApp prompt with ghost CTA) */}
      <section id="faq" className="scroll-mt-20 py-16 sm:py-24">
        <div className="mx-auto max-w-site px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4 space-y-6">
              <div>
                <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-terra-700">
                  {FAQ_COPY.eyebrow}
                </p>
                <h2 className="mt-2 font-hindi text-[clamp(28px,3.5vw,38px)] font-normal leading-[1.3] text-ink">
                  {FAQ_COPY.title}
                </h2>
              </div>

              <div className="rounded-card border hairline bg-paper-light p-5">
                <p className="font-hindi text-sm leading-relaxed text-ink-soft">
                  {FAQ_COPY.sideText}
                </p>
                <div className="mt-4">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => openEnquiry("meadow")}
                  >
                    <WhatsAppGlyph className="w-4 h-4 text-pine-800" />
                    {FAQ_COPY.sideCta}
                  </Button>
                </div>
              </div>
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
              <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-paper/70">
                {FOOTER_COPY.craftedBy}
              </p>
              <p className="mt-2 font-hindi text-sm text-gold-400">
                {SITE.ownershipLine}
              </p>
            </div>
          </div>

          <div className="flex flex-col items-start gap-2 sm:items-end">
            <p className="font-mono text-[10.5px] text-paper/70">{SITE.demoRibbon}</p>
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

      {/* Mobile Sticky Bottom Bar — Solid Green #2 (mobile) */}
      <div className="fixed inset-x-0 bottom-0 z-30 flex items-center justify-between gap-3 border-t hairline bg-paper-light px-4 py-2.5 shadow-deep sm:hidden">
        <span className="font-mono text-xs font-semibold text-terra-700">
          {FOOTER_COPY.stickyFrom}
        </span>
        <Button
          variant="wa"
          size="md"
          onClick={() => openEnquiry("meadow")}
        >
          <WhatsAppGlyph className="w-4 h-4" />
          {FOOTER_COPY.stickyCta}
        </Button>
      </div>

      {/* Desktop Floating Sticky CTA — Solid Green #2 (desktop) */}
      <div className="hidden sm:flex fixed bottom-6 right-6 z-30 items-center gap-3 rounded-card border hairline bg-paper-light p-2 pl-4 shadow-deep">
        <span className="font-mono text-xs font-semibold text-terra-700">
          {FOOTER_COPY.stickyFrom}
        </span>
        <Button
          variant="wa"
          size="md"
          onClick={() => openEnquiry("meadow")}
        >
          <WhatsAppGlyph className="w-4 h-4" />
          {FOOTER_COPY.stickyCta}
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
