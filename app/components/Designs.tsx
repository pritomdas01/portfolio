'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';

// New design: put the file in public/designs/ and add one line here.
const designs = [
  { file: 'dcu-exam-batch.jpg', title: 'DCU Exam Batch', type: 'Social Post', width: 1080, height: 1080 },
  { file: 'nfs-rangers-squad.jpg', title: 'NFS Rangers Squad', type: 'Sports Poster', width: 939, height: 1280 },
  { file: 'math-strivers-launch.jpg', title: 'Math Strivers Launch', type: 'Social Post', width: 1080, height: 1080 },
  { file: 'math-strivers-free-course.jpg', title: 'Free Course Banner', type: 'Banner', width: 1200, height: 630 },
  { file: 'math-strivers-logo.jpg', title: 'Math Strivers Logo', type: 'Logo', width: 1024, height: 1024 },
];

// Paste a Google Drive folder link here to show a "See more work" button.
const moreWorkLink = '';

export default function Designs() {
  const [selected, setSelected] = useState<(typeof designs)[number] | null>(null);

  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setSelected(null);
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [selected]);

  return (
    <section id="designs" className="py-20 md:py-32 px-6 max-w-6xl mx-auto">
      <p className="text-violet-400 text-sm tracking-[0.3em] uppercase mb-4">Graphics</p>
      <h2 className="text-4xl md:text-5xl font-bold mb-10">
        Designs<span className="text-violet-400">.</span>
      </h2>

      <div className="columns-2 lg:columns-3 gap-3 md:gap-6">
        {designs.map((d, i) => (
          <motion.button
            type="button"
            key={d.file}
            onClick={() => setSelected(d)}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className="group mb-3 md:mb-6 block w-full break-inside-avoid text-left rounded-xl overflow-hidden border border-white/[0.08] bg-white/[0.03] hover:border-violet-500/40"
          >
            <Image
              src={`/designs/${d.file}`}
              alt={d.title}
              width={d.width}
              height={d.height}
              sizes="(min-width: 1024px) 360px, 50vw"
              className="w-full h-auto transition-transform duration-500 group-hover:scale-105"
            />
            <span className="relative block px-3 py-2 bg-[#0b0b0b]">
              <span className="block text-sm font-medium">{d.title}</span>
              <span className="block text-xs text-white/40">{d.type}</span>
            </span>
          </motion.button>
        ))}
      </div>

      {moreWorkLink && (
        <div className="mt-8 text-center">
          <a href={moreWorkLink} target="_blank" rel="noopener noreferrer" className="inline-block px-8 py-3 border border-white/10 hover:border-violet-400/50 rounded-full text-sm">
            See more work ↗
          </a>
        </div>
      )}

      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selected.title}
          onClick={() => setSelected(null)}
          className="fixed inset-0 z-[60] bg-black/90 flex items-center justify-center p-4"
        >
          <button type="button" aria-label="Close" className="absolute top-4 right-5 text-3xl text-white/80">✕</button>
          <Image
            src={`/designs/${selected.file}`}
            alt={selected.title}
            width={selected.width}
            height={selected.height}
            sizes="100vw"
            className="w-auto h-auto max-w-full max-h-[85vh] rounded-lg"
          />
        </div>
      )}
    </section>
  );
}
