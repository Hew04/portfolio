"use client";

import { useId } from "react";
import Image from "next/image";
import { X } from "lucide-react";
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
 * @param {{
 *   dialogRef: React.RefObject<HTMLDialogElement | null>,
 *   closeRef: React.RefObject<HTMLButtonElement | null>,
 *   item?: { src: string | null, alt: string, title?: string, meta?: string },
 *   ratio: string,               // Tailwind aspect class for the image box
 *   controls?: React.ReactNode,  // extra controls before Close (e.g. previous / next)
 *   onKeyDown?: (event: React.KeyboardEvent) => void,
 * }} props
 */
export default function Lightbox({ dialogRef, closeRef, item, ratio, controls, onKeyDown }) {
  const titleId = useId();
  const close = () => dialogRef.current?.close();

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onKeyDown={onKeyDown}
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
              {controls}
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
