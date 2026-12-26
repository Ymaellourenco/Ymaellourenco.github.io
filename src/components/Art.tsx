// Hand-drawn style illustrations, all original SVG (no image files).
// Shared look: thick navy outline, flat fills, a few hatch strokes.
import type { CSSProperties } from "react";

const O = "#0d0f3a"; // outline
const ow = 4;

type P = { className?: string; style?: CSSProperties };

/* ---------- Background swirls (brush strokes) ---------- */
export function Swirls({ className }: P) {
  const arcs = [
    "M-200 380 C 300 120, 900 80, 1700 300",
    "M-200 620 C 400 420, 1100 380, 1700 640",
    "M-200 900 C 500 760, 1000 760, 1700 980",
    "M-200 1180 C 300 1040, 1200 1000, 1700 1220",
    "M-100 160 C 400 -20, 1000 -20, 1700 120",
  ];
  return (
    <svg className={className} viewBox="0 0 1500 1300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      {arcs.map((d, i) => (
        <g key={i}>
          <path d={d} fill="none" stroke="#1b20a6" strokeWidth={70 + (i % 3) * 30} strokeLinecap="round" opacity="0.5" />
          <path d={d} fill="none" stroke="#4b52e6" strokeWidth="5" strokeLinecap="round" opacity="0.55" strokeDasharray="160 60 40 90" />
          <path d={d} transform="translate(0 38)" fill="none" stroke="#6a70ff" strokeWidth="2.5" strokeLinecap="round" opacity="0.45" strokeDasharray="90 140" />
        </g>
      ))}
    </svg>
  );
}

/* ---------- Sparkles and little doodles ---------- */
export function Sparkle({ className, style, kind = "star" }: P & { kind?: "star" | "plus" | "ring" }) {
  return (
    <svg className={className} style={style} viewBox="0 0 40 40" aria-hidden="true">
      {kind === "star" && (
        <path d="M20 3 C21 15 25 19 37 20 C25 21 21 25 20 37 C19 25 15 21 3 20 C15 19 19 15 20 3Z" fill="none" stroke="#f4f1ff" strokeWidth="2" strokeLinejoin="round" />
      )}
      {kind === "plus" && <path d="M20 6 V34 M6 20 H34" stroke="#f4f1ff" strokeWidth="2.5" strokeLinecap="round" />}
      {kind === "ring" && <circle cx="20" cy="20" r="8" fill="none" stroke="#f4f1ff" strokeWidth="2" />}
    </svg>
  );
}

