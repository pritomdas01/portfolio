"use client";

import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";

const text =
  "I build products that are fast, accessible, and made to last. Using modern standards and AI tooling, I make sure they work smoothly across every browser and device. Whether it's an MVP, a learning platform or a custom web app, I design and develop with a focus on usability and real impact.";

function Word({
  word,
  range,
  progress,
}: {
  word: string;
  range: [number, number];
  progress: MotionValue<number>;
}) {
  const color = useTransform(progress, range, ["#5c5c5c", "#ffffff"]);
  return (
    <motion.span style={{ color }} className="mr-[0.25em] inline-block">
      {word}
    </motion.span>
  );
}

export default function Strategy() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.85", "end 0.45"],
  });
  const words = text.split(" ");

  return (
    <section className="bg-[#111] px-6 py-32">
      <div className="mx-auto max-w-[1200px]">
        <p className="mb-16 text-sm text-[#8a8a8a]">Strategy</p>
        <div
          ref={ref}
          className="max-w-[1150px] text-3xl font-light leading-[1.15] tracking-tight md:text-[52px]"
        >
          {words.map((w, i) => {
            const start = i / words.length;
            const end = start + 1 / words.length;
            return (
              <Word
                key={i}
                word={w}
                range={[start, end]}
                progress={scrollYProgress}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
