"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import clsx from "clsx";
import { Play } from "lucide-react";

// The letterpress frame (design-language §4 and §6), shared by the poster and the player
const frame = "relative block aspect-video w-full overflow-hidden rounded-xs border border-ink bg-crust shadow-press";

// autoplay: it starts at once, since the visitor just pressed play; rel=0: related videos
// only from the same channel; cc_load_policy=1: captions on
const playerOptions = new URLSearchParams({ autoplay: "1", rel: "0", cc_load_policy: "1" });

/**
 * A YouTube video that loads nothing from YouTube until the visitor asks for it.
 * First it shows a poster (the project's own image) with a play key; pressing it
 * swaps in the youtube-nocookie.com player and moves focus to it, so the keyboard
 * controls the video straight away. A "Watch on YouTube" link underneath works
 * without JavaScript.
 *
 * The page resolves `poster` (asset(path) when publicFileExists(path), else null).
 *
 * @param {{
 *   id: string,            // the YouTube video ID (youtubeId() from @/lib/youtube)
 *   title: string,         // e.g. "SmartCampus Connect demo video"
 *   poster?: string | null,
 *   url: string,           // the normal YouTube page, for the fallback link
 * }} props
 */
export default function VideoEmbed({ id, title, poster, url }) {
  const [playing, setPlaying] = useState(false);
  const player = useRef(null);

  // The poster button has just disappeared: put focus on the player instead of losing it
  useEffect(() => {
    if (playing) player.current?.focus();
  }, [playing]);

  return (
    <div>
      {playing ? (
        <div className={frame}>
          <iframe
            ref={player}
            src={`https://www.youtube-nocookie.com/embed/${id}?${playerOptions}`}
            title={title}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
            className="absolute inset-0 size-full"
          />
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          aria-label={`Play the ${title}`}
          className={clsx(frame, "group cursor-pointer")}
        >
          {poster && (
            <Image src={poster} alt="" fill sizes="(min-width: 1024px) 900px, 100vw" className="object-cover object-top" />
          )}
          {/* The play key: a primary printer's key that sinks when the poster is hovered or pressed */}
          <span aria-hidden="true" className="absolute inset-0 flex items-center justify-center">
            <span className="inline-flex min-h-12 items-center gap-2.5 rounded-xs border border-ink bg-primary px-6 py-3 font-mono text-button font-bold text-on-primary uppercase shadow-press-sm transition duration-75 ease-out group-hover:translate-x-px group-hover:translate-y-px group-hover:shadow-press-xs group-active:translate-x-0.5 group-active:translate-y-0.5 group-active:shadow-none">
              <Play size={18} className="fill-current" /> Play video
            </span>
          </span>
        </button>
      )}
      <p className="mt-3">
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[0.95rem] text-link underline decoration-1 hover:decoration-2"
        >
          Watch on YouTube <span aria-hidden="true">↗</span>
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      </p>
    </div>
  );
}