/* ---------- Torre de Belém (Lisbon) ---------- */
export function BelemTower({ className, style }: P) {
  const stone = "#f3dca8";
  const shade = "#d7b373";
  const merlons = (x0: number, x1: number, y: number, n: number, h = 22) =>
    Array.from({ length: n }, (_, i) => {
      const w = (x1 - x0) / n;
      const x = x0 + i * w + 3;
      return <path key={`${y}-${i}`} d={`M${x} ${y} v-${h - 8} q${(w - 6) / 2} -10 ${w - 6} 0 v${h - 8}z`} fill={stone} stroke={O} strokeWidth={3} />;
    });
  const garita = (cx: number, y: number, s = 1) => (
    <g key={`g${cx}-${y}`} transform={`translate(${cx} ${y}) scale(${s})`}>
      <rect x="-13" y="-40" width="26" height="44" fill={stone} stroke={O} strokeWidth={3} />
      <path d="M-15 -40 Q0 -78 15 -40Z" fill="#e9c98a" stroke={O} strokeWidth={3} />
      <path d="M0 -70 v-12" stroke={O} strokeWidth={3} />
      <circle cx="0" cy="-84" r="4" fill="#f6c445" stroke={O} strokeWidth={2} />
      <path d="M-6 -28 v18 M6 -28 v18" stroke={O} strokeWidth={2.5} />
    </g>
  );
  return (
    <svg className={className} style={style} viewBox="0 0 320 640" aria-label="Torre de Belém, Lisbon" role="img">
      {/* tower top */}
      {merlons(70, 250, 118, 7)}
      {garita(70, 120, 0.9)}
      {garita(250, 120, 0.9)}
      <rect x="74" y="118" width="172" height="330" fill={stone} stroke={O} strokeWidth={ow} />
      <path d="M200 118 h46 v330 h-46z" fill={shade} opacity="0.55" />
      {/* hatching */}
      {[150, 175, 330, 355, 400].map((y) => (
        <path key={y} d={`M210 ${y} l28 -14 M214 ${y + 12} l24 -12`} stroke={O} strokeWidth={1.6} opacity="0.5" />
      ))}
      {/* floor bands */}
      {[190, 300, 380].map((y) => (
        <path key={y} d={`M74 ${y} h172`} stroke={O} strokeWidth={3} />
      ))}
      {/* small arched windows */}
      {[
        [120, 150],
        [190, 150],
        [160, 330],
        [110, 410],
        [205, 410],
      ].map(([x, y]) => (
        <path key={`${x}${y}`} d={`M${x - 9} ${y + 24} v-16 q9 -14 18 0 v16z`} fill="#3b2a6b" stroke={O} strokeWidth={3} />
      ))}
      {/* Order of Christ cross */}
      <path d="M152 200 h16 l-2 8 h8 v6 h-8 l2 8 h-16 l2 -8 h-8 v-6 h8z" fill="#d6453b" stroke={O} strokeWidth={2} />
      {/* loggia with arches and balcony */}
      <rect x="92" y="226" width="136" height="66" fill="#e9c98a" stroke={O} strokeWidth={3} />
      {[0, 1, 2, 3].map((i) => (
        <path key={i} d={`M${100 + i * 32} 290 v-36 q12 -20 24 0 v36`} fill="#2d1f5e" stroke={O} strokeWidth={3} />
      ))}
      <rect x="84" y="282" width="152" height="14" rx="3" fill={stone} stroke={O} strokeWidth={3} />
      {Array.from({ length: 13 }, (_, i) => (
        <path key={i} d={`M${90 + i * 11.5} 284 v10`} stroke={O} strokeWidth={2} />
      ))}
      {/* bastion */}
      {merlons(18, 302, 452, 10, 26)}
      <path d="M18 448 h284 v170 h-284z" fill={stone} stroke={O} strokeWidth={ow} />
      <path d="M232 448 h70 v170 h-70z" fill={shade} opacity="0.55" />
      {[48, 110, 172, 234].map((x) => (
        <path key={x} d={`M${x} 540 v-22 q14 -18 28 0 v22z`} fill="#2d1f5e" stroke={O} strokeWidth={3} />
      ))}
      {[48, 108, 168, 228, 288].map((x) => (
        <path key={x} d={`M${x - 20} ${585} h40`} stroke={O} strokeWidth={2} opacity="0.5" />
      ))}
      {garita(18, 454)}
      {garita(302, 454)}
      {/* water line */}
      <path d="M0 612 q20 -10 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0" fill="none" stroke="#5aa9ff" strokeWidth={5} strokeLinecap="round" />
      <path d="M0 628 q20 -10 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0" fill="none" stroke="#3b7be0" strokeWidth={4} strokeLinecap="round" />
    </svg>
  );
}

/* ---------- Phone showing the SOS+ app ---------- */
export function SosPhone({ className, style }: P) {
  return (
    <svg className={className} style={style} viewBox="0 0 220 340" role="img" aria-label="Phone showing the SOS Mais app">
      <rect x="30" y="20" width="160" height="300" rx="26" fill="#9fb7d8" stroke={O} strokeWidth={ow} />
      <rect x="42" y="40" width="136" height="260" rx="14" fill="#0f1f4d" stroke={O} strokeWidth={3} />
      <rect x="88" y="28" width="44" height="6" rx="3" fill={O} />
      <text x="58" y="68" fill="#fff6dc" fontFamily="'Bruno Ace', sans-serif" fontSize="16">SOS+</text>
      <circle cx="110" cy="150" r="50" fill="#e8453c" stroke={O} strokeWidth={3} />
      <circle cx="110" cy="150" r="62" fill="none" stroke="#e8453c" strokeWidth={3} opacity="0.5" className="pulse" />
      <text x="110" y="160" textAnchor="middle" fill="#fff" fontFamily="'Bruno Ace', sans-serif" fontSize="26">SOS</text>
      {[0, 1, 2].map((i) => (
        <rect key={i} x="56" y={222 + i * 24} width={108 - i * 18} height="12" rx="6" fill="#2a3f80" />
      ))}
      <path d="M150 226 l8 8 l14 -16" stroke="#7fe0a1" strokeWidth={4} fill="none" strokeLinecap="round" />
    </svg>
  );
}

