"use client";

import StackCards, { type StackItem } from "./StackCards";

// Same stacking animation as Projects, for graphic design work.
// Put exports in /public/designs/ and edit the entries below.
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
    title: "Social Media Posts",
    color: "#c4b5fd",
    tag: "Graphics",
    description:
      "Exam-season campaign posts and carousels made to be read in seconds.",
    stack: ["Posts", "Carousel", "Canva"],
    image: "/designs/nfs-rangers-squad.jpg",
  },
  {
    title: "UI Concepts",
    color: "#fcd34d",
    tag: "UI",
    description:
      "Interface explorations and landing page concepts before they hit code.",
    stack: ["Figma", "Landing", "Mobile"],
    image: "/designs/math-strivers-launch.jpg",
  },
{
    title: "Course",
    color: "#fcd34d",
    tag: "UI",
    description:
      "Course launch .",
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
    </section>
  );
}
// public/designs/math-strivers-free-course.jpg
