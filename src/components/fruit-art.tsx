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
  | "lemon";

const ring = (n: number) => Array.from({ length: n }, (_, i) => (i * 360) / n);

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
