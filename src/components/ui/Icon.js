import { icons } from "lucide-react";

/**
 * Renders a lucide icon from its name, so data files can say `icon: "Palette"`
 * (names: https://lucide.dev/icons). Unknown names fall back to a dot.
 * Server component only: in a "use client" file this would ship every icon.
 *
 * @param {{ name: string, size?: number }} props
 */
export default function Icon({ name, size = 24, className }) {
  const LucideIcon = icons[name] ?? icons.Dot;
  return <LucideIcon aria-hidden="true" size={size} className={className} />;
}
