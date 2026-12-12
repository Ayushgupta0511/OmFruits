import type { SVGProps } from "react";

/**
 * Flat, sticker-style fruit drawings. No gradients or ids, so any number of
 * copies can sit on a page (including hidden, preserved routes) safely.
 */
export type FruitKind =
  | "orange"
  | "kiwi"
  | "cherry"
  | "strawberry"
  | "mango"
  | "watermelon"
  | "leaf"
  | "banana"
  | "pomegranate"
  | "apple"
  | "lemon"
  | "grapes"
  | "green-grapes"
  | "blueberry"
  | "pear"
  | "muskmelon"
  | "papaya"
  | "chiku"
  | "custard-apple"
  | "persimmon"
  | "nectarine";

const ring = (n: number) => Array.from({ length: n }, (_, i) => (i * 360) / n);

/** 4-3-2-1 bunch, top row first. */
const bunch: [number, number][] = [
  [27, 40], [49, 40], [71, 40], [93, 40],
  [38, 59], [60, 59], [82, 59],
  [49, 78], [71, 78],
  [60, 97],
];

function grapes(dark: string, light: string) {
  return (
    <>
      <path d="M60 32 C 60 22, 62 14, 66 8" stroke="#6B4E2A" strokeWidth="4" fill="none" strokeLinecap="round" />
      <path d="M64 18 C 74 6, 94 6, 100 12 C 90 24, 74 26, 64 18 Z" fill="#4E8A3A" />
      {bunch.map(([x, y], i) => (
        <g key={`${x}-${y}`}>
          <circle cx={x} cy={y} r="12" fill={i % 3 === 1 ? light : dark} />
          <ellipse cx={x - 4} cy={y - 4} rx="2.6" ry="4" fill="#fff" opacity=".35" transform={`rotate(30 ${x - 4} ${y - 4})`} />
        </g>
      ))}
    </>
  );
}

/** Small 5-point crown on top of a blueberry. */
const crown = (cx: number, cy: number) =>
  Array.from({ length: 10 }, (_, i) => {
    const r = i % 2 ? 2.4 : 6;
    const a = (Math.PI / 5) * i - Math.PI / 2;
    return `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`;
  }).join(" ");

/** Bumps on a custard apple, kept inside the fruit outline. */
const bumps: [number, number][] = [];
for (let row = 0; row < 8; row++) {
  const y = 30 + row * 12;
  for (let x = 18 + (row % 2) * 7; x <= 104; x += 14) {
    if (Math.hypot(x - 60, y - 68) <= 34) bumps.push([x, y]);
  }
}

/** The same shape drawn smaller, for inner layers. */
const inset = (scale: number, cx = 60, cy = 60) =>
  `translate(${cx} ${cy}) scale(${scale}) translate(${-cx} ${-cy})`;

