"use client";

import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";

export type StackItem = {
  title: string;
  color: string; // title color, e.g. "#ff7a6b"
  description: string;
  stack?: string[];
  image?: string; // path in /public, e.g. "/projects/math-strivers.png"
  href?: string;
  tag?: string; // "Ongoing" | "Completed" ...
};

function Card({
  item,
  i,
  total,
  progress,
}: {
  item: StackItem;
  i: number;
  total: number;
  progress: MotionValue<number>;
}) {
  // Earlier cards shrink slightly as later ones slide over them.
  const targetScale = 1 - (total - i) * 0.04;
  const scale = useTransform(progress, [i / total, 1], [1, targetScale]);

  return (
    <div
      className="sticky flex items-start justify-center"
      style={{ top: 96 + i * 22, height: "min(78vh, 560px)" }}
    >
      <motion.article
        style={{ scale }}
        className="grid h-full w-full origin-top overflow-hidden rounded-2xl bg-[#0d0d0d] ring-1 ring-white/5 md:grid-cols-2"
      >
        <div className="flex flex-col justify-center p-8 md:p-14">
          <div className="flex items-center gap-3">
            <h3 className="text-xl" style={{ color: item.color }}>
              {item.title}
            </h3>
            {item.tag && (
              <span className="rounded-full bg-white/10 px-3 py-0.5 text-xs text-[#bbb]">
                {item.tag}
              </span>
            )}
          </div>
          <p className="mt-6 text-2xl font-light leading-snug text-[#a8a8a8] md:text-[30px]">
            {item.description}
          </p>
          {item.stack && (
            <div className="mt-8 flex flex-wrap gap-2">
              {item.stack.map((s) => (
                <span
                  key={s}
                  className="rounded-full border border-white/10 px-3 py-1 text-xs text-[#999]"
                >
                  {s}
                </span>
              ))}
            </div>
          )}
          {item.href && (
            <motion.a
              href={item.href}
              target="_blank"
              rel="noreferrer"
              whileHover={{ x: 6 }}
              className="mt-8 w-fit text-sm text-white underline underline-offset-4"
            >
              Open project ↗
            </motion.a>
          )}
        </div>

        <div className="relative min-h-[220px] overflow-hidden bg-[#1a1a1a]">
          {item.image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <motion.img
              src={item.image}
              alt={item.title}
              className="absolute inset-0 h-full w-full object-contain"
              initial={{ scale: 1.12 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#1b1b1b] to-[#0d0d0d] text-3xl font-semibold text-white/15">
              {item.title}
            </div>
          )}
        </div>
      </motion.article>
    </div>
  );
}

export default function StackCards({ items }: { items: StackItem[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  return (
    <div ref={ref} className="mx-auto max-w-[1100px]">
      {items.map((item, i) => (
        <Card
          key={item.title}
          item={item}
          i={i}
          total={items.length}
          progress={scrollYProgress}
        />
      ))}
    </div>
  );
}
