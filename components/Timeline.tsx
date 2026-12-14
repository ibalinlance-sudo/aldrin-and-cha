"use client";
// "Order of the Day": a simple list, one row per moment: icon, then time, what and where, with a hairline between rows.
import { timelineIcon } from "@/lib/timeline";
import { IconPin } from "./Icons";

type Item = { time: string; label: string; place?: string; note?: string; icon?: string };

export default function Timeline({ items }: { items: Item[] }) {
  return (
    <ol className="tl reveal">
      {items.map((s, i) => {
        const icon = timelineIcon(s);
        return (
          <li key={s.label + i} className="tl-item">
            <span className="tl-mark" aria-hidden>
              {icon ? <span className="tl-icon" style={{ WebkitMaskImage: `url("${icon}")`, maskImage: `url("${icon}")` }} /> : <span className="tl-dot" />}
            </span>
            <span className="tl-text">
              <span className="tl-time">{s.time}</span>
              <span className="tl-label">{s.label}</span>
              {s.place && <span className="tl-place"><IconPin aria-hidden />{s.place}</span>}
              {s.note && <span className="tl-note">{s.note}</span>}
            </span>
          </li>
        );
      })}
    </ol>
  );
}
