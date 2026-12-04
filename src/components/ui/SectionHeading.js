import clsx from "clsx";

/**
 * Eyebrow label + display heading + optional lead, the way every section opens.
 * Wrap the key phrase of `title` in <em> for the italic blue accent:
 *   <SectionHeading eyebrow="Work" title={<>Featured <em>projects.</em></>} />
 * Pass `id` and point the section's aria-labelledby at it.
 *
 * @param {{ eyebrow?: React.ReactNode, title: React.ReactNode, lead?: React.ReactNode, as?: "h1" | "h2", id?: string }} props
 */
export default function SectionHeading({ eyebrow, title, lead, as: Tag = "h2", id, className }) {
  return (
    <div className={clsx("mb-8", className)}>
      {eyebrow && (
        <p className="relative mb-4 border-b border-ink pb-2 font-mono text-label font-bold text-subtext1 uppercase after:absolute after:-bottom-px after:left-0 after:h-px after:w-9 after:bg-primary">
          {eyebrow}
        </p>
      )}
      <Tag id={id} className={Tag === "h1" ? "text-h1" : "text-h2"}>
        {title}
      </Tag>
      {lead && <p className="mt-3 max-w-measure text-lead text-subtext1">{lead}</p>}
    </div>
  );
}
