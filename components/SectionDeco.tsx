// Soft background for a light section, in the white & gold palette: watercolour washes (sand, beige, champagne),
// a fine gold frame, and the ivory lily & rose spray in some corners. The spray is drawn for the bottom-left
// corner; the other corners mirror it. Purely decorative: sits behind the content and ignores clicks.
type Spot = "tl" | "tr" | "bl" | "br" | "ml" | "mr";

const SRC = "/decoration/corner-deco.webp";

export default function SectionDeco({ spots, frame = true }: { spots: Spot[]; frame?: boolean }) {
  return (
    <div className="sdeco" aria-hidden>
      <span className="sdeco-wash" />
      {frame && <span className="sdeco-frame" />}
      {spots.map((s) => <img key={s} className={`sdeco-flower sdeco-${s}`} src={SRC} alt="" loading="lazy" decoding="async" />)}
    </div>
  );
}
