"use client";

import { useRef } from "react";
import Image from "next/image";
import clsx from "clsx";
import { ZoomIn } from "lucide-react";
import Lightbox from "@/components/ui/Lightbox";
import Placeholder from "@/components/ui/Placeholder";

/**
 * One thumbnail that opens larger in a Lightbox when clicked: a photo or
 * certificate next to some text. The thumbnail is a button with the press
 * effect and a zoom badge, so it's the only thing that looks clickable.
 *
 * This runs in the browser, so the server must resolve `src` first:
 * asset(path) when publicFileExists(path), otherwise null (shows a placeholder).
 *
 * @param {{
 *   src: string | null,
 *   alt: string,      // describes the image; also names the button
 *   title?: string,   // shown under the enlarged image (defaults to alt)
 *   meta?: string,    // small caption under the title
 *   ratio?: string,   // Tailwind aspect class for the thumbnail and the lightbox
 *   sizes?: string,   // next/image sizes for the thumbnail
 *   eager?: boolean,  // load at once instead of lazily: for a thumbnail near the top of the page
 * }} props
 */
export default function ImageZoom({ src, alt, title, meta, ratio = "aspect-[4/3]", sizes = "100vw", eager = false, className }) {
  const dialog = useRef(null);
  const closeButton = useRef(null);

  const open = () => {
    dialog.current?.showModal();
    closeButton.current?.focus();
  };

  return (
    <>
      <button
        type="button"
        onClick={open}
        className={clsx(
          "relative block w-full cursor-pointer overflow-hidden rounded-xs border border-ink bg-crust shadow-press-sm transition duration-75 ease-out hover:translate-x-px hover:translate-y-px hover:shadow-press-xs active:translate-x-0.5 active:translate-y-0.5 active:shadow-none",
          ratio,
          className,
        )}
      >
        {src ? (
          <Image src={src} alt="" fill sizes={sizes} loading={eager ? "eager" : undefined} className="object-cover" />
        ) : (
          <Placeholder text={null} />
        )}
        <span className="absolute right-2 bottom-2 inline-flex size-8 items-center justify-center rounded-xs border border-ink bg-base text-link">
          <ZoomIn aria-hidden="true" size={16} />
        </span>
        <span className="sr-only">{alt} (view larger)</span>
      </button>

      <Lightbox dialogRef={dialog} closeRef={closeButton} item={{ src, alt, title, meta }} ratio={ratio} />
    </>
  );
}
