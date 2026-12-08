"use client";

import Link from "next/link";
import StackCards, { type StackItem } from "./StackCards";

// Same stacking animation as Projects, for graphic design work.
// Put exports in /public/designs/ and edit the entries below.
// Full collection lives at /gallery (images in /public/gallery/).
const designs: StackItem[] = [
  {
    title: "Math Strivers Branding",
    color: "#ff7a6b",
    tag: "Branding",
    description:
      "Logo, color system and social graphics for an admission prep brand.",
    stack: ["Logo", "Social", "Brand kit"],
    image: "/designs/math-strivers-logo.jpg",
  },
  {
    title: "NFS Rangers Squad",
    color: "#c4b5fd",
    tag: "Graphics",
    description: "A squad poster listing every player of the NFS Rangers team.",
    stack: ["Poster", "Canva"],
    image: "/designs/nfs-rangers-squad.jpg",
  },
  {
    title: "Math Strivers Launch",
    color: "#fcd34d",
    tag: "UI",
    description:
      "Launch graphic showing the Math Strivers platform on a laptop screen.",
    stack: ["Figma", "Landing", "Mobile"],
    image: "/designs/math-strivers-launch.jpg",
  },
  {
    title: "Free Course Promo",
    color: "#86efac",
    tag: "Graphics",
    description: "Promo graphic announcing the Math Strivers free course.",
    stack: ["Canva", "Mobile"],
    image: "/designs/math-strivers-free-course.jpg",
  },
];

export default function Designs() {
  return (
    <section id="designs" className="bg-[#111] px-6 pb-40 pt-28">
      <div className="mx-auto mb-16 max-w-[1100px]">
        <p className="text-sm text-[#8a8a8a]">Designs</p>
        <h2 className="mt-3 max-w-[700px] text-4xl font-light leading-tight tracking-tight md:text-5xl">
          Graphics with a point of view
          <span className="text-[var(--accent)]">.</span>
        </h2>
      </div>

      <StackCards items={designs} />

      <div className="mx-auto mt-24 max-w-[1100px]">
        <Link
          href="/gallery"
          className="inline-block rounded-full bg-white px-7 py-3 text-sm font-medium text-black transition hover:bg-[#ddd]"
        >
          View all designs
        </Link>
      </div>
    </section>
  );
}
