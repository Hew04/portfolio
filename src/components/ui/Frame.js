import Image from "next/image";
import { ImageOff } from "lucide-react";
import clsx from "clsx";
import { asset } from "@/lib/asset";
import { publicFileExists } from "@/lib/public-file";

/**
 * An image in a letterpress frame (ink border, 2px corners, hard shadow).
 * Pass the public/ path as `src` (no asset() needed). If the file doesn't exist
 * yet, a hatched placeholder carrying the alt text is shown instead.
 * Server component only (it checks the file at build time).
 *
 * @param {{
 *   src?: string, alt: string,
 *   ratio?: string,      // Tailwind aspect class, e.g. "aspect-[16/10]" (default) or "aspect-[4/5]"
 *   sizes?: string,      // rendered width hint, e.g. "(min-width: 1024px) 33vw, 100vw"
 *   preload?: boolean,   // true only for the main image above the fold
 *   bare?: boolean,      // no border/shadow, for images that sit inside a Card
 * }} props
 */
export default function Frame({ src, alt, ratio = "aspect-[16/10]", sizes = "100vw", preload = false, bare = false, className }) {
  return (
    <div
      className={clsx(
        "relative overflow-hidden bg-mantle",
        !bare && "rounded-xs border border-ink shadow-press",
        ratio,
        className,
      )}
    >
      {publicFileExists(src) ? (
        <Image src={asset(src)} alt={alt} fill sizes={sizes} preload={preload} className="object-cover" />
      ) : (
        <div
          role="img"
          aria-label={alt}
          className="flex size-full flex-col items-center justify-center gap-2 bg-[repeating-linear-gradient(135deg,var(--surface0)_0_1px,transparent_1px_10px)] p-4 text-center text-subtext1"
        >
          <ImageOff aria-hidden="true" size={24} />
          <span className="font-mono text-label font-bold uppercase">Image coming soon</span>
        </div>
      )}
    </div>
  );
}
