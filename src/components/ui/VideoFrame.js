import { Video } from "lucide-react";
import clsx from "clsx";
import Placeholder from "@/components/ui/Placeholder";
import { asset } from "@/lib/asset";
import { publicFileExists } from "@/lib/public-file";

/**
 * A video in a letterpress frame, with native controls and no autoplay (the
 * visitor stays in control). Adds a captions track when the .vtt file exists,
 * and shows a placeholder until the video itself exists.
 * Server component only (it checks the files at build time).
 *
 * @param {{ src?: string, captions?: string, poster?: string, label: string, type?: string }} props
 */
export default function VideoFrame({ src, captions, poster, label, type = "video/mp4", className }) {
  return (
    <div className={clsx("aspect-video overflow-hidden rounded-xs border border-ink bg-mantle shadow-press", className)}>
      {publicFileExists(src) ? (
        <video
          controls
          playsInline
          preload="metadata"
          poster={publicFileExists(poster) ? asset(poster) : undefined}
          aria-label={label}
          className="size-full bg-crust"
        >
          <source src={asset(src)} type={type} />
          {publicFileExists(captions) && (
            <track kind="captions" src={asset(captions)} srcLang="en" label="English" default />
          )}
          Your browser can’t play this video. <a href={asset(src)}>Download it instead.</a>
        </video>
      ) : (
        <Placeholder label={label} text="Video coming soon" icon={Video} />
      )}
    </div>
  );
}
