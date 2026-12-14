/**
 * Unique SVG project artwork for each project card.
 * Each illustration uses layered 3D-inspired depth, crisp vector icons,
 * and distinct product concepts — zero emojis, zero fragile external URLs.
 */

import React from "react";

interface ArtworkProps {
  className?: string;
}

/* ── 1. HireLens AI — 3D resume document, ATS gauge & floating skill chips ── */
export function HireLensArtwork({ className }: ArtworkProps) {
  return (
    <svg
      viewBox="0 0 440 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="440" height="220" fill="url(#hl-bg)" />
      <circle cx="315" cy="88" r="95" fill="url(#hl-glow)" />

      {/* Subtle grid */}
      <g opacity="0.12" stroke="#60A5FA" strokeWidth="0.6">
        <line x1="0" y1="55" x2="440" y2="55" />
        <line x1="0" y1="110" x2="440" y2="110" />
        <line x1="0" y1="165" x2="440" y2="165" />
        <line x1="110" y1="0" x2="110" y2="220" />
        <line x1="220" y1="0" x2="220" y2="220" />
        <line x1="330" y1="0" x2="330" y2="220" />
      </g>

      {/* 3D extruded depth slab behind main document */}
      <rect
        x="68"
        y="28"
        width="144"
        height="176"
        rx="10"
        fill="#070E20"
        opacity="0.7"
      />
      <rect
        x="52"
        y="30"
        width="142"
        height="172"
        rx="10"
        fill="#0F1F3D"
        stroke="#1E3A8A"
        strokeWidth="1"
        transform="rotate(-4 123 116)"
      />
      {/* 3D Right intelligence panel extrusion */}
      <rect
        x="240"
        y="30"
        width="174"
        height="172"
        rx="12"
        fill="#050A18"
        opacity="0.85"
      />

      {/* Main 3D Resume Document */}
      <rect
        x="62"
        y="22"
        width="144"
        height="176"
        rx="10"
        fill="url(#hl-doc)"
        stroke="#3B82F6"
        strokeWidth="1.4"
      />
      {/* Document top bar */}
      <rect x="62" y="22" width="144" height="38" rx="10" fill="#1D4ED8" fillOpacity="0.85" />
      <rect x="62" y="46" width="144" height="14" fill="#1D4ED8" fillOpacity="0.85" />
      {/* Profile badge */}
      <circle cx="88" cy="41" r="12" fill="#0F172A" stroke="#93C5FD" strokeWidth="1.2" />
      <circle cx="88" cy="38" r="3.8" fill="#BFDBFE" />
      <path d="M81 47c1.5-2.8 12.5-2.8 14 0" stroke="#BFDBFE" strokeWidth="1.6" strokeLinecap="round" />
      <rect x="108" y="34" width="76" height="5.5" rx="2.5" fill="#EFF6FF" fillOpacity="0.92" />
      <rect x="108" y="44" width="50" height="3.5" rx="1.5" fill="#93C5FD" fillOpacity="0.75" />

      {/* Document content sections */}
      <rect x="76" y="70" width="42" height="4" rx="1.5" fill="#60A5FA" fillOpacity="0.85" />
      <rect x="76" y="80" width="114" height="3.5" rx="1.5" fill="#3B82F6" fillOpacity="0.32" />
      <rect x="76" y="88" width="96" height="3.5" rx="1.5" fill="#3B82F6" fillOpacity="0.28" />
      <rect x="76" y="96" width="108" height="3.5" rx="1.5" fill="#3B82F6" fillOpacity="0.28" />

      <rect x="76" y="114" width="54" height="4" rx="1.5" fill="#60A5FA" fillOpacity="0.85" />
      <rect x="76" y="124" width="110" height="3.5" rx="1.5" fill="#3B82F6" fillOpacity="0.32" />
      <rect x="76" y="132" width="88" height="3.5" rx="1.5" fill="#3B82F6" fillOpacity="0.28" />
      <rect x="76" y="140" width="102" height="3.5" rx="1.5" fill="#3B82F6" fillOpacity="0.28" />

      <rect x="76" y="158" width="44" height="4" rx="1.5" fill="#60A5FA" fillOpacity="0.85" />
      <rect x="76" y="168" width="48" height="12" rx="6" fill="#1E3A8A" stroke="#3B82F6" strokeWidth="0.8" />
      <rect x="130" y="168" width="56" height="12" rx="6" fill="#1E3A8A" stroke="#3B82F6" strokeWidth="0.8" />

      {/* AI scan laser beam */}
      <rect x="58" y="103" width="152" height="10" fill="url(#hl-scan)" />
      <line x1="58" y1="108" x2="210" y2="108" stroke="#60A5FA" strokeWidth="1.5" strokeDasharray="5 3" />

      {/* Right Intelligence Panel */}
      <rect
        x="234"
        y="24"
        width="174"
        height="172"
        rx="12"
        fill="#0F172A"
        fillOpacity="0.88"
        stroke="#2563EB"
        strokeOpacity="0.55"
        strokeWidth="1.2"
      />

      {/* ATS Score Ring */}
      <circle cx="321" cy="78" r="38" fill="#091124" stroke="#1E3A8A" strokeWidth="7" />
      <circle
        cx="321"
        cy="78"
        r="38"
        fill="none"
        stroke="url(#hl-ring)"
        strokeWidth="7"
        strokeDasharray="239"
        strokeDashoffset="38"
        strokeLinecap="round"
        transform="rotate(-90 321 78)"
      />
      <text x="321" y="76" textAnchor="middle" fill="#F8FAFC" fontSize="20" fontWeight="bold" fontFamily="monospace">
        87
      </text>
      <text x="321" y="90" textAnchor="middle" fill="#60A5FA" fontSize="8.5" fontFamily="monospace">
        ATS MATCH
      </text>

      {/* Skill chips */}
      {[
        { x: 252, y: 132, w: 62, label: "Next.js", ok: true },
        { x: 322, y: 132, w: 68, label: "FastAPI", ok: true },
        { x: 252, y: 158, w: 62, label: "CrewAI", ok: true },
        { x: 322, y: 158, w: 68, label: "A4 Export", ok: false },
      ].map(({ x, y, w, label, ok }) => (
        <g key={label}>
          <rect
            x={x}
            y={y}
            width={w}
            height="20"
            rx="10"
            fill={ok ? "#172554" : "#0F172A"}
            stroke={ok ? "#3B82F6" : "#475569"}
            strokeWidth="0.9"
          />
          <circle cx={x + 11} cy={y + 10} r="2.8" fill={ok ? "#34D399" : "#60A5FA"} />
          <text x={x + 19} y={y + 13} fill="#DBEAFE" fontSize="8.2" fontFamily="monospace">
            {label}
          </text>
        </g>
      ))}

      <defs>
        <linearGradient id="hl-bg" x1="0" y1="0" x2="440" y2="220" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#080E1E" />
          <stop offset="100%" stopColor="#0F1C3F" />
        </linearGradient>
        <radialGradient id="hl-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#3B82F6" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="hl-doc" x1="62" y1="22" x2="206" y2="198" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#172A4D" />
          <stop offset="100%" stopColor="#0D1933" />
        </linearGradient>
        <linearGradient id="hl-scan" x1="58" y1="103" x2="58" y2="113" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#60A5FA" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#60A5FA" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="hl-ring" x1="283" y1="40" x2="359" y2="116" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#60A5FA" />
          <stop offset="100%" stopColor="#2563EB" />
        </linearGradient>
      </defs>
    </svg>
  );
}

/* ── 2. Eventra — Floating event cards, booking confirmation & row-lock ── */
export function EventraArtwork({ className }: ArtworkProps) {
  return (
    <svg
      viewBox="0 0 440 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="440" height="220" fill="url(#ev-bg)" />
      <circle cx="290" cy="95" r="105" fill="url(#ev-glow)" />

      {/* 3D extruded shadow slabs for stacked event cards */}
      <rect
        x="36"
        y="34"
        width="176"
        height="114"
        rx="11"
        fill="#090518"
        opacity="0.78"
      />
      <rect
        x="26"
        y="34"
        width="174"
        height="112"
        rx="11"
        fill="#1E1445"
        stroke="#6D28D9"
        strokeWidth="1"
        opacity="0.65"
        transform="rotate(-4 113 90)"
      />
      <rect
        x="234"
        y="28"
        width="184"
        height="134"
        rx="12"
        fill="#070414"
        opacity="0.82"
      />
      <rect
        x="30"
        y="28"
        width="176"
        height="114"
        rx="11"
        fill="url(#ev-card)"
        stroke="#8B5CF6"
        strokeWidth="1.4"
      />
      <rect x="30" y="28" width="176" height="38" rx="11" fill="#4C1D95" />
      <rect x="30" y="54" width="176" height="12" fill="#4C1D95" />

      {/* Vector ticket icon inside header */}
      <circle cx="54" cy="47" r="11" fill="#6D28D9" stroke="#C4B5FD" strokeWidth="0.9" />
      <path
        d="M49 44h10v2.5a1.5 1.5 0 0 0 0 3V52H49v-2.5a1.5 1.5 0 0 0 0-3V44Z"
        stroke="#EDE9FE"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <rect x="73" y="38" width="88" height="5.5" rx="2.5" fill="#EDE9FE" fillOpacity="0.9" />
      <rect x="73" y="48" width="56" height="3.5" rx="1.5" fill="#C4B5FD" fillOpacity="0.65" />

      {/* Card body + seat indicators */}
      <rect x="44" y="76" width="68" height="4" rx="1.5" fill="#A78BFA" fillOpacity="0.8" />
      <rect x="44" y="86" width="144" height="3.5" rx="1.5" fill="#7C3AED" fillOpacity="0.45" />
      <rect x="44" y="94" width="112" height="3.5" rx="1.5" fill="#7C3AED" fillOpacity="0.4" />

      {[0, 1, 2, 3, 4].map((i) => (
        <rect
          key={i}
          x={44 + i * 20}
          y={112}
          width="14"
          height="11"
          rx="3"
          fill={i < 3 ? "#7C3AED" : "#1E163E"}
          stroke="#A78BFA"
          strokeWidth="0.9"
        />
      ))}
      <text x="148" y="121" fill="#C4B5FD" fontSize="8.5" fontFamily="monospace">
        50 seats
      </text>

      {/* Booking Confirmation Card */}
      <rect
        x="228"
        y="22"
        width="184"
        height="134"
        rx="12"
        fill="#151034"
        stroke="#8B5CF6"
        strokeWidth="1.3"
      />
      <rect x="228" y="22" width="184" height="32" rx="12" fill="#5B21B6" />
      <rect x="228" y="42" width="184" height="12" fill="#5B21B6" />
      <text x="320" y="42" textAnchor="middle" fill="#F5F3FF" fontSize="10" fontWeight="bold" fontFamily="sans-serif">
        Booking Confirmed
      </text>

      {/* Check circle */}
      <circle cx="320" cy="82" r="19" fill="#2E1065" stroke="#34D399" strokeWidth="1.6" />
      <polyline
        points="311,82 317.5,88.5 330,74"
        stroke="#34D399"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <text x="320" y="116" textAnchor="middle" fill="#DDD6FE" fontSize="9" fontFamily="monospace">
        Unit Snapshot: INR 1,499
      </text>
      <rect x="256" y="128" width="128" height="14" rx="7" fill="#1E1445" stroke="#7C3AED" strokeWidth="0.8" />
      <text x="320" y="138" textAnchor="middle" fill="#A78BFA" fontSize="8" fontFamily="monospace">
        2 Tickets · CONFIRMED
      </text>

      {/* Atomic Lock Pill with vector padlock */}
      <rect
        x="116"
        y="168"
        width="208"
        height="28"
        rx="14"
        fill="#1A1240"
        stroke="#8B5CF6"
        strokeWidth="1.1"
      />
      <g transform="translate(131, 175)">
        <rect x="1.5" y="6" width="9" height="7" rx="1.5" stroke="#C4B5FD" strokeWidth="1.2" />
        <path d="M3.5 6V4.2a2.5 2.5 0 0 1 5 0V6" stroke="#C4B5FD" strokeWidth="1.2" />
      </g>
      <text x="229" y="186" textAnchor="middle" fill="#DDD6FE" fontSize="9" fontFamily="monospace">
        SELECT ... FOR UPDATE
      </text>

      <defs>
        <linearGradient id="ev-bg" x1="0" y1="0" x2="440" y2="220" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0C081B" />
          <stop offset="100%" stopColor="#16113A" />
        </linearGradient>
        <radialGradient id="ev-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="ev-card" x1="30" y1="28" x2="206" y2="142" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#261758" />
          <stop offset="100%" stopColor="#171038" />
        </linearGradient>
      </defs>
    </svg>
  );
}

/* ── 3. AirSense — 3D atmospheric globe, AQI arcs & health telemetry ── */
export function AirSenseArtwork({ className }: ArtworkProps) {
  return (
    <svg
      viewBox="0 0 440 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="440" height="220" fill="url(#as-bg)" />
      <circle cx="220" cy="110" r="105" fill="url(#as-glow)" />

      {/* 3D orbital tilt ring + Globe */}
      <ellipse cx="220" cy="110" rx="102" ry="30" stroke="#60A5FA" strokeWidth="1" strokeOpacity="0.32" transform="rotate(-14 220 110)" />
      <circle cx="220" cy="110" r="88" stroke="#1D4ED8" strokeWidth="1" strokeOpacity="0.35" strokeDasharray="4 4" />
      <circle cx="220" cy="110" r="74" stroke="#2563EB" strokeWidth="2" strokeOpacity="0.35" />

      {/* AQI active arc */}
      <circle
        cx="220"
        cy="110"
        r="74"
        fill="none"
        stroke="#10B981"
        strokeWidth="6"
        strokeDasharray="165 465"
        strokeLinecap="round"
        transform="rotate(-110 220 110)"
      />

      {/* 3D Globe */}
      <circle cx="220" cy="110" r="56" fill="url(#as-globe)" stroke="#60A5FA" strokeWidth="1.4" />
      <ellipse cx="220" cy="110" rx="56" ry="18" stroke="#93C5FD" strokeWidth="0.7" strokeOpacity="0.35" />
      <ellipse cx="220" cy="110" rx="56" ry="38" stroke="#93C5FD" strokeWidth="0.6" strokeOpacity="0.22" />
      <ellipse cx="220" cy="110" rx="22" ry="56" stroke="#93C5FD" strokeWidth="0.6" strokeOpacity="0.28" />
      <line x1="220" y1="54" x2="220" y2="166" stroke="#93C5FD" strokeWidth="0.7" strokeOpacity="0.32" />

      {/* Left Health Profile Pills */}
      {[
        { y: 50, label: "Asthma", color: "#F59E0B" },
        { y: 84, label: "Elderly", color: "#60A5FA" },
        { y: 118, label: "Child", color: "#34D399" },
        { y: 152, label: "Outdoor", color: "#A78BFA" },
      ].map(({ y, label, color }) => (
        <g key={label}>
          <rect x="24" y={y} width="82" height="22" rx="11" fill="#0B162C" stroke={color} strokeWidth="0.95" />
          <circle cx="38" cy={y + 11} r="3" fill={color} />
          <text x="69" y={y + 14.5} textAnchor="middle" fill="#E2E8F0" fontSize="9" fontFamily="monospace">
            {label}
          </text>
        </g>
      ))}

      {/* Right Telemetry Cards */}
      <rect x="314" y="48" width="104" height="26" rx="7" fill="#0B162C" stroke="#10B981" strokeWidth="1" />
      <text x="366" y="64.5" textAnchor="middle" fill="#34D399" fontSize="9" fontFamily="monospace">
        PM2.5: 12 ug/m3
      </text>

      <rect x="314" y="84" width="104" height="26" rx="7" fill="#0B162C" stroke="#3B82F6" strokeWidth="1" />
      <text x="366" y="100.5" textAnchor="middle" fill="#93C5FD" fontSize="9" fontFamily="monospace">
        AQI 42 · Good
      </text>

      <rect x="314" y="120" width="104" height="26" rx="7" fill="#0B162C" stroke="#A78BFA" strokeWidth="1" />
      <text x="366" y="136.5" textAnchor="middle" fill="#DDD6FE" fontSize="8.5" fontFamily="monospace">
        WHO/EPA RAG
      </text>

      <rect x="314" y="156" width="104" height="22" rx="7" fill="#0B162C" stroke="#334155" strokeWidth="0.9" />
      <text x="366" y="170" textAnchor="middle" fill="#94A3B8" fontSize="8" fontFamily="monospace">
        Open-Meteo Live
      </text>

      <defs>
        <linearGradient id="as-bg" x1="0" y1="0" x2="440" y2="220" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#080E1E" />
          <stop offset="100%" stopColor="#0A1B36" />
        </linearGradient>
        <radialGradient id="as-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="as-globe" cx="38%" cy="32%" r="68%">
          <stop offset="0%" stopColor="#2563EB" />
          <stop offset="55%" stopColor="#1E3A8A" />
          <stop offset="100%" stopColor="#0B1736" />
        </radialGradient>
      </defs>
    </svg>
  );
}

/* ── 4. Swastik — Connected AI FastMCP hub, voice waves & privacy shield ── */
export function SwastikArtwork({ className }: ArtworkProps) {
  return (
    <svg
      viewBox="0 0 440 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="440" height="220" fill="url(#sw-bg)" />
      <circle cx="220" cy="100" r="95" fill="url(#sw-glow)" />

      {/* 3D Orbital Ring around FastMCP Core */}
      <ellipse cx="220" cy="100" rx="92" ry="34" stroke="#60A5FA" strokeWidth="0.9" strokeOpacity="0.28" transform="rotate(-12 220 100)" />

      {/* Tool domain nodes & links */}
      {[
        { cx: 92, cy: 48, label: "News", color: "#F59E0B" },
        { cx: 220, cy: 30, label: "DSA", color: "#34D399" },
        { cx: 348, cy: 48, label: "Finance", color: "#60A5FA" },
        { cx: 376, cy: 112, label: "Weather", color: "#A78BFA" },
        { cx: 338, cy: 164, label: "Media", color: "#F472B6" },
        { cx: 102, cy: 164, label: "Tasks", color: "#FB923C" },
        { cx: 64, cy: 112, label: "Offline", color: "#4ADE80" },
      ].map(({ cx, cy, label, color }) => (
        <g key={label}>
          <line x1={cx} y1={cy} x2="220" y2="100" stroke={color} strokeWidth="1" strokeOpacity="0.38" strokeDasharray="3 3" />
          <rect x={cx - 28} y={cy - 12} width="56" height="24" rx="12" fill="#0D162C" stroke={color} strokeWidth="1.1" />
          <text x={cx} y={cy + 3.5} textAnchor="middle" fill={color} fontSize="8.5" fontFamily="monospace">
            {label}
          </text>
        </g>
      ))}

      {/* Central FastMCP AI Node */}
      <circle cx="220" cy="100" r="34" fill="#091124" stroke="#60A5FA" strokeWidth="1.8" />
      <circle cx="220" cy="100" r="26" fill="url(#sw-core)" />
      <text x="220" y="97" textAnchor="middle" fill="#F8FAFC" fontSize="10" fontFamily="monospace" fontWeight="bold">
        SWASTIK
      </text>
      <text x="220" y="110" textAnchor="middle" fill="#93C5FD" fontSize="8" fontFamily="monospace">
        11-MCP
      </text>

      {/* Voice waveform */}
      {[-36, -27, -18, -9, 0, 9, 18, 27, 36].map((offset, i) => {
        const h = [6, 11, 16, 22, 26, 22, 16, 11, 6][i];
        return (
          <rect
            key={offset}
            x={218.5 + offset}
            y={156 - h / 2}
            width="3.2"
            height={h}
            rx="1.6"
            fill="#60A5FA"
            fillOpacity="0.82"
          />
        );
      })}

      {/* Privacy Mode pill with vector shield */}
      <rect x="132" y="182" width="176" height="24" rx="12" fill="#0B1A17" stroke="#34D399" strokeWidth="1" />
      <path
        d="M150 188.5l5 2v4c0 3.2-2.1 5.6-5 6.5-2.9-.9-5-3.3-5-6.5v-4l5-2Z"
        stroke="#34D399"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <text x="229" y="197.5" textAnchor="middle" fill="#6EE7B7" fontSize="8.8" fontFamily="monospace">
        Privacy Mode · IndexedDB
      </text>

      <defs>
        <linearGradient id="sw-bg" x1="0" y1="0" x2="440" y2="220" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#080E1E" />
          <stop offset="100%" stopColor="#0E1730" />
        </linearGradient>
        <radialGradient id="sw-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#3B82F6" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="sw-core" cx="40%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#2563EB" />
          <stop offset="100%" stopColor="#0F172A" />
        </radialGradient>
      </defs>
    </svg>
  );
}

/* ── 5. AI Auto Inspection — Industrial CV pipeline & tolerance verdict ── */
export function InspectionArtwork({ className }: ArtworkProps) {
  return (
    <svg
      viewBox="0 0 440 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="440" height="220" fill="url(#ai-bg)" />

      {/* Engineering blueprint grid */}
      <g opacity="0.12" stroke="#94A3B8" strokeWidth="0.5">
        <line x1="0" y1="40" x2="440" y2="40" />
        <line x1="0" y1="80" x2="440" y2="80" />
        <line x1="0" y1="120" x2="440" y2="120" />
        <line x1="0" y1="160" x2="440" y2="160" />
      </g>

      {/* 5-Stage Pipeline Cards */}
      {[
        { x: 22, label: "Raw", color: "#64748B" },
        { x: 102, label: "Gray", color: "#94A3B8" },
        { x: 182, label: "Edge", color: "#F59E0B" },
        { x: 262, label: "Contour", color: "#3B82F6" },
        { x: 342, label: "Verdict", color: "#10B981" },
      ].map(({ x, label, color }, i) => (
        <g key={label}>
          <rect x={x} y={28} width="68" height="68" rx="8" fill="#0E172B" stroke={color} strokeWidth="1.2" />
          <text x={x + 34} y={44} textAnchor="middle" fill={color} fontSize="8.5" fontFamily="monospace" fontWeight="bold">
            {label}
          </text>
          {label === "Raw" && (
            <rect x={x + 17} y={53} width="34" height="26" rx="3" fill="#1E293B" stroke="#64748B" strokeWidth="1" />
          )}
          {label === "Gray" && (
            <rect x={x + 17} y={53} width="34" height="26" rx="3" fill="#334155" stroke="#94A3B8" strokeWidth="1" />
          )}
          {label === "Edge" && (
            <polyline
              points={`${x + 14},75 ${x + 25},58 ${x + 35},70 ${x + 45},54 ${x + 54},68`}
              stroke="#F59E0B"
              strokeWidth="1.6"
            />
          )}
          {label === "Contour" && (
            <>
              <rect x={x + 16} y={53} width="36" height="26" rx="3" stroke="#3B82F6" strokeWidth="1.4" strokeDasharray="3 2" />
              <line x1={x + 16} y1={85} x2={x + 52} y2={85} stroke="#60A5FA" strokeWidth="1" />
            </>
          )}
          {label === "Verdict" && (
            <>
              <rect x={x + 15} y={53} width="38" height="26" rx="4" fill="#064E3B" fillOpacity="0.45" stroke="#10B981" strokeWidth="1.3" />
              <text x={x + 34} y={69} textAnchor="middle" fill="#34D399" fontSize="9" fontWeight="bold" fontFamily="monospace">
                PASS
              </text>
            </>
          )}
          {i < 4 && <line x1={x + 70} y1={62} x2={x + 80} y2={62} stroke="#475569" strokeWidth="1.5" />}
        </g>
      ))}

      {/* Precision measurement bar */}
      <rect x="22" y="118" width="234" height="32" rx="8" fill="#0E172B" stroke="#3B82F6" strokeOpacity="0.6" strokeWidth="1" />
      <text x="139" y="138" textAnchor="middle" fill="#93C5FD" fontSize="9.2" fontFamily="monospace">
        Measured: 24.3mm · Nominal: 24.0mm
      </text>

      {/* Tolerance result */}
      <rect x="268" y="118" width="150" height="32" rx="8" fill="#07281C" stroke="#10B981" strokeWidth="1.1" />
      <polyline points="282,134 287,139 296,129" stroke="#34D399" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <text x="352" y="138" textAnchor="middle" fill="#6EE7B7" fontSize="9.5" fontFamily="monospace" fontWeight="bold">
        PASS (±0.3mm)
      </text>

      {/* Competition recognition pill with vector trophy */}
      <rect x="92" y="168" width="256" height="28" rx="14" fill="#1E1807" stroke="#F59E0B" strokeWidth="1.1" />
      <path
        d="M114 176h8v4a4 4 0 0 1-8 0v-4Zm0 1h-3v2a2 2 0 0 0 3 1.7m8-3.7h3v2a2 2 0 0 1-3 1.7m-4 3.3v3m-3 0h6"
        stroke="#FBBF24"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <text x="230" y="186" textAnchor="middle" fill="#FDE68A" fontSize="9.5" fontFamily="monospace">
        TE AI Cup 2026 · 3rd Place
      </text>

      <defs>
        <linearGradient id="ai-bg" x1="0" y1="0" x2="440" y2="220" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#080E1E" />
          <stop offset="100%" stopColor="#10192F" />
        </linearGradient>
      </defs>
    </svg>
  );
}

/* ── 6. Diagravix AI — 3D interconnected React Flow nodes & exports ── */
export function DiagravixArtwork({ className }: ArtworkProps) {
  return (
    <svg
      viewBox="0 0 440 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="440" height="220" fill="url(#dg-bg)" />

      {/* Prompt Input Card */}
      <rect x="22" y="30" width="154" height="74" rx="10" fill="#0E172B" stroke="#3B82F6" strokeOpacity="0.7" strokeWidth="1.1" />
      <rect x="34" y="42" width="128" height="4.5" rx="2" fill="#475569" />
      <rect x="34" y="53" width="96" height="4.5" rx="2" fill="#334155" />
      <rect x="34" y="64" width="114" height="4.5" rx="2" fill="#334155" />
      <rect x="34" y="79" width="112" height="16" rx="6" fill="#172554" stroke="#3B82F6" strokeWidth="0.8" />
      <text x="90" y="90" textAnchor="middle" fill="#93C5FD" fontSize="8" fontFamily="monospace">
        Generate Diagram
      </text>

      {/* Connector from prompt to graph */}
      <path d="M178 67 C205 67 205 50 234 50" stroke="#60A5FA" strokeWidth="1.5" strokeDasharray="4 3" />
      <rect x="184" y="72" width="44" height="14" rx="7" fill="#172554" stroke="#3B82F6" strokeWidth="0.7" />
      <text x="206" y="81.5" textAnchor="middle" fill="#93C5FD" fontSize="7.5" fontFamily="monospace">
        Zod
      </text>

      {/* React Flow 3D Nodes */}
      <g>
        <rect x="236" y="34" width="76" height="30" rx="7" fill="#172554" stroke="#3B82F6" strokeWidth="1.3" />
        <text x="274" y="52.5" textAnchor="middle" fill="#DBEAFE" fontSize="9" fontFamily="monospace">
          API Gateway
        </text>

        <rect x="340" y="34" width="76" height="30" rx="7" fill="#1E1B4B" stroke="#8B5CF6" strokeWidth="1.3" />
        <text x="378" y="52.5" textAnchor="middle" fill="#DDD6FE" fontSize="9" fontFamily="monospace">
          Groq / LLM
        </text>

        <rect x="236" y="96" width="76" height="30" rx="7" fill="#172554" stroke="#60A5FA" strokeWidth="1.3" />
        <text x="274" y="114.5" textAnchor="middle" fill="#BFDBFE" fontSize="9" fontFamily="monospace">
          React Flow
        </text>

        <rect x="340" y="96" width="76" height="30" rx="7" fill="#062B22" stroke="#10B981" strokeWidth="1.3" />
        <text x="378" y="114.5" textAnchor="middle" fill="#6EE7B7" fontSize="9" fontFamily="monospace">
          6 Exports
        </text>

        <line x1="312" y1="49" x2="340" y2="49" stroke="#60A5FA" strokeWidth="1.2" />
        <line x1="274" y1="64" x2="274" y2="96" stroke="#60A5FA" strokeWidth="1.2" />
        <line x1="378" y1="64" x2="378" y2="96" stroke="#8B5CF6" strokeWidth="1.2" />
        <line x1="312" y1="111" x2="340" y2="111" stroke="#34D399" strokeWidth="1.2" />
      </g>

      {/* Export Bar */}
      <rect x="22" y="146" width="396" height="24" rx="7" fill="#0E172B" stroke="#1E3A8A" strokeWidth="0.9" />
      {["PNG", "SVG", "PDF", "Mermaid", "PlantUML", "JSON"].map((fmt, i) => (
        <text
          key={fmt}
          x={52 + i * 66}
          y="161.5"
          textAnchor="middle"
          fill={i < 3 ? "#60A5FA" : "#C4B5FD"}
          fontSize="9"
          fontFamily="monospace"
        >
          {fmt}
        </text>
      ))}

      {/* Bottom chips */}
      <rect x="22" y="182" width="124" height="20" rx="10" fill="#0E172B" stroke="#F59E0B" strokeOpacity="0.6" strokeWidth="0.8" />
      <text x="84" y="195" textAnchor="middle" fill="#FDE68A" fontSize="8.5" fontFamily="monospace">
        Groq + Gemini Fallback
      </text>

      <rect x="158" y="182" width="124" height="20" rx="10" fill="#0E172B" stroke="#8B5CF6" strokeOpacity="0.6" strokeWidth="0.8" />
      <text x="220" y="195" textAnchor="middle" fill="#DDD6FE" fontSize="8.5" fontFamily="monospace">
        IP Rate Limited
      </text>

      <rect x="294" y="182" width="124" height="20" rx="10" fill="#0E172B" stroke="#10B981" strokeOpacity="0.6" strokeWidth="0.8" />
      <text x="356" y="195" textAnchor="middle" fill="#6EE7B7" fontSize="8.5" fontFamily="monospace">
        Firebase Share
      </text>

      <defs>
        <linearGradient id="dg-bg" x1="0" y1="0" x2="440" y2="220" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#080E1E" />
          <stop offset="100%" stopColor="#0E1730" />
        </linearGradient>
      </defs>
    </svg>
  );
}

/* ── 7. Event Management System — Calendar/Domain invariants & TDD Cycle ── */
export function EventMgmtArtwork({ className }: ArtworkProps) {
  return (
    <svg
      viewBox="0 0 440 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="440" height="220" fill="url(#em-bg)" />

      {/* Left: Clean Event Schedule & Domain Entities */}
      <rect x="24" y="26" width="166" height="168" rx="12" fill="#0F172A" stroke="#7C3AED" strokeOpacity="0.65" strokeWidth="1.2" />
      <rect x="24" y="26" width="166" height="32" rx="12" fill="#4C1D95" fillOpacity="0.6" />
      <rect x="24" y="46" width="166" height="12" fill="#4C1D95" fillOpacity="0.6" />
      <text x="107" y="46" textAnchor="middle" fill="#EDE9FE" fontSize="9.5" fontFamily="monospace" fontWeight="bold">
        Domain Architecture
      </text>

      <rect x="38" y="70" width="138" height="26" rx="6" fill="#171E38" stroke="#8B5CF6" strokeOpacity="0.5" strokeWidth="0.9" />
      <text x="48" y="86.5" fill="#DDD6FE" fontSize="8.5" fontFamily="monospace">
        Event · Schedule · Venue
      </text>

      <rect x="38" y="104" width="138" height="26" rx="6" fill="#171E38" stroke="#8B5CF6" strokeOpacity="0.5" strokeWidth="0.9" />
      <text x="48" y="120.5" fill="#DDD6FE" fontSize="8.5" fontFamily="monospace">
        Registration · Attendee
      </text>

      <rect x="38" y="138" width="138" height="26" rx="6" fill="#171E38" stroke="#8B5CF6" strokeOpacity="0.5" strokeWidth="0.9" />
      <text x="48" y="154.5" fill="#DDD6FE" fontSize="8.5" fontFamily="monospace">
        Capacity Invariants
      </text>

      {/* Right: Vector TDD Cycle */}
      <path d="M314 52 L390 156 L238 156 Z" fill="none" stroke="#8B5CF6" strokeWidth="1.4" strokeDasharray="5 3" strokeOpacity="0.55" />

      {/* RED */}
      <circle cx="314" cy="48" r="24" fill="#2A0B12" stroke="#EF4444" strokeWidth="1.8" />
      <circle cx="314" cy="39" r="3" fill="#EF4444" />
      <text x="314" y="51" textAnchor="middle" fill="#FCA5A5" fontSize="8.5" fontFamily="monospace" fontWeight="bold">
        RED
      </text>
      <text x="314" y="61" textAnchor="middle" fill="#F87171" fontSize="7" fontFamily="monospace">
        Test
      </text>

      {/* GREEN */}
      <circle cx="388" cy="156" r="24" fill="#07281C" stroke="#10B981" strokeWidth="1.8" />
      <circle cx="388" cy="147" r="3" fill="#10B981" />
      <text x="388" y="159" textAnchor="middle" fill="#6EE7B7" fontSize="8.5" fontFamily="monospace" fontWeight="bold">
        GREEN
      </text>
      <text x="388" y="169" textAnchor="middle" fill="#34D399" fontSize="7" fontFamily="monospace">
        Pass
      </text>

      {/* REFACTOR */}
      <circle cx="240" cy="156" r="24" fill="#1A1240" stroke="#A78BFA" strokeWidth="1.8" />
      <circle cx="240" cy="147" r="3" fill="#A78BFA" />
      <text x="240" y="159" textAnchor="middle" fill="#DDD6FE" fontSize="7.5" fontFamily="monospace" fontWeight="bold">
        CLEAN
      </text>
      <text x="240" y="169" textAnchor="middle" fill="#C4B5FD" fontSize="7" fontFamily="monospace">
        Refactor
      </text>

      <defs>
        <linearGradient id="em-bg" x1="0" y1="0" x2="440" y2="220" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#090D1D" />
          <stop offset="100%" stopColor="#141133" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function ProjectArtwork({
  slug,
  className,
}: {
  slug: string;
  className?: string;
}) {
  switch (slug) {
    case "hirelens-ai":             return <HireLensArtwork className={className} />;
    case "eventra":                 return <EventraArtwork className={className} />;
    case "airsense":                return <AirSenseArtwork className={className} />;
    case "swastik":                 return <SwastikArtwork className={className} />;
    case "ai-auto-inspection":      return <InspectionArtwork className={className} />;
    case "diagravix-ai":            return <DiagravixArtwork className={className} />;
    case "event-management-system": return <EventMgmtArtwork className={className} />;
    default:                        return null;
  }
}
