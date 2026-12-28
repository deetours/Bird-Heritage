"use client";

import React, { useState } from "react";
import Link from "next/link";
import { SITE } from "@/app/lib/config";
import { resetSeedData, useMounted, useStore } from "@/app/lib/store";
import { BirdMark, Icon, type IconName } from "../icons";
import { Button } from "../ui/Button";
import { RegisterTab } from "../studio-tabs/RegisterTab";
import { HisabTab } from "../studio-tabs/HisabTab";
import { GoogleTab } from "../studio-tabs/GoogleTab";
import { DirectionTab } from "../studio-tabs/DirectionTab";
import { PlaybookTab } from "../studio-tabs/PlaybookTab";

export type StudioTabId = "register" | "google" | "hisab" | "direction" | "playbook";

const TABS: { id: StudioTabId; label: string; icon: IconName }[] = [
  { id: "register", label: "रजिस्टर", icon: "users" },
  { id: "google", label: "Google", icon: "search" },
  { id: "hisab", label: "हिसाब", icon: "rupee" },
  { id: "direction", label: "दिशा", icon: "book" },
  { id: "playbook", label: "प्लेबुक", icon: "sliders" },
];

export function StudioShell() {
  const [activeTab, setActiveTab] = useState<StudioTabId>("register");
  const [confirmReset, setConfirmReset] = useState(false);
  const mounted = useMounted();
  const { enquiries } = useStore();
  const newCount = mounted ? enquiries.filter((e) => e.status === "new").length : 0;

  function handleResetClick() {
    if (!confirmReset) {
      setConfirmReset(true);
      setTimeout(() => setConfirmReset(false), 4000);
      return;
    }
    resetSeedData();
    setConfirmReset(false);
  }

  return (
    <div className="min-h-screen bg-paper text-ink pb-20 lg:pb-0">
      {/* Persistent Demo Ribbon */}
      <div className="bg-pine-950 px-4 py-1.5 text-center font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.14em] text-gold-400">
        {SITE.demoRibbon}
      </div>

      {/* Studio Top Header */}
      <header className="sticky top-0 z-30 border-b hairline-inverse bg-pine-950 text-paper">
        <div className="mx-auto flex max-w-site items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="inline-flex min-h-[40px] items-center gap-2 rounded-control border border-paper/20 px-3 py-1.5 text-xs font-medium text-paper hover:bg-pine-900 transition-colors"
            >
              <Icon name="chevron-left" className="w-4 h-4" />
              <span>अतिथि साइट</span>
            </Link>
            <div className="hidden sm:flex items-center gap-2">
              <BirdMark className="w-5 h-5 text-gold-400" />
              <span className="font-display text-base font-medium text-paper">
                {SITE.studioName}
              </span>
              <span className="rounded-full border border-gold-400/35 bg-pine-900 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-gold-400">
                {SITE.sampleTag}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant={confirmReset ? "terra" : "ghost"}
              size="sm"
              onClick={handleResetClick}
              className={
                confirmReset
                  ? ""
                  : "border-paper/20 text-paper hover:bg-pine-900 hover:text-paper"
              }
              aria-label="डेमो डेटा रीसेट करें"
            >
              <Icon name="refresh" className="w-3.5 h-3.5" />
              <span>{confirmReset ? "पक्का? दबाएँ" : "रीसेट"}</span>
            </Button>
          </div>
        </div>
      </header>

      <div className="mx-auto flex max-w-site flex-col lg:flex-row">
        {/* Desktop Sidebar (224px) */}
        <aside className="hidden lg:block w-[224px] shrink-0 border-r hairline bg-paper-light/60 p-4">
          <nav aria-label="Studio टैब" className="sticky top-20 flex flex-col gap-1.5">
            {TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex min-h-[44px] w-full items-center justify-between gap-2 rounded-control px-3.5 py-2.5 text-sm font-medium transition-colors cursor-pointer ${
                    isActive
                      ? "bg-pine-900 text-gold-400 shadow-card"
                      : "text-ink-soft hover:bg-paper-deep hover:text-ink"
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <Icon name={tab.icon} className="w-4 h-4" />
                    <span>{tab.label}</span>
                  </span>
                  {tab.id === "register" && mounted && newCount > 0 ? (
                    <span className="rounded-full bg-terra-600 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-paper-light">
                      {newCount}
                    </span>
                  ) : null}
                </button>
              );
            })}

            <div className="mt-6 rounded-card border hairline bg-paper p-3 text-[11px] leading-relaxed text-ink-soft">
              <p className="font-semibold text-ink">स्वामित्व नियम</p>
              <p className="mt-1">{SITE.ownershipLine}</p>
            </div>
          </nav>
        </aside>

        {/* Main Studio Content */}
        <main className="min-w-0 flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          {activeTab === "register" && <RegisterTab />}
          {activeTab === "google" && <GoogleTab />}
          {activeTab === "hisab" && <HisabTab />}
          {activeTab === "direction" && <DirectionTab />}
          {activeTab === "playbook" && <PlaybookTab />}
        </main>
      </div>

      {/* Mobile Bottom Tab Bar */}
      <nav
        aria-label="मोबाइल Studio नेविगेशन"
        className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-5 border-t hairline-inverse bg-pine-950 text-paper lg:hidden"
      >
        {TABS.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`relative flex min-h-[56px] flex-col items-center justify-center gap-1 px-1 py-1.5 text-[11px] font-medium cursor-pointer ${
                isActive ? "text-gold-400 bg-pine-900" : "text-paper/75"
              }`}
            >
              <Icon name={tab.icon} className="w-4 h-4" />
              <span>{tab.label}</span>
              {tab.id === "register" && mounted && newCount > 0 ? (
                <span className="absolute right-2 top-1.5 inline-flex min-w-[16px] items-center justify-center rounded-full bg-terra-600 px-1 font-mono text-[9px] font-semibold text-paper-light">
                  {newCount}
                </span>
              ) : null}
            </button>
          );
        })}
      </nav>
    </div>
  );
}
