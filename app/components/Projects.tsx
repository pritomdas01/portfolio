"use client";

import StackCards, { type StackItem } from "./StackCards";

// Put screenshots in /public/projects/ and fill in `image` + `href`.
const projects: StackItem[] = [
  {
    title: "Math Strivers",
    color: "#ff7a6b",
    tag: "Ongoing",
    description:
      "AI-powered university admission prep for Bangladeshi students, with MCQ tests and Bengali explanations.",
    stack: ["Next.js", "Supabase", "Claude"],
    image: "/projects/math-strivers.jpg",
    href: "hhttps://admission-ai-rho.vercel.app/", // TODO real link
  },
  {
    title: "Fluent BD",
    color: "#7dd3fc",
    tag: "Pending",
    description:
      "English learning platform with an AI tutor, voice responses and interactive lessons.",
    stack: ["Next.js", "ElevenLabs", "Supabase"],
    // image: "/projects/fluent-bd.png",
    // href: "https://example.com", // TODO real link
  },
  {
    title: "GST Rank Estimator",
    color: "#b6f09c",
    tag: "Pending",
    description:
      "Estimate your GST exam rank with mark-based prediction and dashboard views.",
    stack: ["HTML", "JavaScript", "localStorage"],
    // image: "/projects/gst-rank.png",
    // href: "https://example.com", // TODO real link
  },
];

export default function Projects() {
  return (
    <section id="projects" className="bg-black px-6 pb-40 pt-28">
      <div className="mx-auto mb-16 max-w-[1100px]">
        <p className="text-sm text-[#8a8a8a]">Projects</p>
        <h2 className="mt-3 max-w-[700px] text-4xl font-light leading-tight tracking-tight md:text-5xl">
          Helping students prepare, learn and rank better
          <span className="text-[var(--accent)]">.</span>
        </h2>
      </div>
      <StackCards items={projects} />
    </section>
  );
}
