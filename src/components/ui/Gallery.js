"use client";

import { useId, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Placeholder from "@/components/ui/Placeholder";

/**
 * A grid of image cards that open in a lightbox. The lightbox is a native modal
 * <dialog>: keyboard focus stays inside, Esc closes it, the page behind is inert,
 * and focus returns to the card afterwards. ← / → step through the images;
 * clicking outside the image closes it.
 *
 * This runs in the browser, so the server must resolve each `src` first:
 * asset(path) when publicFileExists(path), otherwise null (shows a placeholder).
 *
 * @param {{
 *   items: { src: string | null, alt: string, title?: string, meta?: string }[],
 *   label: string,   // names the list for screen readers, e.g. "Certificates"
 *   ratio?: string,  // Tailwind aspect class for thumbnails and the lightbox
 * }} props
 */
export default function Gallery({ items, label, ratio = "aspect-[7/5]" }) {
  const dialog = useRef(null);
  const closeButton = useRef(null);
  const titleId = useId();
  const [index, setIndex] = useState(0);
  const current = items[index];
  const many = items.length > 1;

  const open = (i) => {
    setIndex(i);
    dialog.current?.showModal();
    closeButton.current?.focus();
  };
  const close = () => dialog.current?.close();
  const step = (delta) => setIndex((i) => (i + delta + items.length) % items.length);

  return (
    <>
      <ul aria-label={label} className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item, i) => (
          <li key={`${item.title ?? item.alt}-${i}`}>
            <Card interactive flush className="flex h-full flex-col overflow-hidden">
              <div className={`relative ${ratio} border-b border-ink bg-crust`}>
                {item.src ? (
                  <Image
                    src={item.src}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
                    className="object-cover"
                  />
                ) : (
                  <Placeholder />
                )}
              </div>
              <div className="p-5">
                {/* One button, stretched over the whole card, inside the heading */}
                <h3 className="text-h3">
                  <button
                    type="button"
                    onClick={() => open(i)}
                    className="cursor-pointer text-left after:absolute after:inset-0 hover:text-link"
                  >
                    {item.title ?? <span className="sr-only">{item.alt}</span>}
                    <span className="sr-only"> (view larger)</span>
                  </button>
                </h3>
                {item.meta && <p className="mt-1 font-mono text-label font-bold text-subtext1 uppercase">{item.meta}</p>}
              </div>
            </Card>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        aria-labelledby={titleId}
        onKeyDown={(event) => {
          if (!many) return;
          if (event.key === "ArrowLeft") step(-1);
          if (event.key === "ArrowRight") step(1);
        }}
        // A click on the dialog element itself is a click on the backdrop
        onClick={(event) => event.target === event.currentTarget && close()}
        className="m-auto max-h-[calc(100%-2rem)] w-[min(64rem,calc(100%-2rem))] overflow-auto rounded-xs border border-ink bg-base p-0 text-text shadow-press backdrop:bg-crust/85 backdrop:backdrop-blur-sm"
      >
        {current && (
          <figure>
            <div className={`relative w-full ${ratio} max-h-[70vh] bg-crust`}>
              {current.src ? (
                <Image src={current.src} alt={current.alt} fill sizes="(min-width: 1024px) 64rem, 100vw" className="object-contain" />
              ) : (
                <Placeholder label={current.alt} />
              )}
            </div>
            <figcaption className="flex flex-wrap items-center justify-between gap-4 border-t border-ink p-4 sm:p-5">
              <div>
                <h2 id={titleId} className="text-h3">
                  {current.title ?? current.alt}
                </h2>
                {current.meta && (
                  <p className="mt-1 font-mono text-label font-bold text-subtext1 uppercase">{current.meta}</p>
                )}
              </div>
              <div className="flex items-center gap-2">
                {many && (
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
                )}
                <Button ref={closeButton} variant="outline" size="icon" onClick={close} aria-label="Close">
                  <X aria-hidden="true" size={18} />
                </Button>
              </div>
            </figcaption>
          </figure>
        )}
      </dialog>
    </>
  );
}
