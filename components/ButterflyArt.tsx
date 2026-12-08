// The butterfly drawing, shared by the envelope (EnvButterflies) and the garden (ButterflyGarden).
// Wings flap in 3D through CSS (globals.css .bfly); --flap sets the wingbeat.
// Five tones from the wedding motif: Dusty Blush, Terracotta, Deep Cocoa, Beige Taupe and Warm Ivory.

type Tone = {
  wing: [string, string, string, string, string]; // gradient from the body out to the wing edge
  stroke: string; band: string; vein: string; eye: string; spot: string;
};
export const BUTTERFLY_TONES: Tone[] = [
  { wing: ["#a8705a", "#d3a39a", "#e9cdc7", "#f6e8e4", "#c99a90"], stroke: "#9a6a5c", band: "#a86f63", vein: "#7d5247", eye: "#9b6556", spot: "#fff7f4" }, // dusty blush
  { wing: ["#8a4f3a", "#b97a60", "#d9a58c", "#f0d6c8", "#b07058"], stroke: "#86513d", band: "#8f553f", vein: "#6a3e2e", eye: "#7c4836", spot: "#fdf1ea" }, // terracotta
  { wing: ["#4e3026", "#6f4636", "#9a6c58", "#cfae9c", "#6a4334"], stroke: "#4a2e24", band: "#43291f", vein: "#3a2219", eye: "#3f261d", spot: "#f2e4da" }, // deep cocoa
  { wing: ["#7a6155", "#a88f82", "#cbb3a6", "#ebdfd7", "#a3897b"], stroke: "#7a6052", band: "#7d6356", vein: "#5c463b", eye: "#74594b", spot: "#fbf5f1" }, // beige taupe
  { wing: ["#a98a7a", "#d9c4b6", "#efe3da", "#fbf6f2", "#cdb3a3"], stroke: "#a88674", band: "#b08f7d", vein: "#8a6b5b", eye: "#a4826f", spot: "#ffffff" }, // warm ivory
];
const toneOf = (i: number) => BUTTERFLY_TONES[((i % BUTTERFLY_TONES.length) + BUTTERFLY_TONES.length) % BUTTERFLY_TONES.length];

export function ButterflyArt({ id, tone = 0 }: { id: string; tone?: number }) {
  const t = toneOf(tone);
  return (
    <span className="bf">
      <span className="bf-wing bf-l"><Wing id={`l${id}`} t={t} /></span>
      <span className="bf-wing bf-r"><Wing id={`r${id}`} t={t} /></span>
      <Body />
    </span>
  );
}

// one wing (the left one; the right is the same, mirrored in CSS): forewing + hindwing, body edge at x=100
function Wing({ id, t }: { id: string; t: Tone }) {
  return (
    <svg viewBox="0 0 100 110" aria-hidden>
      <defs>
        <radialGradient id={`bfg-${id}`} cx="100" cy="52" r="100" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor={t.wing[0]} />
          <stop offset=".2" stopColor={t.wing[1]} />
          <stop offset=".5" stopColor={t.wing[2]} />
          <stop offset=".82" stopColor={t.wing[3]} />
          <stop offset="1" stopColor={t.wing[4]} />
        </radialGradient>
        <linearGradient id={`bfs-${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".5" />
          <stop offset=".5" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
      </defs>
      {/* hindwing (behind) */}
      <path d="M100 56 C 76 55, 48 62, 34 76 C 22 88, 26 104, 42 104 C 50 104, 56 99, 60 94 C 72 86, 88 74, 100 62 Z"
        fill={`url(#bfg-${id})`} stroke={t.stroke} strokeOpacity=".75" strokeWidth="1.2" />
      {/* forewing */}
      <path d="M100 48 C 82 22, 52 2, 14 1 C 4 1, 0 8, 3 18 C 8 34, 26 46, 48 51 C 66 55, 86 55, 100 54 Z"
        fill={`url(#bfg-${id})`} stroke={t.stroke} strokeOpacity=".8" strokeWidth="1.2" />
      {/* darker margin band along the forewing tip, with pale marginal spots */}
      <path d="M14 1 C 4 1, 0 8, 3 18 C 7 30, 13 36, 21 40 C 15 31, 12 21, 16 12 C 22 6, 32 4, 42 4 C 32 1, 22 1, 14 1 Z"
        fill={t.band} fillOpacity=".6" />
      <g fill={t.spot} fillOpacity=".85">
        <circle cx="10" cy="20" r="1.4" /><circle cx="14" cy="12" r="1.3" /><circle cx="21" cy="8" r="1.2" /><circle cx="9" cy="28" r="1.1" />
      </g>
      {/* veins */}
      <g fill="none" stroke={t.vein} strokeOpacity=".45" strokeWidth=".7" strokeLinecap="round">
        <path d="M100 50 C 76 34, 50 18, 24 8" /><path d="M100 51 C 74 40, 44 30, 12 22" /><path d="M100 52 C 76 46, 46 42, 20 36" />
        <path d="M100 53 C 80 52, 60 50, 42 49" /><path d="M100 58 C 80 64, 56 78, 40 98" /><path d="M100 59 C 84 70, 68 86, 56 98" />
        <path d="M100 57 C 78 60, 56 68, 36 82" />
      </g>
      {/* eyespots */}
      <circle cx="44" cy="28" r="5.2" fill={t.eye} fillOpacity=".55" />
      <circle cx="44" cy="28" r="2.4" fill={t.spot} fillOpacity=".9" />
      <circle cx="48" cy="86" r="4" fill={t.eye} fillOpacity=".45" />
      <circle cx="48" cy="86" r="1.7" fill={t.spot} fillOpacity=".85" />
      {/* soft sheen */}
      <path d="M100 48 C 82 22, 52 2, 14 1 C 4 1, 0 8, 3 18 C 8 34, 26 46, 48 51 C 66 55, 86 55, 100 54 Z" fill={`url(#bfs-${id})`} />
    </svg>
  );
}

function Body() {
  return (
    <svg className="bf-body" viewBox="0 0 20 110" aria-hidden>
      <defs>
        <linearGradient id="bf-body-g" x1="0" x2="1">
          <stop offset="0" stopColor="#4a2e24" /><stop offset=".45" stopColor="#7a5040" /><stop offset="1" stopColor="#3d251c" />
        </linearGradient>
      </defs>
      {/* antennae with clubbed tips */}
      <g fill="none" stroke="#4a2e24" strokeWidth=".9" strokeLinecap="round">
        <path d="M9 30 C 7 20, 3 12, 0 4" /><path d="M11 30 C 13 20, 17 12, 20 4" />
      </g>
      <circle cx="0.6" cy="4.5" r="1.4" fill="#4a2e24" /><circle cx="19.4" cy="4.5" r="1.4" fill="#4a2e24" />
      <ellipse cx="10" cy="34" rx="3.6" ry="3.4" fill="url(#bf-body-g)" />
      <ellipse cx="10" cy="46" rx="3.8" ry="9" fill="url(#bf-body-g)" />
      <ellipse cx="10" cy="72" rx="2.8" ry="17" fill="url(#bf-body-g)" />
    </svg>
  );
}
