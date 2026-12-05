import Image from "next/image";
import clsx from "clsx";
import Placeholder from "@/components/ui/Placeholder";
import { asset } from "@/lib/asset";
import { publicFileExists } from "@/lib/public-file";

/**
 * An image in a letterpress frame (ink border, 2px corners, hard shadow).
 * Pass the public/ path as `src` (no asset() needed). If the file doesn't exist
 * yet, a hatched placeholder carrying the alt text is shown instead.
 * Use alt="" for decorative images (e.g. a logo next to the name it shows).
 * Server component only (it checks the file at build time).
 *
 * @param {{
 *   src?: string, alt: string,
 *   ratio?: string,      // Tailwind aspect class, e.g. "aspect-[16/10]" (default) or "aspect-[4/5]"
 *   sizes?: string,      // rendered width hint, e.g. "(min-width: 1024px) 33vw, 100vw"
 *   preload?: boolean,   // true only for the main image above the fold
 *   bare?: boolean,      // no border/shadow, for images that sit inside a Card
 *   fit?: "cover" | "contain",  // contain for logos and documents, which mustn't be cropped
 *   compact?: boolean,   // icon-only placeholder, for small boxes
 *   white?: boolean,     // a white tile in both themes, for logos drawn on white
 * }} props
 */
export default function Frame({
  src,
  alt,
  ratio = "aspect-[16/10]",
  sizes = "100vw",
  preload = false,
  bare = false,
  fit = "cover",
  compact = false,
  white = false,
  className,
}) {
  return (
    <div
      className={clsx(
        // bg-white isn't a theme token on purpose: a logo made on white needs white behind it in dark mode too
        "relative overflow-hidden",
        white ? "bg-white" : "bg-mantle",
        !bare && "rounded-xs border border-ink shadow-press",
        ratio,
        className,
      )}
    >
      {publicFileExists(src) ? (
        <Image
          src={asset(src)}
          alt={alt}
          fill
          sizes={sizes}
          preload={preload}
          className={fit === "contain" ? "object-contain p-1.5" : "object-cover"}
        />
      ) : (
        <Placeholder label={alt} text={compact ? null : undefined} />
      )}
    </div>
  );
}
