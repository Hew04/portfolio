import { ImageOff } from "lucide-react";

/**
 * The hatched "coming soon" box shown while a media file is missing from public/.
 * It keeps the alt text (role="img" + aria-label), so screen readers lose nothing.
 *
 * @param {{ label: string, text?: string, icon?: React.ComponentType }} props
 */
export default function Placeholder({ label, text = "Image coming soon", icon: IconComponent = ImageOff }) {
  return (
    <div
      role="img"
      aria-label={label}
      className="flex size-full flex-col items-center justify-center gap-2 bg-[repeating-linear-gradient(135deg,var(--surface0)_0_1px,transparent_1px_10px)] p-4 text-center text-subtext1"
    >
      <IconComponent aria-hidden="true" size={24} />
      <span className="font-mono text-label font-bold uppercase">{text}</span>
    </div>
  );
}
