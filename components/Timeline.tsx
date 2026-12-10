"use client";
// "Order of the Day": a compact, simple programme. Phones: one row per moment (time · icon · what & where) on a fine
// gold line; desktop: the moments side by side, joined by the line through their icons.
import { timelineIcon } from "@/lib/timeline";

type Item = { time: string; label: string; place?: string; note?: string; icon?: string };

export default function Timeline({ items }: { items: Item[] }) {
  return (
    <ol className={`tl tl-n${Math.min(items.length, 6)} reveal`}>
      {items.map((s, i) => {
        const icon = timelineIcon(s);
        return (
          <li key={s.label + i} className="tl-item">
            <span className="tl-time">{s.time}</span>
            <span className="tl-mark" aria-hidden>
              {icon ? <span className="tl-icon" style={{ WebkitMaskImage: `url("${icon}")`, maskImage: `url("${icon}")` }} /> : <span className="tl-dot" />}
            </span>
            <span className="tl-text">
              <span className="tl-label">{s.label}</span>
              {s.place && <span className="tl-place">{s.place}</span>}
              {s.note && <span className="tl-note">{s.note}</span>}
            </span>
          </li>
        );
      })}
    </ol>
  );
}
