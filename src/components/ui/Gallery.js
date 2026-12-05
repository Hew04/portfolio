"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import clsx from "clsx";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Lightbox from "@/components/ui/Lightbox";
import Placeholder from "@/components/ui/Placeholder";

/**
 * A grid of image cards that open in a Lightbox (a native modal <dialog>: focus
 * stays inside, Esc closes it, focus returns to the card afterwards).
 * ← / → step through the images; clicking outside the image closes it.
 * Items without a title or meta show as image-only cards.
 * `fit="cover"` (default) fills each box, keeping the top of the image (where a
 * screenshot's heading is); `fit="contain"` shows images whole on the page colour,
 * e.g. phone screens in portrait boxes. The lightbox always shows the whole image.
 *
 * This runs in the browser, so the server must resolve each `src` first:
 * asset(path) when publicFileExists(path), otherwise null (shows a placeholder).
 *
 * @param {{
 *   items: { src: string | null, alt: string, title?: string, meta?: string }[],
 *   label: string,   // names the list for screen readers, e.g. "Certificates"
 *   ratio?: string,  // Tailwind aspect class for thumbnails and the lightbox
 *   fit?: "cover" | "contain",
 * }} props
 */
export default function Gallery({ items, label, ratio = "aspect-[7/5]", fit = "cover" }) {
  const dialog = useRef(null);
  const closeButton = useRef(null);
  const [index, setIndex] = useState(0);
  const current = items[index];
  const many = items.length > 1;

  const open = (i) => {
    setIndex(i);
    dialog.current?.showModal();
    closeButton.current?.focus();
  };
  const step = (delta) => setIndex((i) => (i + delta + items.length) % items.length);

  return (
    <>
      <ul aria-label={label} className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item, i) => {
          const captioned = Boolean(item.title || item.meta);
          const name = (
            <>
              {item.title ?? <span className="sr-only">{item.alt}</span>}
              <span className="sr-only"> (view larger)</span>
            </>
          );
          return (
            <li key={`${item.title ?? item.alt}-${i}`}>
              {/* Captioned cards fill the row's height; image-only cards stay as tall as the image */}
              <Card interactive flush className={clsx("flex flex-col overflow-hidden", captioned && "h-full")}>
                <div
                  className={clsx(
                    "relative",
                    ratio,
                    fit === "contain" ? "bg-base" : "bg-crust",
                    captioned && "border-b border-ink",
                  )}
                >
                  {item.src ? (
                    <Image
                      src={item.src}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
                      className={fit === "contain" ? "object-contain p-3" : "object-cover object-top"}
                    />
                  ) : (
                    <Placeholder />
                  )}
                </div>
                {captioned ? (
                  <div className="p-5">
                    {/* One button, stretched over the whole card, inside the heading */}
                    <h3 className="text-h3">
                      <button
                        type="button"
                        onClick={() => open(i)}
                        className="cursor-pointer text-left after:absolute after:inset-0 hover:text-link"
                      >
                        {name}
                      </button>
                    </h3>
                    {item.meta && <p className="mt-1 font-mono text-label font-bold text-subtext1 uppercase">{item.meta}</p>}
                  </div>
                ) : (
                  // No caption: just the image, with the button laid over it
                  <button type="button" onClick={() => open(i)} className="absolute inset-0 cursor-pointer">
                    {name}
                  </button>
                )}
              </Card>
            </li>
          );
        })}
      </ul>

      <Lightbox
        dialogRef={dialog}
        closeRef={closeButton}
        item={current}
        ratio={ratio}
        onKeyDown={(event) => {
          if (!many) return;
          if (event.key === "ArrowLeft") step(-1);
          if (event.key === "ArrowRight") step(1);
        }}
        controls={
          many && (
            <>
              <p aria-live="polite" className="mr-2 font-mono text-label font-bold text-subtext1 uppercase">
                {index + 1} / {items.length}
              </p>
              <Button variant="outline" size="icon" onClick={() => step(-1)} aria-label="Previous image">
                <ChevronLeft aria-hidden="true" size={18} />
              </Button>
              <Button variant="outline" size="icon" onClick={() => step(1)} aria-label="Next image">
                <ChevronRight aria-hidden="true" size={18} />
              </Button>
            </>
          )
        }
      />
    </>
  );
}
