import fs from "fs";
import path from "path";
import Link from "next/link";
import GalleryGrid, { type GalleryImage } from "../components/GalleryGrid";

export const metadata = { title: "Designs | Pritom" };

const IMG = /\.(png|jpe?g|webp|gif|avif)$/i;

const pretty = (s: string) =>
  s.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ");

// Reads /public/gallery. Loose images go under "All" only.
// Each sub-folder (e.g. /public/gallery/branding) becomes a filter.
function getImages(): GalleryImage[] {
  const root = path.join(process.cwd(), "public", "gallery");
  if (!fs.existsSync(root)) return [];

  const out: GalleryImage[] = [];
  for (const e of fs.readdirSync(root, { withFileTypes: true })) {
    if (e.isFile() && IMG.test(e.name)) {
      out.push({ src: `/gallery/${e.name}`, alt: pretty(e.name), category: "" });
    } else if (e.isDirectory()) {
      const dir = path.join(root, e.name);
      for (const f of fs.readdirSync(dir)) {
        if (IMG.test(f)) {
          out.push({
            src: `/gallery/${e.name}/${f}`,
            alt: pretty(f),
            category: pretty(e.name),
          });
        }
      }
    }
  }
  return out.sort((a, b) => a.src.localeCompare(b.src));
}

export default function GalleryPage() {
  const images = getImages();
  return (
    <main className="min-h-screen bg-[#111] px-6 pb-32 pt-32">
      <div className="mx-auto max-w-[1100px]">
        <Link
          href="/#designs"
          className="text-sm text-[#8a8a8a] transition hover:text-white"
        >
          ← Back to portfolio
        </Link>
        <h1 className="mt-6 max-w-[700px] text-4xl font-light leading-tight tracking-tight md:text-6xl">
          All designs<span className="text-[var(--accent)]">.</span>
        </h1>
        <p className="mt-4 max-w-[520px] text-[#8a8a8a]">
          Branding, social graphics and UI work. Tap any design to view it full size.
        </p>
        <div className="mt-12">
          <GalleryGrid images={images} />
        </div>
      </div>
    </main>
  );
}
