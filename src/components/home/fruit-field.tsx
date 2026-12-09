import type { CSSProperties } from "react";
import { FruitArt, type FruitKind } from "../fruit-art";
import { PointerParallax } from "./pointer-parallax";

type Floater = {
  kind: FruitKind;
  top: string;
  left: string;
  size: number; // px on desktop; scaled down on mobile
  rotate: number;
  depth: number; // parallax strength
  anim: "drift-a" | "drift-b" | "drift-c" | "fall";
  dur: number;
  delay: number;
  mobile?: boolean; // also show on small screens
  mobileOnly?: boolean; // only on small screens, kept to the edges
};

// Hand-placed so fruit frames the headline instead of covering it.
const floaters: Floater[] = [
  { kind: "orange", top: "1%", left: "41%", size: 76, rotate: -12, depth: 14, anim: "drift-a", dur: 15, delay: 0 },
  { kind: "leaf", top: "13%", left: "35%", size: 46, rotate: 20, depth: 6, anim: "drift-b", dur: 12, delay: -3 },
  { kind: "cherry", top: "15%", left: "50%", size: 74, rotate: 8, depth: 18, anim: "drift-a", dur: 13, delay: -6 },
  { kind: "watermelon", top: "2%", left: "80%", size: 88, rotate: -18, depth: 12, anim: "drift-b", dur: 16, delay: -2, mobile: true },
  { kind: "lemon", top: "36%", left: "94%", size: 62, rotate: 0, depth: 9, anim: "drift-c", dur: 38, delay: -10 },
  { kind: "pomegranate", top: "44%", left: "52%", size: 52, rotate: -10, depth: 7, anim: "drift-b", dur: 14, delay: -8 },
  { kind: "kiwi", top: "70%", left: "-2%", size: 96, rotate: 0, depth: 20, anim: "drift-c", dur: 42, delay: -4, mobile: true },
  { kind: "mango", top: "70%", left: "49%", size: 104, rotate: 18, depth: 22, anim: "drift-a", dur: 17, delay: -9 },
  { kind: "strawberry", top: "88%", left: "28%", size: 58, rotate: -16, depth: 10, anim: "drift-b", dur: 11, delay: -1 },
  { kind: "banana", top: "86%", left: "80%", size: 96, rotate: -24, depth: 12, anim: "drift-a", dur: 18, delay: -5, mobile: true },
  { kind: "apple", top: "38%", left: "-1%", size: 54, rotate: 12, depth: 8, anim: "drift-b", dur: 13, delay: -7 },
  { kind: "leaf", top: "60%", left: "92%", size: 40, rotate: -40, depth: 6, anim: "drift-a", dur: 10, delay: -2, mobile: true },
  { kind: "lemon", top: "19%", left: "87%", size: 62, rotate: 0, depth: 0, anim: "drift-c", dur: 30, delay: -6, mobileOnly: true },
  { kind: "strawberry", top: "41%", left: "84%", size: 64, rotate: 14, depth: 0, anim: "drift-b", dur: 11, delay: -3, mobileOnly: true },
  { kind: "orange", top: "60%", left: "84%", size: 70, rotate: 14, depth: 0, anim: "drift-b", dur: 14, delay: -4, mobileOnly: true },
  { kind: "cherry", top: "58%", left: "-4%", size: 64, rotate: -8, depth: 0, anim: "drift-a", dur: 12, delay: -2, mobileOnly: true },
  // Slowly falling through the scene (desktop only, so text stays readable on phones)
  { kind: "cherry", top: "0%", left: "16%", size: 30, rotate: 0, depth: 4, anim: "fall", dur: 26, delay: -6 },
  { kind: "leaf", top: "0%", left: "42%", size: 28, rotate: 40, depth: 3, anim: "fall", dur: 32, delay: -20 },
  { kind: "orange", top: "0%", left: "68%", size: 26, rotate: 0, depth: 4, anim: "fall", dur: 29, delay: -12 },
  { kind: "strawberry", top: "0%", left: "88%", size: 28, rotate: 20, depth: 3, anim: "fall", dur: 35, delay: -27 },
];

export function FruitField() {
  return (
    <PointerParallax className="fruit-field pointer-events-none absolute inset-0 overflow-hidden">
      {floaters.map((f, i) => (
        <div
          key={i}
          className={`fruit-layer absolute ${f.mobileOnly ? "md:hidden" : f.mobile ? "" : "max-md:hidden"} ${f.anim === "fall" ? "opacity-70" : ""}`}
          style={{ top: f.top, left: f.left, "--depth": f.depth } as CSSProperties}
        >
          <div className="fruit-in" style={{ "--in": `${0.3 + i * 0.07}s` } as CSSProperties}>
            <div
              className="fruit"
              data-anim={f.anim}
              style={
                {
                  "--anim": f.anim,
                  "--dur": `${f.dur}s`,
                  "--delay": `${f.delay}s`,
                  "--r": `${f.rotate}deg`,
                } as CSSProperties
              }
            >
              <FruitArt
                kind={f.kind}
                className="drop-shadow-[0_10px_14px_rgb(26_42_29/0.16)] max-md:scale-[0.62]"
                style={{ width: f.size, height: f.size }}
              />
            </div>
          </div>
        </div>
      ))}
    </PointerParallax>
  );
}
