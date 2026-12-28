"use client";

import React, { useState } from "react";
import { SITE, type PlateId } from "@/app/lib/config";

export function PlateArtwork({
  plateId,
  className = "w-full h-full",
}: {
  plateId: PlateId;
  className?: string;
}) {
  switch (plateId) {
    case "dawn-ridge":
      return (
        <svg viewBox="0 0 400 250" className={className} preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <rect width="400" height="250" fill="#33566F" />
          <circle cx="305" cy="72" r="24" fill="#E7BC63" opacity="0.88" />
          <circle cx="305" cy="72" r="42" fill="#E7BC63" opacity="0.16" />
          <path d="M0 150 L68 102 L144 134 L228 84 L318 122 L400 92 L400 250 L0 250 Z" fill="#4A7396" />
          <path d="M0 176 L92 128 L184 162 L272 118 L352 152 L400 132 L400 250 L0 250 Z" fill="#1F3D2B" />
          <rect x="0" y="168" width="400" height="16" fill="#F6F1E6" opacity="0.22" />
          <path d="M0 205 L110 172 L212 194 L320 165 L400 185 L400 250 L0 250 Z" fill="#163022" />
          {/* Deodar silhouettes */}
          <path d="M54 205 L62 172 L70 205 Z M76 208 L85 168 L94 208 Z M340 198 L348 162 L356 198 Z" fill="#10231A" />
        </svg>
      );

    case "kath-kuni-house":
      return (
        <svg viewBox="0 0 400 300" className={className} preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <rect width="400" height="300" fill="#EFE7D4" />
          <path d="M0 160 Q120 120 240 155 T400 140 L400 300 L0 300 Z" fill="#DCE7DC" />
          {/* Slate roof */}
          <polygon points="75,135 200,68 325,135" fill="#20261F" />
          <polygon points="88,135 200,76 312,135" fill="#33566F" opacity="0.45" />
          {/* Timber & stone banding (Kath-kuni) */}
          <rect x="95" y="135" width="210" height="118" fill="#FBF8F0" stroke="#20261F" strokeWidth="2" />
          <rect x="95" y="148" width="210" height="10" fill="#9C431D" />
          <rect x="95" y="172" width="210" height="8" fill="#5F7050" opacity="0.45" />
          <rect x="95" y="196" width="210" height="10" fill="#9C431D" />
          <rect x="95" y="220" width="210" height="8" fill="#5F7050" opacity="0.45" />
          {/* Carved balcony & windows */}
          <rect x="130" y="158" width="38" height="36" fill="#163022" />
          <rect x="138" y="166" width="22" height="20" fill="#E7BC63" opacity="0.75" />
          <rect x="232" y="158" width="38" height="36" fill="#163022" />
          <rect x="240" y="166" width="22" height="20" fill="#E7BC63" opacity="0.75" />
          <rect x="184" y="206" width="32" height="47" fill="#1F3D2B" />
          <path d="M40 253 L360 253" stroke="#20261F" strokeWidth="2" />
        </svg>
      );

    case "room-window":
      return (
        <svg viewBox="0 0 400 300" className={className} preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <rect width="400" height="300" fill="#F6F1E6" />
          {/* Wood wall */}
          <rect x="0" y="0" width="400" height="300" fill="#EFE7D4" />
          <line x1="0" y1="230" x2="400" y2="230" stroke="#9C431D" strokeWidth="4" />
          {/* Window frame */}
          <rect x="95" y="38" width="210" height="156" fill="#33566F" stroke="#1F3D2B" strokeWidth="8" rx="4" />
          <path d="M103 162 L155 124 L205 150 L256 112 L297 148 L297 186 L103 186 Z" fill="#1F3D2B" />
          <circle cx="248" cy="84" r="14" fill="#E7BC63" opacity="0.9" />
          <line x1="200" y1="38" x2="200" y2="194" stroke="#1F3D2B" strokeWidth="5" />
          {/* Bed & quilt */}
          <rect x="70" y="204" width="260" height="62" rx="6" fill="#FBF8F0" stroke="#20261F" strokeWidth="2" />
          <rect x="70" y="226" width="260" height="40" rx="4" fill="#B34E22" opacity="0.88" />
          <rect x="86" y="194" width="64" height="22" rx="6" fill="#FBF8F0" stroke="#20261F" strokeWidth="1.5" />
        </svg>
      );

    case "terrace-dusk":
      return (
        <svg viewBox="0 0 400 300" className={className} preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <rect width="400" height="300" fill="#163022" />
          <path d="M0 155 L90 118 L180 146 L290 102 L400 138 L400 300 L0 300 Z" fill="#10231A" />
          {/* Stars */}
          <circle cx="72" cy="48" r="1.8" fill="#F6F1E6" />
          <circle cx="145" cy="34" r="1.4" fill="#E7BC63" />
          <circle cx="230" cy="56" r="1.6" fill="#F6F1E6" />
          <circle cx="315" cy="42" r="2" fill="#E7BC63" />
          <circle cx="356" cy="74" r="1.3" fill="#F6F1E6" />
          {/* Balcony rail & warm lantern */}
          <rect x="0" y="206" width="400" height="94" fill="#20261F" />
          <line x1="0" y1="206" x2="400" y2="206" stroke="#9C431D" strokeWidth="5" />
          <circle cx="110" cy="186" r="26" fill="#E7BC63" opacity="0.16" />
          <rect x="102" y="176" width="16" height="22" rx="3" fill="#D9A441" />
          {/* Chai cups */}
          <rect x="248" y="190" width="16" height="14" rx="2" fill="#F6F1E6" />
          <rect x="276" y="190" width="16" height="14" rx="2" fill="#F6F1E6" />
        </svg>
      );

    case "forest-path":
      return (
        <svg viewBox="0 0 400 250" className={className} preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <rect width="400" height="250" fill="#DCE7DC" />
          <path d="M0 190 L400 190 L400 250 L0 250 Z" fill="#5F7050" />
          {/* Winding trail */}
          <path d="M170 250 C165 215 215 198 205 170 C196 148 168 142 178 120" fill="none" stroke="#EFE7D4" strokeWidth="28" strokeLinecap="round" />
          {/* Deodar trunks */}
          <rect x="52" y="34" width="14" height="175" fill="#20261F" />
          <polygon points="59,18 22,95 96,95" fill="#1F3D2B" />
          <polygon points="59,52 16,134 102,134" fill="#163022" />
          <rect x="310" y="24" width="16" height="190" fill="#20261F" />
          <polygon points="318,12 278,96 358,96" fill="#1F3D2B" />
          <polygon points="318,48 270,140 366,140" fill="#163022" />
          {/* Distant meadow */}
          <ellipse cx="200" cy="122" rx="74" ry="18" fill="#7C8B6F" opacity="0.5" />
        </svg>
      );

    case "thali":
      return (
        <svg viewBox="0 0 400 250" className={className} preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <rect width="400" height="250" fill="#EFE7D4" />
          {/* Wooden table grain */}
          <line x1="0" y1="60" x2="400" y2="60" stroke="#E4D9C2" strokeWidth="3" />
          <line x1="0" y1="190" x2="400" y2="190" stroke="#E4D9C2" strokeWidth="3" />
          {/* Brass/steel thali */}
          <circle cx="200" cy="125" r="88" fill="#FBF8F0" stroke="#8A6414" strokeWidth="4" />
          <circle cx="200" cy="125" r="78" fill="none" stroke="#E4D9C2" strokeWidth="1.5" />
          {/* Bowls: dal, saag, ghee, siddu */}
          <circle cx="164" cy="94" r="24" fill="#B34E22" />
          <circle cx="232" cy="94" r="24" fill="#1F3D2B" />
          <circle cx="200" cy="148" r="28" fill="#E7BC63" />
          <ellipse cx="144" cy="148" rx="18" ry="13" fill="#F6EAD2" stroke="#9C431D" strokeWidth="1.5" />
          <circle cx="256" cy="142" r="16" fill="#DCE7DC" stroke="#2A5038" strokeWidth="1.5" />
        </svg>
      );
  }
}

