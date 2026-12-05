"use client";

import { useId } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import Button from "@/components/ui/Button";
import Placeholder from "@/components/ui/Placeholder";

/**
 * The enlarged-image view shared by Gallery and ImageZoom. It's a native modal
 * <dialog>: keyboard focus stays inside, Esc closes it, the page behind is inert,
 * and focus returns to whatever opened it. Clicking outside the image closes it.
 *
 * The owner opens it with `dialogRef.current.showModal()`, then focuses
 * `closeRef` (otherwise the browser focuses the first control, e.g. "Previous").
 *
 * With more than one image (`count` > 1) it shows "2 / 6" with previous / next
 * buttons, and ← / → step through them too; `onStep(-1 | 1)` asks the owner to
 * move `index` (wrapping round at the ends).
 *
 * @param {{
 *   dialogRef: React.RefObject<HTMLDialogElement | null>,
 *   closeRef: React.RefObject<HTMLButtonElement | null>,
 *   item?: { src: string | null, alt: string, title?: string, meta?: string },
 *   ratio: string,     // Tailwind aspect class for the image box
 *   index?: number,    // which image this is, from 0
 *   count?: number,    // how many images there are
 *   onStep?: (delta: -1 | 1) => void,
 * }} props
 */
export default function Lightbox({ dialogRef, closeRef, item, ratio, index = 0, count = 1, onStep }) {
  const titleId = useId();
  const close = () => dialogRef.current?.close();
  const many = count > 1 && onStep;

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onKeyDown={(event) => {
        if (!many) return;
        if (event.key === "ArrowLeft") onStep(-1);
        if (event.key === "ArrowRight") onStep(1);
      }}
      // A click on the dialog element itself is a click on the backdrop
      onClick={(event) => event.target === event.currentTarget && close()}
      className="m-auto max-h-[calc(100%-2rem)] w-[min(64rem,calc(100%-2rem))] overflow-auto rounded-xs border border-ink bg-base p-0 text-text shadow-press backdrop:bg-crust/85 backdrop:backdrop-blur-sm"
    >
      {item && (
        <figure>
          <div className={`relative w-full ${ratio} max-h-[70vh] bg-crust`}>
            {item.src ? (
              <Image src={item.src} alt={item.alt} fill sizes="(min-width: 1024px) 64rem, 100vw" className="object-contain" />
            ) : (
              <Placeholder label={item.alt} />
            )}
          </div>
          <figcaption className="flex flex-wrap items-center justify-between gap-4 border-t border-ink p-4 sm:p-5">
            <div>
              <h2 id={titleId} className="text-h3">
                {item.title ?? item.alt}
              </h2>
              {item.meta && <p className="mt-1 font-mono text-label font-bold text-subtext1 uppercase">{item.meta}</p>}
            </div>
            <div className="flex items-center gap-2">
              {many && (
                <>
                  <p aria-live="polite" className="mr-2 font-mono text-label font-bold text-subtext1 uppercase">
                    {index + 1} / {count}
                  </p>
                  <Button variant="outline" size="icon" onClick={() => onStep(-1)} aria-label="Previous image">
                    <ChevronLeft aria-hidden="true" size={18} />
                  </Button>
                  <Button variant="outline" size="icon" onClick={() => onStep(1)} aria-label="Next image">
                    <ChevronRight aria-hidden="true" size={18} />
                  </Button>
                </>
              )}
              <Button ref={closeRef} variant="outline" size="icon" onClick={close} aria-label="Close">
                <X aria-hidden="true" size={18} />
              </Button>
            </div>
          </figcaption>
        </figure>
      )}
    </dialog>
  );
}
