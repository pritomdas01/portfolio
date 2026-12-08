"use client";

import { motion } from "framer-motion";

// TODO: replace with your real links and email.
const EMAIL = "contact.pritom01@gmail.com";
const socials = [
  { label: "GitHub", href: "https://github.com/pritomdas01" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/pritomdas01/" },
  { label: "Facebook", href: "https://www.facebook.com/profile.php?id=61590079963436" },
];

export default function Contact() {
  return (
    <section id="contact" className="bg-[#111] px-6 py-32">
      <div className="mx-auto max-w-[1200px]">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-[900px] text-4xl font-light leading-[1.1] tracking-tight md:text-[64px]"
        >
          It&apos;s time to build your next project. Let&apos;s work together.
        </motion.h2>

        <motion.a
          href={`mailto:${EMAIL}`}
          whileHover={{ x: 6 }}
          className="mt-12 inline-block text-2xl text-[var(--accent)] underline underline-offset-8"
        >
          {EMAIL}
        </motion.a>

        <div className="mt-24 flex flex-wrap items-center justify-between gap-6 border-t border-white/10 pt-8 text-sm text-[#777]">
          <div className="flex gap-6">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                className="transition-colors hover:text-white"
              >
                {s.label}
              </a>
            ))}
          </div>
          <p>Designed &amp; built by Pritom · © 2026</p>
        </div>
      </div>
    </section>
  );
}