/* ---------- Glass orb with a DNA helix inside ---------- */
export function DnaOrb({ className, style }: P) {
  const pts = Array.from({ length: 9 }, (_, i) => {
    const y = 60 + i * 15;
    const x = Math.sin(i * 0.8) * 30;
    return { y, x };
  });
  return (
    <svg className={className} style={style} viewBox="0 0 240 260" role="img" aria-label="Glass orb with a DNA helix">
      <ellipse cx="120" cy="222" rx="80" ry="22" fill="#6b3f2a" stroke={O} strokeWidth={ow} />
      <path d="M50 222 q70 40 140 0" fill="#8a5636" stroke={O} strokeWidth={3} />
      <circle cx="120" cy="125" r="96" fill="#7fd6ff" fillOpacity="0.22" stroke={O} strokeWidth={ow} />
      {pts.map((p, i) => (
        <g key={i}>
          <path d={`M${120 + p.x} ${p.y} H${120 - p.x}`} stroke={i === 5 ? "#ff6a4d" : "#c6f0ff"} strokeWidth={i === 5 ? 5 : 3} />
          <circle cx={120 + p.x} cy={p.y} r="6" fill="#ff8fb1" stroke={O} strokeWidth={2.5} />
          <circle cx={120 - p.x} cy={p.y} r="6" fill="#8cf0c0" stroke={O} strokeWidth={2.5} />
        </g>
      ))}
      <path d="M62 80 q18 -40 60 -48" fill="none" stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity="0.7" />
      <path d="M58 104 q2 -8 6 -14" fill="none" stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity="0.7" />
    </svg>
  );
}

/* ---------- Planet with ring ---------- */
export function Planet({ className, style, hue = "#e0884a", ring = true }: P & { hue?: string; ring?: boolean }) {
  return (
    <svg className={className} style={style} viewBox="0 0 200 200" aria-hidden="true">
      {ring && <ellipse cx="100" cy="104" rx="96" ry="24" fill="none" stroke="#f6c445" strokeWidth={6} />}
      <circle cx="100" cy="100" r="62" fill={hue} stroke={O} strokeWidth={ow} />
      <path d="M44 84 q56 18 112 0 M42 112 q58 18 116 0" fill="none" stroke={O} strokeWidth={3} opacity="0.45" />
      <path d="M70 60 q20 -14 44 -10" fill="none" stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity="0.5" />
      {ring && <path d="M4 104 q96 52 192 0" fill="none" stroke="#f6c445" strokeWidth={6} />}
    </svg>
  );
}

/* ---------- Heart mascot with a planet ring ---------- */
export function HeartMascot({ className, style }: P) {
  return (
    <svg className={className} style={style} viewBox="0 0 300 260" role="img" aria-label="Heart mascot">
      <ellipse cx="150" cy="160" rx="140" ry="38" fill="#f0a58f" stroke={O} strokeWidth={ow} />
      <ellipse cx="150" cy="160" rx="112" ry="24" fill="none" stroke={O} strokeWidth={2} opacity="0.4" />
      <path d="M150 232 C 60 170, 52 110, 80 78 C 106 50, 140 58, 150 86 C 160 58, 194 50, 220 78 C 248 110, 240 170, 150 232Z" fill="#ef5a5a" stroke={O} strokeWidth={ow} />
      <path d="M96 92 q10 -16 28 -14" fill="none" stroke="#fff" strokeWidth={7} strokeLinecap="round" opacity="0.55" />
      <circle cx="128" cy="130" r="7" fill={O} />
      <circle cx="172" cy="130" r="7" fill={O} />
      <path d="M140 146 q10 10 20 0" fill="none" stroke={O} strokeWidth={4} strokeLinecap="round" />
      <ellipse cx="112" cy="148" rx="10" ry="6" fill="#ff9aa8" />
      <ellipse cx="188" cy="148" rx="10" ry="6" fill="#ff9aa8" />
      {/* front half of the ring */}
      <path d="M10 160 C 30 205, 270 205, 290 160" fill="none" stroke={O} strokeWidth={ow} />
      <path d="M14 162 C 40 196, 260 196, 286 162 L 286 170 C 260 206, 40 206, 14 170Z" fill="#f0a58f" stroke={O} strokeWidth={3} />
    </svg>
  );
}

