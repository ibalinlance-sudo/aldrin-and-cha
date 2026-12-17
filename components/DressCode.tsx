"use client";
import Photo from "./Photo";
import SectionDeco from "./SectionDeco";

// Fixed dress code, laid out like the couple's reference card: text and picture side by side,
// alternating sides, each with its colour circles. (Not driven by saved dashboard content.)
type Row = { who: string; attire: string; lines: string[]; colors: { name: string; hex: string }[]; image: string };

const ROWS: Row[] = [
  {
    who: "Principal Sponsors",
    attire: "Formal Attire",
    lines: ["Ladies in Camel color Floor-length gown", "Gentlemen in Barong Tagalog & Black Pants"],
    colors: [{ name: "Camel", hex: "#C19A6B" }],
    image: "/images/details/principal_sponsors.webp",
  },
  {
    who: "Entourage",
    attire: "Formal Attire",
    lines: ["Ladies in Beige Floor-length gown", "Gentlemen in Barong Tagalog & Black Pants"],
    colors: [{ name: "Beige", hex: "#E8D2B5" }],
    image: "/images/details/entourage.webp",
  },
  {
    who: "Guests",
    attire: "Semi-Formal Attire",
    lines: ["We would love to see you in beige brown, mocha brown, caramel brown, espresso brown and chocolate brown"],
    colors: [
      { name: "Chocolate Brown", hex: "#3F2318" },
      { name: "Espresso Brown", hex: "#6B4530" },
      { name: "Caramel Brown", hex: "#B07A45" },
      { name: "Mocha Brown", hex: "#C9A084" },
      { name: "Beige Brown", hex: "#E8D2B5" },
    ],
    image: "/images/details/guests.webp",
  },
];

export default function DressCode() {
  return (
    <section id="dress-code" className="sec-cream">
      <div className="dress-hero">
        <div className="bg-photo"><Photo name="dresscode" alt="" /></div>
        <div className="shade" />
        <div className="inner reveal">
          <p className="eyebrow">What to Wear</p>
          <h2 className="title">Dress <em>Code</em></h2>
          <div className="rule" />
        </div>
      </div>
      <div className="section dress-body has-deco" style={{ paddingTop: 8 }}>
        <SectionDeco spots={["bl"]} frame={false} />
        <div className="dc-rows">
          {ROWS.map((r, i) => (
            <div key={r.who} className={`dc-row reveal ${i % 2 ? "flip" : ""} ${r.colors.length > 1 ? "wide" : ""}`}>
              <div className="dc-text">
                <p className="dc-who">{r.who}</p>
                <h3 className="dc-attire">{r.attire}</h3>
                {r.lines.map((l) => <p key={l} className="dc-line">{l}</p>)}
                <div className="dc-dots">
                  {r.colors.map((c) => <span key={c.hex} className="dc-dot" style={{ background: c.hex }} title={c.name} aria-label={c.name} />)}
                </div>
              </div>
              <img className="dc-img" src={r.image} alt={`${r.who} attire`} loading="lazy" decoding="async" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
