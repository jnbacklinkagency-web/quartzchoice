"use client";
import { useId } from "react";
import type { ArtVariant } from "@/lib/products-data";

/**
 * Premium editorial placeholder art (inline SVG, no external images).
 * Shown until a real product image is supplied via the sheet's Image Code
 * column — a real image always takes precedence. Deliberately illustrated
 * line art, labelled "Illustration", never a fake product photo.
 */

interface Palette { accent: string; soft: string; fill: string }
const PALETTES: Record<ArtVariant, Palette> = {
  "tire-gauge": { accent: "#d7dee3", soft: "#e9c87e", fill: "rgba(215,222,227,.14)" },
  "cleaning-gel": { accent: "#7db8e8", soft: "#c4a8e8", fill: "rgba(125,184,232,.16)" },
  "bottle-black-cherry": { accent: "#e88ca0", soft: "#a3163f", fill: "rgba(163,22,63,.28)" },
  "tumbler-rose-quartz": { accent: "#f2c4ce", soft: "#e9a8b8", fill: "rgba(242,196,206,.20)" },
  "bottle-denim": { accent: "#8fc3e8", soft: "#3a6ea8", fill: "rgba(58,110,168,.30)" },
  "jump-starter": { accent: "#e88a7d", soft: "#c0392b", fill: "rgba(192,57,43,.20)" },
  generic: { accent: "#e9c87e", soft: "#6fd3e7", fill: "rgba(233,200,126,.14)" },
};

const stroke = {
  fill: "none", stroke: "#f7efdb", strokeWidth: 3.2,
  strokeLinecap: "round" as const, strokeLinejoin: "round" as const,
};
const thin = { ...stroke, strokeWidth: 2, opacity: 0.75 };

function GaugeArt({ p }: { p: Palette }) {
  const ticks = Array.from({ length: 11 }, (_, i) => {
    const a = Math.PI * (0.78 + i * 0.144);
    return { x1: 168 + 62 * Math.cos(a), y1: 168 + 62 * Math.sin(a), x2: 168 + 74 * Math.cos(a), y2: 168 + 74 * Math.sin(a) };
  });
  return (
    <g>
      {/* hose curving down to the nozzle */}
      <path d="M238 236 C 300 268, 322 300, 306 344" {...stroke} stroke={p.soft} />
      <path d="M306 344 l-14 22 M306 344 l16 18" {...stroke} />
      <circle cx="306" cy="344" r="9" fill={p.fill} stroke={p.soft} strokeWidth="3" />
      {/* gauge body */}
      <rect x="104" y="196" width="128" height="118" rx="26" {...stroke} fill={p.fill} />
      <path d="M126 314 v14 M150 314 v14 M174 314 v14 M198 314 v14" {...thin} />
      {/* dial */}
      <circle cx="168" cy="168" r="88" fill="rgba(6,18,27,.55)" stroke={p.accent} strokeWidth="4" />
      <circle cx="168" cy="168" r="76" {...thin} stroke={p.soft} />
      {ticks.map((t, i) => <line key={i} {...t} stroke={i > 7 ? p.soft : "#f7efdb"} strokeWidth="3" strokeLinecap="round" />)}
      <line x1="168" y1="168" x2="212" y2="122" stroke={p.soft} strokeWidth="5" strokeLinecap="round" />
      <circle cx="168" cy="168" r="10" fill={p.soft} />
      {/* digital readout */}
      <rect x="132" y="238" width="72" height="34" rx="8" fill="rgba(6,18,27,.6)" stroke={p.soft} strokeWidth="2.5" />
      <text x="168" y="262" textAnchor="middle" fontSize="19" fontWeight="700" fill="#f7efdb" fontFamily="var(--font-display),sans-serif">32.5</text>
      <circle cx="214" cy="222" r="7" fill={p.soft} />
      <path d="M92 108 q-14 22 0 44 M76 96 q-22 34 0 68" {...thin} stroke={p.accent} />
    </g>
  );
}

function GelArt({ p }: { p: Palette }) {
  return (
    <g>
      {/* gel blob rising from the jar */}
      <path d="M150 178 C 138 128, 176 116, 196 92 C 210 76, 196 58, 214 48 C 232 66, 224 92, 240 112 C 262 140, 258 166, 250 178 Z"
        fill={p.fill} stroke={p.accent} strokeWidth="3.5" strokeLinejoin="round" />
      <path d="M182 150 C 196 128, 214 128, 226 106 M196 168 C 210 154, 228 156, 238 140" {...thin} stroke={p.soft} />
      <circle cx="196" cy="128" r="6" fill={p.soft} opacity=".85" />
      <circle cx="226" cy="86" r="4.5" fill={p.accent} opacity=".9" />
      <circle cx="168" cy="102" r="4" fill="#f7efdb" opacity=".8" />
      {/* jar */}
      <rect x="118" y="176" width="164" height="26" rx="10" fill="rgba(6,18,27,.55)" stroke={p.soft} strokeWidth="3" />
      <path d="M126 202 h148 l-10 118 a16 16 0 0 1 -16 14 h-96 a16 16 0 0 1 -16 -14 Z" {...stroke} fill={p.fill} />
      <path d="M142 232 q58 20 116 0 M146 300 q54 18 108 0" {...thin} stroke={p.accent} />
      <circle cx="200" cy="266" r="21" {...thin} stroke={p.soft} />
      <path d="M200 252 c7 9 11 14 11 20 a11 11 0 1 1 -22 0 c0-6 4-11 11-20Z" fill={p.soft} opacity=".9" />
      {/* sparkles */}
      <path d="M104 120 l4 12 12 4 -12 4 -4 12 -4 -12 -12 -4 12 -4Z" fill={p.soft} />
      <path d="M296 168 l3 9 9 3 -9 3 -3 9 -3 -9 -9 -3 9 -3Z" fill={p.accent} />
      <circle cx="292" cy="112" r="4" fill="#f7efdb" opacity=".8" />
    </g>
  );
}