const art: Record<FruitKind, React.ReactNode> = {
  orange: (
    <>
      <circle cx="60" cy="60" r="56" fill="#F08A24" />
      <circle cx="60" cy="60" r="50" fill="#FFF1D6" />
      <circle cx="60" cy="60" r="46" fill="#FBA93B" />
      <g stroke="#FFF1D6" strokeWidth="3.2" strokeLinecap="round">
        {ring(9).map((a) => (
          <line key={a} x1="60" y1="60" x2="60" y2="15" transform={`rotate(${a} 60 60)`} />
        ))}
      </g>
      <g fill="#FFC867" opacity=".9">
        {ring(9).map((a) => (
          <ellipse key={a} cx="60" cy="32" rx="5" ry="10" transform={`rotate(${a + 20} 60 60)`} />
        ))}
      </g>
      <circle cx="60" cy="60" r="6" fill="#FFF1D6" />
    </>
  ),
  lemon: (
    <>
      <circle cx="60" cy="60" r="56" fill="#E9C93A" />
      <circle cx="60" cy="60" r="50" fill="#FBF6DA" />
      <circle cx="60" cy="60" r="46" fill="#F6E27A" />
      <g stroke="#FBF6DA" strokeWidth="3.2" strokeLinecap="round">
        {ring(8).map((a) => (
          <line key={a} x1="60" y1="60" x2="60" y2="15" transform={`rotate(${a} 60 60)`} />
        ))}
      </g>
      <circle cx="60" cy="60" r="6" fill="#FBF6DA" />
    </>
  ),
  kiwi: (
    <>
      <circle cx="60" cy="60" r="56" fill="#7B5532" />
      <circle cx="60" cy="60" r="51" fill="#86B63A" />
      <circle cx="60" cy="60" r="34" fill="#A9CF5C" />
      <g stroke="#C9E28F" strokeWidth="1.6" opacity=".8">
        {ring(18).map((a) => (
          <line key={a} x1="60" y1="44" x2="60" y2="14" transform={`rotate(${a} 60 60)`} />
        ))}
      </g>
      <g fill="#1F1A12">
        {ring(16).map((a) => (
          <ellipse key={a} cx="60" cy="34" rx="2.2" ry="4.2" transform={`rotate(${a} 60 60)`} />
        ))}
      </g>
      <ellipse cx="60" cy="60" rx="15" ry="11" fill="#F2F5D7" />
    </>
  ),
  cherry: (
    <>
      <path d="M40 78 C 44 52, 56 30, 70 14" stroke="#5B6B2F" strokeWidth="4" fill="none" strokeLinecap="round" />
      <path d="M80 84 C 80 58, 76 34, 70 14" stroke="#5B6B2F" strokeWidth="4" fill="none" strokeLinecap="round" />
      <path d="M70 15 C 82 4, 100 6, 108 14 C 96 24, 80 24, 70 15 Z" fill="#4E8A3A" />
      <circle cx="38" cy="84" r="22" fill="#B8273E" />
      <circle cx="82" cy="90" r="22" fill="#CF3550" />
      <ellipse cx="30" cy="76" rx="5" ry="7" fill="#fff" opacity=".45" transform="rotate(30 30 76)" />
      <ellipse cx="74" cy="82" rx="5" ry="7" fill="#fff" opacity=".45" transform="rotate(30 74 82)" />
    </>
  ),
  strawberry: (
    <>
      <path d="M60 110 C 28 94, 14 62, 22 44 C 30 28, 48 30, 60 36 C 72 30, 90 28, 98 44 C 106 62, 92 94, 60 110 Z" fill="#E03A4C" />
      <g fill="#FCE7A2">
        {[
          [40, 52], [60, 50], [80, 52], [32, 66], [50, 66], [70, 66], [88, 66],
          [42, 80], [60, 82], [78, 80], [52, 94], [68, 94],
        ].map(([x, y]) => (
          <ellipse key={`${x}-${y}`} cx={x} cy={y} rx="2" ry="3.2" />
        ))}
      </g>
      <path d="M60 40 L40 28 L52 30 L46 16 L58 26 L60 10 L64 26 L76 16 L70 30 L82 28 Z" fill="#4E8A3A" />
    </>
  ),
  mango: (
    <>
      <path d="M28 72 C 18 42, 46 14, 78 20 C 104 26, 112 60, 94 84 C 76 106, 38 104, 28 72 Z" fill="#F6B73C" />
      <path d="M62 101 C 82 101, 100 90, 106 66 C 110 46, 102 30, 90 24 C 100 44, 96 70, 62 101 Z" fill="#EF7B2A" />
      <path d="M86 26 C 94 40, 92 52, 84 60" stroke="#E2543B" strokeWidth="10" strokeLinecap="round" fill="none" opacity=".55" />
      <path d="M78 20 C 84 6, 102 2, 114 6 C 106 18, 92 24, 78 20 Z" fill="#4E8A3A" />
      <ellipse cx="46" cy="52" rx="9" ry="16" fill="#fff" opacity=".35" transform="rotate(35 46 52)" />
    </>
  ),
  watermelon: (
    <g transform="translate(0 18)">
      <path d="M6 24 A54 54 0 0 0 114 24 Z" fill="#3F7D3A" />
      <path d="M13 24 A47 47 0 0 0 107 24 Z" fill="#F3F0CF" />
      <path d="M18 24 A42 42 0 0 0 102 24 Z" fill="#EE4B5B" />
      <g fill="#1F1A12">
        {[[40, 38], [60, 44], [80, 38], [50, 54], [70, 54], [60, 32]].map(([x, y]) => (
          <ellipse key={`${x}-${y}`} cx={x} cy={y} rx="2.4" ry="4" />
        ))}
      </g>
    </g>
  ),
  leaf: (
    <>
      <path d="M14 104 C 18 52, 58 14, 110 12 C 106 62, 66 100, 14 104 Z" fill="#4E8A3A" />
      <path d="M18 100 C 46 72, 74 44, 104 18" stroke="#8DBE5E" strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M48 70 L44 50 M62 56 L60 38 M76 42 L76 28 M52 66 L70 68 M66 52 L84 54" stroke="#8DBE5E" strokeWidth="2.2" strokeLinecap="round" />
    </>
  ),
  banana: (
    <>
      <path d="M12 34 C 18 84, 74 112, 112 76 C 106 72, 98 72, 92 76 C 66 94, 34 76, 24 32 Z" fill="#F5C84C" />
      <path d="M20 40 C 30 80, 70 96, 100 78" stroke="#E0A92E" strokeWidth="4" fill="none" strokeLinecap="round" />
      <path d="M10 26 L14 36 L26 32 L22 22 Z" fill="#6B4E2A" />
      <circle cx="110" cy="76" r="4" fill="#6B4E2A" />
    </>
  ),
  pomegranate: (
    <>
      <circle cx="60" cy="68" r="44" fill="#B8273E" />
      <path d="M44 30 L48 12 L56 22 L60 8 L64 22 L72 12 L76 30 Z" fill="#8E1D30" />
      <ellipse cx="42" cy="54" rx="8" ry="14" fill="#fff" opacity=".28" transform="rotate(30 42 54)" />
      <path d="M78 92 C 86 84, 92 74, 92 62" stroke="#8E1D30" strokeWidth="4" fill="none" strokeLinecap="round" opacity=".6" />
    </>
  ),
  apple: (
    <>
      <path d="M60 36 C 40 22, 14 32, 16 64 C 18 94, 40 112, 60 102 C 80 112, 102 94, 104 64 C 106 32, 80 22, 60 36 Z" fill="#D93A3A" />
      <path d="M60 36 C 60 26, 62 18, 68 10" stroke="#6B4E2A" strokeWidth="4.5" fill="none" strokeLinecap="round" />
      <path d="M64 22 C 74 8, 94 8, 100 14 C 90 26, 74 28, 64 22 Z" fill="#4E8A3A" />
      <ellipse cx="36" cy="58" rx="7" ry="14" fill="#fff" opacity=".35" transform="rotate(20 36 58)" />
    </>
  ),
  grapes: grapes("#7B2D52", "#9A3D66"),
  "green-grapes": grapes("#9DBE45", "#B9D466"),
  blueberry: (
    <>
      {[
        [80, 50, 24, "#4B5F9E"],
        [42, 70, 27, "#3E4F8C"],
        [76, 92, 21, "#35457D"],
      ].map(([x, y, r, c]) => (
        <g key={`${x}-${y}`}>
          <circle cx={x} cy={y} r={r} fill={c as string} />
          <ellipse cx={(x as number) - 8} cy={(y as number) - 8} rx="5" ry="8" fill="#fff" opacity=".22" transform={`rotate(35 ${(x as number) - 8} ${(y as number) - 8})`} />
          <polygon points={crown((x as number) + 3, (y as number) - 2)} fill="#232C52" />
        </g>
      ))}
    </>
  ),
  pear: (
    <>
      <path d="M60 22 C 50 22, 46 34, 46 44 C 46 56, 26 62, 26 84 C 26 104, 44 112, 60 112 C 76 112, 94 104, 94 84 C 94 62, 74 56, 74 44 C 74 34, 70 22, 60 22 Z" fill="#B8CC4A" />
      <ellipse cx="78" cy="88" rx="13" ry="16" fill="#E2A53B" opacity=".45" />
      <ellipse cx="42" cy="84" rx="6" ry="12" fill="#fff" opacity=".35" transform="rotate(15 42 84)" />
      <path d="M60 24 C 60 16, 62 10, 66 6" stroke="#6B4E2A" strokeWidth="4" fill="none" strokeLinecap="round" />
      <path d="M63 14 C 72 2, 92 2, 98 8 C 88 20, 72 20, 63 14 Z" fill="#4E8A3A" />
    </>
  ),
  muskmelon: (
    <g transform="translate(0 18)">
      <path d="M6 24 A54 54 0 0 0 114 24 Z" fill="#A99A4C" />
      <path d="M13 24 A47 47 0 0 0 107 24 Z" fill="#E9E1AE" />
      <path d="M18 24 A42 42 0 0 0 102 24 Z" fill="#F59E4C" />
      <path d="M34 24 A26 26 0 0 0 86 24 Z" fill="#F9C98C" />
      <g fill="#FCEFCB">
        {[[44, 30], [52, 36], [60, 39], [68, 36], [76, 30]].map(([x, y]) => (
          <ellipse key={`${x}-${y}`} cx={x} cy={y} rx="2.2" ry="4" transform={`rotate(${(x - 60) * 2} ${x} ${y})`} />
        ))}
      </g>
    </g>
  ),
  papaya: (
    <g transform="rotate(-24 60 60)">
      <path d="M60 8 C 84 8, 96 38, 94 70 C 92 100, 78 112, 60 112 C 42 112, 28 100, 26 70 C 24 38, 36 8, 60 8 Z" fill="#8DAF43" />
      <path transform={inset(0.88)} d="M60 8 C 84 8, 96 38, 94 70 C 92 100, 78 112, 60 112 C 42 112, 28 100, 26 70 C 24 38, 36 8, 60 8 Z" fill="#F4793D" />
      <ellipse cx="60" cy="66" rx="13" ry="30" fill="#FBD3A2" />
      <g fill="#2A1E16">
        {[[56, 46], [64, 50], [57, 57], [64, 63], [56, 69], [63, 76], [57, 84], [62, 90]].map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="3.2" />
        ))}
      </g>
    </g>
  ),
  chiku: (
    <>
      <ellipse cx="46" cy="58" rx="34" ry="31" fill="#9C6B3F" />
      <ellipse cx="34" cy="46" rx="8" ry="12" fill="#fff" opacity=".18" transform="rotate(30 34 46)" />
      <circle cx="20" cy="40" r="3.5" fill="#5E4026" />
      <ellipse cx="80" cy="80" rx="30" ry="28" fill="#7F5631" />
      <ellipse cx="80" cy="80" rx="26" ry="24" fill="#D9A065" />
      <g fill="#2A1E16">
        {ring(4).map((a) => (
          <ellipse key={a} cx="80" cy="68" rx="2.6" ry="6.5" transform={`rotate(${a + 45} 80 80)`} />
        ))}
      </g>
      <circle cx="80" cy="80" r="4" fill="#F0C68E" />
    </>
  ),
  "custard-apple": (
    <>
      <path d="M60 26 C 60 18, 62 12, 66 8" stroke="#6B4E2A" strokeWidth="4.5" fill="none" strokeLinecap="round" />
      <circle cx="60" cy="68" r="44" fill="#7FA651" />
      {bumps.map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="7.4" fill="#A8C978" stroke="#6E9445" strokeWidth="2" />
      ))}
      <ellipse cx="40" cy="52" rx="7" ry="13" fill="#fff" opacity=".2" transform="rotate(30 40 52)" />
    </>
  ),
  persimmon: (
    <>
      <ellipse cx="60" cy="70" rx="47" ry="39" fill="#F07A22" />
      <path d="M44 36 C 36 54, 36 88, 46 106 M76 36 C 84 54, 84 88, 74 106" stroke="#D9611A" strokeWidth="3" fill="none" opacity=".45" />
      <ellipse cx="36" cy="62" rx="8" ry="14" fill="#fff" opacity=".3" transform="rotate(25 36 62)" />
      <g fill="#5A8A3A">
        {[-70, -25, 25, 70].map((a) => (
          <ellipse key={a} cx="60" cy="20" rx="6" ry="13" transform={`rotate(${a} 60 33)`} />
        ))}
      </g>
      <circle cx="60" cy="33" r="5.5" fill="#3F6B2A" />
      <rect x="57.5" y="20" width="5" height="10" rx="2.5" fill="#6B4E2A" />
    </>
  ),
  nectarine: (
    <>
      <circle cx="58" cy="68" r="42" fill="#DE4A3A" />
      <ellipse cx="80" cy="84" rx="22" ry="19" fill="#F6A23A" opacity=".85" />
      <path d="M58 28 C 50 46, 50 74, 56 108" stroke="#B3302A" strokeWidth="3" fill="none" opacity=".5" strokeLinecap="round" />
      <ellipse cx="36" cy="58" rx="7" ry="13" fill="#fff" opacity=".32" transform="rotate(20 36 58)" />
      <path d="M58 28 C 58 20, 60 14, 64 10" stroke="#6B4E2A" strokeWidth="4" fill="none" strokeLinecap="round" />
      <path d="M62 18 C 72 6, 92 6, 98 12 C 88 24, 72 26, 62 18 Z" fill="#4E8A3A" />
    </>
  ),
};

export function FruitArt({
  kind,
  ...props
}: { kind: FruitKind } & SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 120 120" aria-hidden="true" focusable="false" {...props}>
      {art[kind]}
    </svg>
  );
}