export function PhotoFrame({
  plateId,
  photoSlot,
  captionHi,
  plateCode,
  aspect = "4/3",
  className = "",
}: {
  plateId: PlateId;
  photoSlot: string;
  captionHi: string;
  plateCode: string;
  aspect?: "4/3" | "16/10" | "3/2";
  className?: string;
}) {
  const [imgError, setImgError] = useState(false);
  const showPhoto = SITE.photosEnabled && !imgError;

  const aspectClass =
    aspect === "16/10"
      ? "aspect-[16/10]"
      : aspect === "3/2"
      ? "aspect-[3/2]"
      : "aspect-[4/3]";

  return (
    <figure
      className={`overflow-hidden rounded-card border hairline bg-paper-light shadow-card ${className}`}
    >
      <div className={`relative w-full overflow-hidden bg-paper-deep ${aspectClass}`}>
        {showPhoto ? (
          <img
            src={photoSlot}
            alt={captionHi}
            onError={() => setImgError(true)}
            className="h-full w-full object-cover"
          />
        ) : (
          <PlateArtwork plateId={plateId} />
        )}
      </div>
      <figcaption className="flex items-center justify-between gap-3 border-t hairline px-3.5 py-2.5 text-xs">
        <span className="font-hindi text-ink-soft">{captionHi}</span>
        <span className="shrink-0 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-soft">
          {showPhoto ? `PHOTO · ${plateCode}` : `PLATE · ${plateCode}`}
        </span>
      </figcaption>
    </figure>
  );
}

