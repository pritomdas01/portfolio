"use client";

import { motion } from "framer-motion";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  return (
    <section
      id="top"
      className="grid min-h-screen grid-cols-1 bg-[#111] md:grid-cols-2"
    >
      {/* Left: copy */}
      <div className="flex flex-col justify-center px-6 pb-12 pt-28 md:px-[76px]">
        <motion.span
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease }}
          className="mb-8 inline-flex w-fit items-center gap-2 rounded-full bg-black px-3.5 py-2 text-xs"
        >
          <span className="pulse-dot h-2 w-2 rounded-full bg-[#b6f09c]" />
          Open for new projects
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease }}
          className="max-w-[560px] text-[44px] font-light leading-[1.08] tracking-tight md:text-[56px]"
        >
          Built to solve real problems, designed to feel{" "}
          <span className="text-[var(--accent)]">effortless</span>.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease }}
          className="mt-8 max-w-[480px] text-lg leading-relaxed text-[#777]"
        >
          I&apos;m a developer and designer from Chittagong, building
          AI-powered products with modern web technologies.
        </motion.p>

        <motion.a
          href="#projects"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease }}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
          className="mt-10 w-fit rounded-full bg-white px-8 py-4 text-sm font-medium text-black"
        >
          Find out more
        </motion.a>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-14 text-xs leading-6 text-[#666]"
        >
          Find me at{" "}
          <a
            href="https://github.com/pritomdas01"
            className="text-[var(--accent)] underline"
          >
            GitHub
          </a>{" "}
          and{" "}
          <a href="#contact" className="text-[var(--accent)] underline">
            LinkedIn
          </a>
          .
          <br />
          {/* TODO: put a real PDF at /public/resume.pdf */}
          Download my{" "}
          <a href="/resume.pdf" className="text-[var(--accent)] underline">
            resume
          </a>
        </motion.p>
      </div>

      {/* Right: full-height photo */}
      <motion.div
        initial={{ opacity: 0, scale: 1.06 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, ease }}
        className="relative min-h-[420px] overflow-hidden bg-[#8a847d]"
      >
        {/* Put your photo at /public/pritom.jpg */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/pritom.jpg"
          alt="Pritom Das"
          className="absolute inset-0 h-full w-full object-cover"
        />
      </motion.div>
    </section>
  );
}