/* ---------- Antenna with rings, sits on top of a sign ---------- */
export function Antenna({ className, style }: P) {
  return (
    <svg className={className} style={style} viewBox="0 0 80 120" aria-hidden="true">
      <path d="M40 118 V28" stroke={O} strokeWidth={5} />
      <path d="M40 118 V28" stroke="#4aa3e8" strokeWidth={2} />
      <ellipse cx="40" cy="78" rx="26" ry="7" fill="none" stroke="#f6c445" strokeWidth={4} />
      <ellipse cx="40" cy="56" rx="20" ry="6" fill="none" stroke="#f6c445" strokeWidth={4} />
      <circle cx="40" cy="20" r="10" fill="#f6c445" stroke={O} strokeWidth={3} />
      <circle cx="37" cy="17" r="3" fill="#fff" opacity="0.8" />
    </svg>
  );
}

/* ---------- Marquee arrow with blinking bulbs ---------- */
export function BulbArrow({ className, style }: P) {
  const bulbs = [
    [80, 92], [140, 70], [200, 62], [260, 60], [320, 60], [380, 60], [440, 60],
    [70, 150], [86, 205],
  ];
  return (
    <svg className={className} style={style} viewBox="0 0 640 260" aria-hidden="true">
      <path d="M120 250 V150 Q120 40 240 40 H520 L500 0 L630 72 L500 150 L520 104 H250 Q190 104 190 160 V250Z" fill="#c43a2e" stroke={O} strokeWidth={ow} strokeLinejoin="round" />
      <path d="M136 240 V152 Q136 58 240 58" fill="none" stroke="#e86a52" strokeWidth={6} strokeLinecap="round" opacity="0.7" />
      {bulbs.map(([x, y], i) => (
        <g key={i} className="bulb" style={{ animationDelay: `${(i % 3) * 0.35}s` }}>
          <circle cx={x} cy={y} r="15" fill="#ffd34d" stroke={O} strokeWidth={3} />
          <circle cx={x - 4} cy={y - 4} r="4" fill="#fff8d6" />
        </g>
      ))}
    </svg>
  );
}

