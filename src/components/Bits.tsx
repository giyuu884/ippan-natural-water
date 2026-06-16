import { motion } from "framer-motion";
import type { ReactNode } from "react";

/** スクロールで下からふわっと出るラッパー（reduced-motionはCSS側で無効化） */
export function Reveal({
  children,
  delay = 0,
  y = 28,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

/** セクション境界の波 */
export function WaveDivider({
  color = "#EBF8FF",
  flip = false,
  className = "",
}: {
  color?: string;
  flip?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`pointer-events-none w-full overflow-hidden leading-[0] ${className}`}
      style={{ transform: flip ? "rotate(180deg)" : undefined }}
      aria-hidden
    >
      <svg
        viewBox="0 0 1440 90"
        preserveAspectRatio="none"
        className="h-[60px] w-full md:h-[90px]"
      >
        <path
          fill={color}
          d="M0,40 C240,90 480,0 720,30 C960,60 1200,95 1440,45 L1440,90 L0,90 Z"
        />
      </svg>
    </div>
  );
}

/** ヒーローの気泡 */
export function BubbleField() {
  const bubbles = [
    { l: "12%", s: 10, d: 0 },
    { l: "26%", s: 16, d: 1.4 },
    { l: "44%", s: 8, d: 2.6 },
    { l: "58%", s: 14, d: 0.8 },
    { l: "72%", s: 11, d: 3.4 },
    { l: "85%", s: 18, d: 2 },
  ];
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {bubbles.map((b, i) => (
        <span
          key={i}
          className="absolute bottom-6 rounded-full bg-white/60 animate-bubble"
          style={{
            left: b.l,
            width: b.s,
            height: b.s,
            animationDelay: `${b.d}s`,
          }}
        />
      ))}
    </div>
  );
}
