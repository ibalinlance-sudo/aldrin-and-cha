// Faint glassy bubbles drifting up behind a section (footer, love story). Purely decorative.
// Fixed values (not random) so the server and browser render the same markup.
// "rise": every bubble starts below the bottom edge and floats up the whole height (short sections).
// "scatter": bubbles start all over the section and float up a little way (tall sections).

// [left %, size px, duration s, delay s, drift px]
const RISE: [number, number, number, number, number][] = [
  [4, 10, 19, -3, 14], [11, 22, 26, -14, -18], [18, 7, 16, -8, 10], [25, 16, 23, -1, -12],
  [32, 9, 18, -11, 16], [39, 28, 30, -20, -20], [46, 12, 21, -6, 12], [53, 8, 17, -13, -10],
  [60, 20, 25, -4, 18], [67, 11, 20, -16, -14], [74, 26, 29, -9, 16], [81, 8, 17, -2, -12],
  [88, 15, 22, -12, 14], [95, 10, 19, -7, -16], [15, 34, 34, -24, 20], [70, 30, 32, -27, -18],
];

// [left %, top %, size px, duration s, delay s, drift px]
const SCATTER: [number, number, number, number, number, number][] = [
  [5, 6, 14, 16, -2, 12], [22, 3, 9, 13, -9, -10], [41, 9, 24, 19, -5, 14], [63, 5, 11, 14, -11, -12], [86, 8, 20, 18, -7, 10],
  [12, 20, 8, 12, -4, -8], [33, 24, 18, 17, -12, 12], [55, 18, 10, 13, -1, -10], [76, 22, 28, 21, -15, 14], [94, 17, 9, 12, -6, -8],
  [3, 36, 22, 18, -10, 12], [27, 33, 10, 14, -3, -10], [48, 39, 14, 15, -13, 10], [69, 35, 8, 12, -8, -8], [90, 31, 16, 16, -2, 12],
  [15, 50, 12, 15, -7, -12], [38, 53, 30, 22, -16, 14], [60, 48, 9, 13, -5, -8], [81, 54, 20, 18, -11, 12], [97, 46, 11, 14, -1, -10],
  [7, 66, 16, 16, -12, 10], [29, 63, 8, 12, -4, -8], [51, 68, 22, 19, -9, 12], [72, 62, 12, 14, -14, -10], [88, 70, 26, 20, -3, 14],
  [18, 82, 10, 13, -6, -8], [40, 80, 18, 17, -10, 12], [62, 85, 9, 12, -2, -10], [83, 83, 14, 15, -13, 10], [4, 92, 20, 18, -8, -12],
];

export default function Bubbles({ variant = "rise" }: { variant?: "rise" | "scatter" }) {
  if (variant === "scatter") {
    return (
      <div className="bubbles bubbles-scatter" aria-hidden>
        {SCATTER.map(([x, y, size, dur, delay, drift], i) => (
          <span key={i} style={{ left: `${x}%`, top: `${y}%`, width: size, height: size, animationDuration: `${dur}s`, animationDelay: `${delay}s`, "--drift": `${drift}px` } as React.CSSProperties} />
        ))}
      </div>
    );
  }
  return (
    <div className="bubbles" aria-hidden>
      {RISE.map(([x, size, dur, delay, drift], i) => (
        <span key={i} style={{ left: `${x}%`, width: size, height: size, animationDuration: `${dur}s`, animationDelay: `${delay}s`, "--drift": `${drift}px` } as React.CSSProperties} />
      ))}
    </div>
  );
}