function BottleArt({ p }: { p: Palette }) {
  return (
    <g>
      {/* carry loop + FreeSip lid */}
      <path d="M176 92 C 176 58, 224 58, 224 92" {...stroke} stroke={p.accent} />
      <rect x="162" y="88" width="76" height="34" rx="12" fill="rgba(6,18,27,.55)" stroke={p.accent} strokeWidth="3.5" />
      <path d="M186 88 v-12 h28 v12" {...stroke} />
      <circle cx="200" cy="105" r="6" fill={p.soft} stroke="#f7efdb" strokeWidth="2" />
      {/* body */}
      <path d="M162 122 C 148 146, 142 166, 142 196 V322 a20 20 0 0 0 20 20 h76 a20 20 0 0 0 20-20 V196 C 258 166, 252 146, 238 122 Z"
        {...stroke} fill={p.fill} />
      <path d="M142 196 h116 M142 308 h116" {...thin} stroke={p.accent} />
      <path d="M166 158 C 158 200, 158 268, 164 316" {...thin} />
      {/* droplet emblem */}
      <circle cx="200" cy="252" r="30" {...thin} stroke={p.accent} />
      <path d="M200 232 c9 12 14 18 14 26 a14 14 0 1 1 -28 0 c0-8 5-14 14-26Z" fill={p.accent} opacity=".92" />
      <path d="M118 150 q-12 20 0 40 M104 138 q-18 32 0 64" {...thin} stroke={p.accent} />
      <circle cx="288" cy="170" r="5" fill={p.accent} opacity=".85" />
      <circle cx="300" cy="206" r="3.5" fill="#f7efdb" opacity=".75" />
    </g>
  );
}

function TumblerArt({ p }: { p: Palette }) {
  return (
    <g>
      {/* straw */}
      <path d="M216 128 L258 44" stroke={p.accent} strokeWidth="13" strokeLinecap="round" />
      <path d="M216 128 L258 44" stroke="#f7efdb" strokeWidth="3" strokeLinecap="round" opacity=".65" />
      {/* handle */}
      <path d="M262 176 C 318 176, 326 214, 322 248 C 318 284, 296 300, 258 302" {...stroke} stroke={p.accent} />
      <path d="M262 196 C 298 198, 302 222, 300 246 C 298 272, 284 282, 260 284" {...thin} />
      {/* lid */}
      <rect x="140" y="122" width="128" height="30" rx="12" fill="rgba(6,18,27,.55)" stroke={p.accent} strokeWidth="3.5" />
      <circle cx="176" cy="137" r="6" fill={p.soft} />
      {/* tapered body */}
      <path d="M144 152 h120 l-14 168 a18 18 0 0 1 -18 16 h-56 a18 18 0 0 1 -18-16 Z" {...stroke} fill={p.fill} />
      <path d="M148 196 h112 M152 292 h104" {...thin} stroke={p.accent} />
      <path d="M170 176 C 166 226, 168 282, 174 322" {...thin} />
      {/* quartz gem emblem */}
      <path d="M204 224 l22 26 -22 34 -22-34Z M182 250 h44 M204 224 l-8 26 8 34 8-34Z" {...thin} stroke={p.accent} />
      <path d="M104 140 l3.5 10 10 3.5 -10 3.5 -3.5 10 -3.5 -10 -10 -3.5 10 -3.5Z" fill={p.accent} />
      <circle cx="96" cy="220" r="4" fill="#f7efdb" opacity=".8" />
    </g>
  );
}

