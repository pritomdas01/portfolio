"use client";

import { motion } from "framer-motion";

const items = [
  {
    hash: "c3-pstu",
    level: "University",
    name: "Patuakhali Science and Technology University",
    badge: "B.Sc. in Nutrition and Food Science",
    current: true,
  },
  { hash: "b2-hsc", level: "HSC", name: "Sir Ashutosh Government College" },
  {
    hash: "a1-ssc",
    level: "SSC",
    name: "Mirza Ahmed Ispahani Smriti Bidyalaya",
  },
];

export default function Education() {
  return (
    <section id="education" className="bg-black px-6 py-28">
      <div className="mx-auto max-w-[860px]">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-sm text-[#8a8a8a]">Education</p>
          <h2 className="mt-3 text-5xl font-light tracking-tight">
            My journey<span className="text-[var(--accent)]">.</span>
          </h2>
        </motion.div>

        <div className="mt-12 overflow-hidden rounded-2xl border border-white/10 bg-[#0b0b0b]">
          <div className="flex items-center gap-2 border-b border-white/10 px-5 py-3">
            <i className="h-3 w-3 rounded-full bg-[#c45b5b]" />
            <i className="h-3 w-3 rounded-full bg-[#c9a227]" />
            <i className="h-3 w-3 rounded-full bg-[#2f9e6f]" />
            <span className="ml-3 font-mono text-xs text-[#777]">
              $ git log --education
            </span>
          </div>
          <div className="relative p-8">
            <div className="absolute bottom-12 left-[39px] top-12 w-px bg-white/15" />
            {items.map((it, i) => (
              <motion.div
                key={it.hash}
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: i * 0.12 }}
                className="relative flex gap-6 pb-10 last:pb-0"
              >
                <span
                  className={`relative z-10 mt-1 h-4 w-4 shrink-0 rounded-full border-2 border-white ${
                    it.current ? "bg-white" : "bg-[#0b0b0b]"
                  }`}
                />
                <div>
                  <p className="font-mono text-xs text-[#9a9a9a]">
                    {it.hash} · {it.level}
                    {it.current && (
                      <span className="ml-2 text-[#6ee7b7]">
                        (HEAD → studying)
                      </span>
                    )}
                  </p>
                  <p className="mt-1 text-lg font-medium">{it.name}</p>
                  {it.badge && (
                    <span className="mt-3 inline-block rounded-full border border-white/15 px-3 py-1 font-mono text-xs">
                      {it.badge}
                    </span>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
