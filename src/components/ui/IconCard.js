import Card from "@/components/ui/Card";
import Icon from "@/components/ui/Icon";
import MixedText from "@/components/ui/MixedText";

/**
 * Icon in an ink box, a title and a short text: home highlights, personal qualities…
 * `label` adds a small mono caption above the text (e.g. "In practice").
 * Title and text usually come from data files, so Japanese in them (改善) is
 * marked lang="ja" through MixedText.
 * Server component only (uses Icon).
 *
 * @param {{ icon: string, title: string, label?: string, headingLevel?: "h2" | "h3" }} props
 */
export default function IconCard({ icon, title, label, headingLevel: Heading = "h3", children }) {
  return (
    <Card className="h-full">
      <span className="inline-flex size-11 items-center justify-center rounded-xs border border-ink bg-base text-link">
        <Icon name={icon} size={22} />
      </span>
      <Heading className="mt-4 text-h3">
        <MixedText>{title}</MixedText>
      </Heading>
      {label && <p className="mt-3 font-mono text-label font-bold text-subtext1 uppercase">{label}</p>}
      <p className={label ? "mt-1 text-subtext1" : "mt-2 text-subtext1"}>
        <MixedText>{children}</MixedText>
      </p>
    </Card>
  );
}