export function RouteMap({ stamp }: { stamp: string }) {
  return (
    <div className="relative overflow-hidden rounded-card border hairline bg-paper-light p-5 shadow-card">
      <div className="mb-3 flex items-center justify-between gap-2">
        <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-soft">
          SAINJ ROUTE SKETCH
        </span>
        <span className="rounded-full border border-terra-700/30 bg-terra-100 px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-terra-700">
          {stamp}
        </span>
      </div>
      <svg viewBox="0 0 540 160" className="w-full h-auto" role="img" aria-label="Aut से सैंज होते हुए Shangarh मार्ग">
        <rect width="540" height="160" rx="8" fill="#F6F1E6" />
        {/* Valley contour lines */}
        <path d="M12 128 Q140 104 270 120 T528 96" fill="none" stroke="#DCE7DC" strokeWidth="18" />
        {/* Route path */}
        <path
          d="M52 114 C118 114 140 72 204 72 C268 72 288 106 352 106 C410 106 436 52 486 52"
          fill="none"
          stroke="#1F3D2B"
          strokeWidth="3"
          strokeDasharray="6 5"
          strokeLinecap="round"
        />
        {/* Stop 1: Aut */}
        <circle cx="52" cy="114" r="7" fill="#FBF8F0" stroke="#1F3D2B" strokeWidth="2.5" />
        <text x="52" y="140" textAnchor="middle" fill="#20261F" fontSize="12" fontFamily="sans-serif">
          Aut टनल
        </text>
        {/* Stop 2: Sainj */}
        <circle cx="204" cy="72" r="7" fill="#FBF8F0" stroke="#1F3D2B" strokeWidth="2.5" />
        <text x="204" y="54" textAnchor="middle" fill="#20261F" fontSize="12" fontFamily="sans-serif">
          सैंज बाज़ार
        </text>
        {/* Stop 3: Shangarh road */}
        <circle cx="352" cy="106" r="7" fill="#FBF8F0" stroke="#1F3D2B" strokeWidth="2.5" />
        <text x="352" y="134" textAnchor="middle" fill="#20261F" fontSize="12" fontFamily="sans-serif">
          Shangarh मोड़
        </text>
        {/* Stop 4: Bird Heritage */}
        <circle cx="486" cy="52" r="9" fill="#B34E22" stroke="#FBF8F0" strokeWidth="2.5" />
        <text x="472" y="32" textAnchor="end" fill="#9C431D" fontSize="12" fontWeight="600" fontFamily="sans-serif">
          Bird Heritage
        </text>
      </svg>
    </div>
  );
}