function JumpStarterArt({ p }: { p: Palette }) {
  return (
    <g>
      {/* cables to clamps */}
      <path d="M150 262 C 108 292, 96 316, 104 344" {...stroke} stroke={p.soft} />
      <path d="M252 262 C 296 290, 306 314, 298 344" {...stroke} />
      {/* red clamp */}
      <path d="M104 344 L78 372 M104 344 L128 368" stroke={p.accent} strokeWidth="7" strokeLinecap="round" />
      <path d="M84 360 l26 6" stroke="#f7efdb" strokeWidth="3" strokeLinecap="round" />
      <circle cx="104" cy="344" r="9" fill={p.soft} stroke="#f7efdb" strokeWidth="2.5" />
      {/* black clamp */}
      <path d="M298 344 L274 368 M298 344 L324 372" stroke="#d7dee3" strokeWidth="7" strokeLinecap="round" />
      <path d="M286 364 l26-6" stroke="#f7efdb" strokeWidth="3" strokeLinecap="round" />
      <circle cx="298" cy="344" r="9" fill="#0a2c3c" stroke="#f7efdb" strokeWidth="2.5" />
      {/* unit body */}
      <rect x="104" y="128" width="192" height="142" rx="30" {...stroke} fill={p.fill} />
      <path d="M104 172 h192 M128 128 v142 M272 128 v142" {...thin} />
      {/* power button + charge LEDs */}
      <circle cx="200" cy="150" r="13" {...thin} stroke={p.accent} />
      <path d="M200 142 v10 M193 146 a9 9 0 1 0 14 0" {...thin} stroke={p.accent} />
      {[0,1,2,3].map((i) => (
        <circle key={i} cx={164 + i * 24} cy="206" r="6"
          fill={i < 3 ? "#7ddba3" : "none"} stroke="#7ddba3" strokeWidth="2" opacity={i < 3 ? 1 : .5} />
      ))}
      {/* lightning emblem */}
      <path d="M212 222 l-26 34 h18 l-10 26 30-38 h-19Z" fill="#e9c87e" stroke="#f7efdb" strokeWidth="1.6" strokeLinejoin="round" />
      <circle cx="140" cy="238" r="9" {...thin} stroke={p.accent} />
      <path d="M136 238 h8 M140 234 v8" {...thin} stroke={p.accent} />
      <path d="M84 108 l3.5 10 10 3.5 -10 3.5 -3.5 10 -3.5-10 -10-3.5 10-3.5Z" fill={p.accent} />
    </g>
  );
}

function GenericArt({ p }: { p: Palette }) {
  return (
    <g>
      <path d="M200 74 L268 168 L200 330 L132 168Z" {...stroke} fill={p.fill} />
      <path d="M132 168 h136 M200 74 L168 168 L200 330 L232 168Z M168 168 L200 74 L232 168" {...thin} stroke={p.accent} />
      <circle cx="200" cy="168" r="12" fill={p.soft} />
      <path d="M104 108 l4 12 12 4 -12 4 -4 12 -4-12 -12-4 12-4Z" fill={p.accent} />
      <path d="M298 210 l3 9 9 3 -9 3 -3 9 -3-9 -9-3 9-3Z" fill={p.soft} />
    </g>
  );
}

const ART: Record<ArtVariant, (props: { p: Palette }) => React.ReactNode> = {
  "tire-gauge": GaugeArt,
  "cleaning-gel": GelArt,
  "bottle-black-cherry": BottleArt,
  "tumbler-rose-quartz": TumblerArt,
  "bottle-denim": BottleArt,
  "jump-starter": JumpStarterArt,
  generic: GenericArt,
};

export default function ProductArt({ art = "generic", title }: { art?: ArtVariant; title: string }) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const p = PALETTES[art] ?? PALETTES.generic;
  const Illustration = ART[art] ?? GenericArt;
  return (
    <span className="product-art" role="img" aria-label={`${title} — illustration`}>
      <svg viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
        <defs>
          <linearGradient id={`pa-bg-${uid}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#06121b" />
            <stop offset="52%" stopColor="#0a2c3c" />
            <stop offset="100%" stopColor="#0e4a5e" />
          </linearGradient>
          <radialGradient id={`pa-glow-${uid}`} cx="50%" cy="42%" r="55%">
            <stop offset="0%" stopColor={p.accent} stopOpacity=".34" />
            <stop offset="100%" stopColor={p.accent} stopOpacity="0" />
          </radialGradient>
          <pattern id={`pa-dots-${uid}`} width="26" height="26" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1.6" fill="#f7efdb" opacity=".13" />
          </pattern>
        </defs>
        <rect width="400" height="400" fill={`url(#pa-bg-${uid})`} />
        <rect width="400" height="400" fill={`url(#pa-dots-${uid})`} />
        <rect width="400" height="400" fill={`url(#pa-glow-${uid})`} />
        {/* editorial arch + rings */}
        <path d="M84 356 V176 a116 116 0 0 1 232 0 V356" fill="none" stroke="#e9c87e" strokeWidth="1.6" opacity=".4" />
        <path d="M104 356 V184 a96 96 0 0 1 192 0 V356" fill="none" stroke="#f7efdb" strokeWidth="1.2" opacity=".22" />
        <circle cx="330" cy="74" r="34" fill="none" stroke={p.accent} strokeWidth="1.4" opacity=".35" />
        <circle cx="62" cy="316" r="22" fill="none" stroke="#e9c87e" strokeWidth="1.4" opacity=".3" />
        <ellipse cx="200" cy="350" rx="104" ry="13" fill="#000" opacity=".32" />
        <Illustration p={p} />
        <text x="200" y="382" textAnchor="middle" fontSize="12.5" letterSpacing="4.5"
          fill="#e9c87e" fontFamily="var(--font-display),sans-serif" fontWeight="700">QUARTZ CHOICE</text>
      </svg>
      <span className="product-art-tag">Illustration</span>
    </span>
  );
}