/* ---------- ECG monitor line (draws itself) ---------- */
export function Ecg({ className }: P) {
  return (
    <svg className={className} viewBox="0 0 600 160" preserveAspectRatio="none" aria-hidden="true">
      <path
        className="ecg"
        d="M0 90 H120 L140 90 L155 60 L170 90 L190 90 L205 20 L222 140 L238 90 L270 90 L290 72 L312 90 H420 L440 90 L455 60 L470 90 L490 90 L505 20 L522 140 L538 90 L570 90 L590 72 L600 90"
        fill="none"
        stroke="#7fe0a1"
        strokeWidth="5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/* ---------- Rocket for the footer ---------- */
export function Rocket({ className, style }: P) {
  return (
    <svg className={className} style={style} viewBox="0 0 200 360" role="img" aria-label="Rocket">
      <path d="M70 250 q30 80 30 100 q0 -20 30 -100z" fill="#ffb347" stroke={O} strokeWidth={3} className="flame" />
      <path d="M100 10 C 150 60, 158 150, 140 250 H60 C 42 150, 50 60, 100 10Z" fill="#f4f1ea" stroke={O} strokeWidth={ow} />
      <path d="M118 40 C 140 80, 146 160, 134 246" fill="none" stroke="#cfc8bb" strokeWidth={10} opacity="0.8" />
      <path d="M60 180 L20 250 L62 240Z M140 180 L180 250 L138 240Z" fill="#e8453c" stroke={O} strokeWidth={ow} strokeLinejoin="round" />
      <circle cx="100" cy="110" r="26" fill="#7fd6ff" stroke={O} strokeWidth={ow} />
      <path d="M92 150 h16 v10 h10 v16 h-10 v10 h-16 v-10 h-10 v-16 h10z" fill="#e8453c" stroke={O} strokeWidth={2.5} />
      <path d="M90 100 q4 -8 12 -8" fill="none" stroke="#fff" strokeWidth={5} strokeLinecap="round" />
    </svg>
  );
}

/* ---------- Line icons for the orbit tiles ---------- */
export function Icon({ name }: { name: string }) {
  const s = { fill: "none", stroke: "#fff6dc", strokeWidth: 6, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  switch (name) {
    case "dna":
      return (
        <g {...s}>
          <path d="M32 10 C 32 32, 68 28, 68 50 S 32 68, 32 90" />
          <path d="M68 10 C 68 32, 32 28, 32 50 S 68 68, 68 90" strokeOpacity="0.75" />
          <path d="M36 22 h28 M44 38 h12 M44 62 h12 M36 78 h28" strokeWidth="4" />
        </g>
      );
    case "cross":
      return <path {...s} d="M40 18 h20 v22 h22 v20 h-22 v22 h-20 v-22 h-22 v-20 h22z" />;
    case "phone":
      return (
        <g {...s}>
          <rect x="30" y="14" width="40" height="72" rx="8" />
          <path d="M44 76 h12" />
          <path d="M50 34 v18 M41 43 h18" />
        </g>
      );
    case "steth":
      return (
        <g {...s}>
          <path d="M28 16 v24 a18 18 0 0 0 36 0 v-24" />
          <path d="M46 58 v8 a14 14 0 0 0 28 0 v-10" />
          <circle cx="74" cy="48" r="8" />
        </g>
      );
    case "globe":
      return (
        <g {...s}>
          <circle cx="50" cy="50" r="34" />
          <path d="M16 50 h68 M50 16 c-18 20 -18 48 0 68 M50 16 c18 20 18 48 0 68" />
        </g>
      );
    case "medal":
      return (
        <g {...s}>
          <path d="M34 14 l12 28 M66 14 l-12 28" />
          <circle cx="50" cy="62" r="22" />
          <path d="M50 52 l4 8 l9 1 l-7 6 l2 9 l-8 -5 l-8 5 l2 -9 l-7 -6 l9 -1z" strokeWidth="4" />
        </g>
      );
    case "code":
      return <path {...s} d="M36 28 L16 50 L36 72 M64 28 L84 50 L64 72 M56 22 L44 78" />;
    case "trophy":
      return (
        <g {...s}>
          <path d="M32 18 h36 v20 a18 18 0 0 1 -36 0z" />
          <path d="M32 26 h-12 a10 12 0 0 0 14 18 M68 26 h12 a10 12 0 0 1 -14 18" />
          <path d="M50 56 v14 M36 82 h28 M40 70 h20 v12 h-20z" />
        </g>
      );
    default:
      return null;
  }
}

/* ---------- Octagon tile with depth ---------- */
export function Octagon({ color, side, icon }: { color: string; side: string; icon: string }) {
  const oct = "M44 6 H116 L154 44 V116 L116 154 H44 L6 116 V44Z";
  return (
    <svg viewBox="0 0 172 172" aria-hidden="true">
      <path d={oct} transform="translate(14 14)" fill={side} stroke={O} strokeWidth={ow} strokeLinejoin="round" />
      <path d="M154 44 L168 58 V130 L130 168 H58 L44 154 H116 L154 116Z" fill={side} stroke={O} strokeWidth={3} strokeLinejoin="round" />
      <path d={oct} fill={color} stroke={O} strokeWidth={ow} strokeLinejoin="round" />
      <path d="M26 46 L48 22 H96" fill="none" stroke="#ffffff" strokeWidth={5} strokeLinecap="round" opacity="0.35" />
      <g transform="translate(30 30)">
        <Icon name={icon} />
      </g>
    </svg>
  );
}
