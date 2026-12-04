import clsx from "clsx";
import Breadcrumb from "@/components/layout/Breadcrumb";
import Badge from "@/components/ui/Badge";
import Card from "@/components/ui/Card";
import Frame from "@/components/ui/Frame";
import Gallery from "@/components/ui/Gallery";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import { certificates, education } from "@/data/education";
import { profile } from "@/data/profile";
import { asset } from "@/lib/asset";
import { dateTimeAttr, formatMonth } from "@/lib/dates";
import { publicFileExists } from "@/lib/public-file";

export const metadata = {
  title: "Education",
  description: `Academic history of ${profile.name}: programmes, results, key courses, achievements and certificates.`,
};

const label = "font-mono text-label font-bold text-subtext1 uppercase";

function Years({ start, end }) {
  return (
    <>
      <time dateTime={dateTimeAttr(start)}>{start}</time>
      {" – "}
      {end ? <time dateTime={dateTimeAttr(end)}>{end}</time> : "Present"}
    </>
  );
}

export default function EducationPage() {
  // The gallery runs in the browser, so resolve image paths (or null) here
  const certificateItems = certificates.map(({ title, issuer, date, image }) => ({
    src: publicFileExists(image?.src) ? asset(image.src) : null,
    alt: image?.alt ?? title,
    title,
    meta: [issuer, formatMonth(date)].filter(Boolean).join(" · "),
  }));

  return (
    <>
      <Breadcrumb items={[{ label: "Education" }]} />

      <Section aria-labelledby="education-title">
        <SectionHeading
          as="h1"
          id="education-title"
          eyebrow="Academic history"
          title={
            <>
              Where I’ve <em>learned.</em>
            </>
          }
          lead="Newest first: the programmes I’ve studied, with results, key courses and achievements."
        />

        {/* Timeline: a 1px ink rail joins the entries; on md+ the years sit in their own column */}
        <ol className="relative space-y-10 before:absolute before:inset-y-0 before:left-1.5 before:w-px before:bg-ink md:before:left-42">
          {education.map(({ institution, logo, programme, startYear, endYear, results, courses, achievements }, i) => {
            const id = `school-${i}`;
            const ongoing = !endYear;
            return (
              <li key={institution} className="relative pl-8 md:grid md:grid-cols-[9rem_1fr] md:gap-x-12 md:pl-0">
                {/* Marker on the rail: filled while ongoing, hollow once finished */}
                <span
                  aria-hidden="true"
                  className={clsx(
                    "absolute top-1.5 left-1.5 size-3 -translate-x-1/2 border border-ink md:top-7 md:left-42",
                    ongoing ? "bg-primary" : "bg-base",
                  )}
                />
                <p className="mb-3 font-mono text-label font-bold text-link uppercase md:mb-0 md:pt-6 md:text-right">
                  <Years start={startYear} end={endYear} />
                </p>

                <Card as="article" aria-labelledby={id}>
                  <div className="flex items-start gap-4">
                    <Frame
                      src={logo}
                      alt=""
                      bare
                      compact
                      fit="contain"
                      ratio="aspect-square"
                      sizes="56px"
                      className="w-14 shrink-0 rounded-xs border border-ink"
                    />
                    <div>
                      <h2 id={id} className="text-h3">
                        {institution}
                      </h2>
                      <p className="mt-1 text-subtext1">{programme}</p>
                    </div>
                  </div>

                  {results && (
                    <div className="mt-5">
                      <h3 className={label}>Results</h3>
                      <p className="mt-1.5">
                        <Badge variant="solid">{results}</Badge>
                      </p>
                    </div>
                  )}

                  {courses?.length > 0 && (
                    <div className="mt-5">
                      <h3 className={label}>Key courses</h3>
                      <ul className="mt-2 flex flex-wrap gap-2">
                        {courses.map((course) => (
                          <li key={course}>
                            <Badge>{course}</Badge>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {achievements?.length > 0 && (
                    <div className="mt-5">
                      <h3 className={label}>Achievements</h3>
                      <ul className="mt-2 list-disc space-y-1 pl-5 marker:text-primary">
                        {achievements.map((achievement) => (
                          <li key={achievement}>{achievement}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </Card>
              </li>
            );
          })}
        </ol>
      </Section>

      {certificateItems.length > 0 && (
        <Section ruled aria-labelledby="certificates-title">
          <SectionHeading
            id="certificates-title"
            eyebrow="Certificates"
            title={
              <>
                Proof of <em>learning.</em>
              </>
            }
            lead="Select a certificate to see it larger. Use the arrow keys to move between them, and Esc to close."
          />
          <Gallery items={certificateItems} label="Certificates" />
        </Section>
      )}
    </>
  );
}
