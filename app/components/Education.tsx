'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

// Newest first. Add year / GPA to `details` when ready, e.g. 'GPA: 5.00'
const education = [
  {
    hash: 'c3-pstu',
    level: 'University',
    name: 'Patuakhali Science and Technology University',
    group: 'B.Sc. in Nutrition and Food Science',
    details: [] as string[],
    current: true,
  },
  {
    hash: 'b2-hsc',
    level: 'HSC',
    name: 'Sir Ashutosh Government College',
    group: 'Science',
    details: [] as string[],
    current: false,
  },
  {
    hash: 'a1-ssc',
    level: 'SSC',
    name: 'Mirza Ahmed Ispahani Smriti Bidyalaya',
    group: 'Science',
    details: [] as string[],
    current: false,
  },
];

export default function Education() {
  const [active, setActive] = useState(0);

  return (
    <section id="education" className="py-20 md:py-32 px-6 max-w-4xl mx-auto">
      <p className="text-violet-400 text-sm tracking-[0.3em] uppercase mb-4">Education</p>
      <h2 className="text-4xl md:text-5xl font-bold mb-10">
        My journey<span className="text-violet-400">.</span>
      </h2>

      <div className="rounded-2xl border border-white/[0.08] bg-white/[0.03] overflow-hidden">
        <div className="flex items-center gap-2 px-5 py-3 border-b border-white/[0.06]">
          <span className="w-3 h-3 rounded-full bg-red-400/70" />
          <span className="w-3 h-3 rounded-full bg-yellow-400/70" />
          <span className="w-3 h-3 rounded-full bg-emerald-400/70" />
          <span className="ml-3 font-mono text-xs text-white/40">$ git log --education</span>
        </div>

        <ol className="p-5 md:p-8">
          {education.map((item, i) => (
            <motion.li
              key={item.hash}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="relative pl-8 pb-6 last:pb-0"
            >
              {i < education.length - 1 && (
                <span className="absolute left-[7px] top-5 bottom-0 w-px bg-violet-500/30" />
              )}
              <span
                className={`absolute left-0 top-1.5 w-4 h-4 rounded-full border-2 border-violet-400 ${
                  active === i ? 'bg-violet-400 shadow-lg shadow-violet-500/60' : 'bg-[#050505]'
                }`}
              />
              <button
                type="button"
                onClick={() => setActive(i)}
                aria-expanded={active === i}
                className="w-full text-left"
              >
                <span className="font-mono text-xs text-violet-400/80">
                  {item.hash} · {item.level}
                  {item.current && <span className="ml-2 text-emerald-300">(HEAD → studying)</span>}
                </span>
                <span className="block mt-1 text-lg font-semibold">{item.name}</span>
              </button>

              {active === i && (
                <motion.div
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-3 flex flex-wrap gap-2"
                >
                  {[item.group, ...item.details].map((d) => (
                    <span key={d} className="font-mono text-xs px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/30 text-violet-200">
                      {d}
                    </span>
                  ))}
                </motion.div>
              )}
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
