"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

// TODO: replace these with REAL quotes from students/users before launch.
const quotes = [
  {
    text: "Admission prep shouldn't feel confusing. I build tools that give students a clear plan.",
    name: "Pritom",
    role: "Funder, Math Strivers",
  },
  {
    text: "I design and code, so I can take an idea all the way to a live website.",
    name: "Pritom",
    role: "Designer & Developer",
  },
  {
    text: "Clean design, fast websites, and attention to the small details.",
    name: "Pritom",
    role: "Web & Graphic Design",
  },
];

const stack = ["Next", "React", "TS", "Py", "SB", "TW", "FM", "AI", "Fig"];

function Clock() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  if (!now) return <div className="h-[70px]" />;
  const date = now.toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    timeZone: "Asia/Dhaka",
  });
  const time = now.toLocaleTimeString("en-GB", {
    hour12: false,
    timeZone: "Asia/Dhaka",
  });
  return (
    <div>
      <p className="text-[#8a8a8a]">{date}</p>
      <p className="text-3xl font-light tabular-nums">{time}</p>
    </div>
  );
}

function Testimonials() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setI((p) => (p + 1) % quotes.length), 6000);
    return () => clearInterval(id);
  }, []);
  const q = quotes[i];
  return (
    <div className="flex h-full flex-col justify-between p-10">
      <AnimatePresence mode="wait">
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.4 }}
        >
          <p className="text-2xl font-light leading-snug md:text-[28px]">
            {q.text}
          </p>
          <p className="mt-10 font-medium">{q.name}</p>
          <p className="text-sm text-[#7a7a7a]">{q.role}</p>
        </motion.div>
      </AnimatePresence>
      <div className="mt-8 flex items-center justify-between">
        <div className="flex gap-2">
          {quotes.map((_, n) => (
            <button
              key={n}
              aria-label={`Quote ${n + 1}`}
              onClick={() => setI(n)}
              className={`h-2 w-2 rounded-full transition-colors ${
                n === i ? "bg-white" : "bg-[#444]"
              }`}
            />
          ))}
        </div>
        <div className="flex gap-4 text-[#888]">
          <button
            aria-label="Previous"
            onClick={() => setI((i - 1 + quotes.length) % quotes.length)}
            className="transition-colors hover:text-white"
          >
            ‹
          </button>
          <button
            aria-label="Next"
            onClick={() => setI((i + 1) % quotes.length)}
            className="transition-colors hover:text-white"
          >
            ›
          </button>
        </div>
      </div>
    </div>
  );
}

const card = "rounded-2xl bg-[#121212] overflow-hidden";
const reveal = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
};

export default function Bento() {
  return (
    <section id="about" className="bg-black px-6 py-24">
      <div className="mx-auto grid max-w-[1200px] gap-5 lg:grid-cols-[1fr_1.6fr_1fr]">
        {/* Left card */}
        <motion.div
          {...reveal}
          className={`${card} flex flex-col justify-between p-8`}
        >
          <div>
            <h2 className="text-[26px] font-light leading-snug text-[var(--accent)]">
              Developer &amp; designer building AI products for students.
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-[#777]">
              Nutrition &amp; Food Science student at PSTU, self-taught
              developer from Chittagong. Currently building Math Strivers, an
              admission prep platform for Bangladeshi students.
            </p>
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05 }}
              className="mt-8 inline-block rounded-full bg-white px-6 py-3 text-sm font-medium text-black"
            >
              Say hello
            </motion.a>
          </div>
          <div className="mt-12">
            <Clock />
          </div>
        </motion.div>

        {/* Center: testimonials */}
        <motion.div
          {...reveal}
          transition={{ ...reveal.transition, delay: 0.1 }}
          className={`${card} min-h-[380px]`}
        >
          <Testimonials />
        </motion.div>

        {/* Right: two stacked cards */}
        <div className="grid gap-5">
          <motion.div
            {...reveal}
            transition={{ ...reveal.transition, delay: 0.2 }}
            className={`${card} p-6`}
          >
            <h3 className="font-medium">Web development</h3>
            <p className="mt-2 text-sm leading-relaxed text-[#777]">
              Full-stack products with modern web technologies.
            </p>
            <div className="relative mt-6 overflow-hidden">
              <div className="marquee-track flex gap-3">
                {[...stack, ...stack].map((s, n) => (
                  <span
                    key={n}
                    className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-black text-xs font-semibold"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            {...reveal}
            transition={{ ...reveal.transition, delay: 0.3 }}
            className={`${card} p-6`}
          >
            <h3 className="font-medium">Web design</h3>
            <p className="mt-2 text-sm leading-relaxed text-[#777]">
              Clean, pixel-careful UI and graphic design.
            </p>
            <div className="relative mt-6 flex h-[90px] items-center justify-center">
              <motion.span
                drag
                dragConstraints={{ left: -30, right: 30, top: -10, bottom: 10 }}
                whileHover={{ scale: 1.05 }}
                className="relative cursor-grab select-none border border-[#3b82f6] px-3 py-1 text-5xl font-black italic"
              >
                pritom
                <i className="absolute -left-1 -top-1 h-2 w-2 bg-white" />
                <i className="absolute -right-1 -top-1 h-2 w-2 bg-white" />
                <i className="absolute -bottom-1 -left-1 h-2 w-2 bg-white" />
                <i className="absolute -bottom-1 -right-1 h-2 w-2 bg-white" />
                <span className="absolute -bottom-6 left-0 rounded bg-[var(--accent)] px-2 py-0.5 text-[10px] not-italic font-medium text-black">
                  Pritom Das
                </span>
              </motion.span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
