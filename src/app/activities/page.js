import { Fragment } from "react";
import clsx from "clsx";
import Breadcrumb from "@/components/layout/Breadcrumb";
import Badge from "@/components/ui/Badge";
import Card from "@/components/ui/Card";
import Icon from "@/components/ui/Icon";
import ImageZoom from "@/components/ui/ImageZoom";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import { activities, activityTypes } from "@/data/activities";
import { profile } from "@/data/profile";
import { asset } from "@/lib/asset";
import { dateTimeAttr, formatMonth } from "@/lib/dates";
import { publicFileExists } from "@/lib/public-file";

export const metadata = {
  title: "Activities",
  description: `What ${profile.name} does and learns outside the classroom: classes, events, clubs, volunteering and competitions.`,
};

const label = "font-mono text-label font-bold text-subtext1 uppercase";

/** The date column: the `period` as written, or the month (with "– Present" while ongoing) */
function When({ date, period, ongoing }) {
  // Each part stays whole if the narrow date column wraps: "2017 – 2020 ·" / "2025", "May 2026" / "– Present"
  if (period) {
    return period.split(" · ").map((part, i) => (
      <Fragment key={part}>
        {i > 0 && " · "}
        <span className="whitespace-nowrap">{part}</span>
      </Fragment>
    ));
  }
  return (
    <>
      <time dateTime={dateTimeAttr(date)} className="whitespace-nowrap">
        {formatMonth(date)}
      </time>
      {ongoing && (
        <>
          {" "}
          <span className="whitespace-nowrap">– Present</span>
        </>
      )}
    </>
  );
}

export default function ActivitiesPage() {
  // Newest first, whatever order the data file uses ("YYYY-MM" strings sort by date)
  const timeline = [...activities].sort((a, b) => String(b.date).localeCompare(String(a.date)));

  return (
    <>
      <Breadcrumb items={[{ label: "Activities" }]} />

      <Section aria-labelledby="activities-title">
        <SectionHeading
          as="h1"
          id="activities-title"
          eyebrow="Activities"
          title={
            <>
              What I do and learn <em>outside the classroom.</em>
            </>
          }
          lead="Newest first: the classes, events and clubs I’ve taken part in, and what each one taught me."
        />

        {/* Same timeline as /education: a 1px ink rail; on md+ the dates sit in their own column */}
        <ol className="relative space-y-10 before:absolute before:inset-y-0 before:left-1.5 before:w-px before:bg-ink md:before:left-42">
          {timeline.map(({ title, type, organiser, date, period, ongoing, role, description, gained, images, link }, i) => {
            const id = `activity-${i}`;
            const when = period ?? (ongoing ? `${formatMonth(date)} – Present` : formatMonth(date));
            // The lightbox runs in the browser, so resolve image paths (or null) here. Each image's
            // description is its caption, with the activity and its dates underneath.
            const items = (images ?? []).map((image) => ({
              src: publicFileExists(image.src) ? asset(image.src) : null,
              alt: image.alt,
              meta: `${title} · ${when}`,
            }));
            return (
              <li key={`${date}-${title}`} className="relative pl-8 md:grid md:grid-cols-[9rem_1fr] md:gap-x-12 md:pl-0">
                {/* Marker on the rail: filled while ongoing, hollow once finished (as on /education) */}
                <span
                  aria-hidden="true"
                  className={clsx(
                    "absolute top-1.5 left-1.5 size-3 -translate-x-1/2 border border-ink md:top-7 md:left-42",
                    ongoing ? "bg-primary" : "bg-base",
                  )}
                />
                <p className="mb-3 font-mono text-label font-bold text-link uppercase md:mb-0 md:pt-6 md:text-right">
                  <When date={date} period={period} ongoing={ongoing} />
                </p>

                {/* Display only: the image thumbnail and the link are the only things to click */}
                <Card
                  as="article"
                  aria-labelledby={id}
                  className={items.length > 0 ? "sm:grid sm:grid-cols-[1fr_11rem] sm:items-start sm:gap-8" : undefined}
                >
                  <div>
                    <Badge>
                      <Icon name={activityTypes[type]} size={14} className="text-link" />
                      {type}
                    </Badge>
                    <h2 id={id} className="mt-3 text-h3">
                      {title}
                    </h2>

                    <dl className="mt-4 grid max-w-measure gap-4 sm:grid-cols-2">
                      <div>
                        <dt className={label}>Organiser</dt>
                        <dd className="mt-1">{organiser}</dd>
                      </div>
                      <div>
                        <dt className={label}>Role</dt>
                        <dd className="mt-1">{role}</dd>
                      </div>
                    </dl>

                    <p className="mt-4 max-w-measure">{description}</p>

                    <div className="mt-5 border-t border-dotted border-surface1 pt-4">
                      <h3 className={label}>What I gained</h3>
                      <p className="mt-1.5 max-w-measure">{gained}</p>
                    </div>

                    {link && (
                      <p className="mt-4">
                        <a
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[0.95rem] text-link underline decoration-1 hover:decoration-2"
                        >
                          {/* The ↗ is drawn here, hidden from screen readers, which hear "(opens in a new tab)" */}
                          {link.label.replace(/\s*↗$/, "")} <span aria-hidden="true">↗</span>
                          <span className="sr-only"> (opens in a new tab)</span>
                        </a>
                      </p>
                    )}
                  </div>

                  {items.length > 0 && (
                    <ImageZoom
                      items={items}
                      sizes="(min-width: 640px) 176px, 100vw"
                      eager={i === 0} // the newest entry's image is on screen as the page opens
                      className="mt-6 sm:mt-0"
                    />
                  )}
                </Card>
              </li>
            );
          })}
        </ol>
      </Section>
    </>
  );
}
