import { ImageOff } from "lucide-react";

/**
 * The hatched "coming soon" box shown while a media file is missing from public/.
 * With a `label` it stands in for the image (role="img" + the alt text); with an
 * empty label it's decorative and hidden from screen readers. `text={null}`
 * shows the icon only, for small boxes such as logos.
 *
 * @param {{ label?: string, text?: string | null, icon?: React.ComponentType }} props
 */
export default function Placeholder({ label = "", text = "Image coming soon", icon: IconComponent = ImageOff }) {
  return (
    <div
      role={label ? "img" : undefined}
      aria-label={label || undefined}
      aria-hidden={label ? undefined : true}
      className="flex size-full flex-col items-center justify-center gap-2 bg-[repeating-linear-gradient(135deg,var(--surface0)_0_1px,transparent_1px_10px)] p-2 text-center text-subtext1"
    >
      <IconComponent aria-hidden="true" size={24} />
      {text && <span className="font-mono text-label font-bold uppercase">{text}</span>}
    </div>
  );
}
