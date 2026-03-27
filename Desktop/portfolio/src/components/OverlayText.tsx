"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function OverlayText() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"],
  });

  const words = [
    { text: "I build AI systems.", start: 0, end: 0.3 },
    { text: "I create data-driven solutions.", start: 0.3, end: 0.6 },
    { text: "I engineer cloud applications.", start: 0.6, end: 1.0 },
  ];

  return (
    <div ref={containerRef} className="h-[200vh] relative w-full">
      <div className="sticky top-1/2 -translate-y-1/2 flex flex-col items-center justify-center pointer-events-none">
        {words.map((word, i) => {
          // eslint-disable-next-line react-hooks/rules-of-hooks
          const opacity = useTransform(
            scrollYProgress,
            [
              word.start - 0.1,
              word.start,
              word.end - 0.1,
              word.end,
            ],
            [0, 1, 1, 0]
          );

          // eslint-disable-next-line react-hooks/rules-of-hooks
          const y = useTransform(
            scrollYProgress,
            [word.start - 0.1, word.start, word.end - 0.1, word.end],
            [50, 0, 0, -50]
          );

          return (
            <motion.h2
              key={i}
              style={{ opacity, y }}
              className="absolute text-3xl md:text-6xl font-black tracking-tight text-white mix-blend-difference text-center w-full px-4"
            >
              <span className={i === 0 ? "text-gradient-primary" : ""}>
                {word.text}
              </span>
            </motion.h2>
          );
        })}
      </div>
    </div>
  );
}
