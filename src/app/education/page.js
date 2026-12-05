import Link from "next/link";
import clsx from "clsx";
import Breadcrumb from "@/components/layout/Breadcrumb";
import CreditMeter from "@/components/education/CreditMeter";
import GpaMeter from "@/components/education/GpaMeter";
import Badge from "@/components/ui/Badge";
import Card from "@/components/ui/Card";
import Disclosure from "@/components/ui/Disclosure";
import Frame from "@/components/ui/Frame";
import Gallery from "@/components/ui/Gallery";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import { certificates, education } from "@/data/education";
import { profile } from "@/data/profile";
import { asset } from "@/lib/asset";
import { dateTimeAttr, formatMonth } from "@/lib/dates";
import { projectsByCourse } from "@/lib/projects";
import { publicFileExists } from "@/lib/public-file";

export const metadata = {
  title: "Education",
  description: `Academic history of ${profile.name}: programmes, results, credits${
    certificates.length > 0 ? ", achievements and certificates" : " and achievements"
  }.`,
};

const label = "font-mono text-label font-bold text-subtext1 uppercase";
// The summary row of a disclosure inside a card (it turns blue on hover, like its + / −)
// The count in brackets stays on the same line as the word before it (&nbsp;)
const toggle = "font-mono text-label font-bold uppercase";
const rules = "border-y border-dotted border-surface1";
// A disclosure in a card has a dotted rule above and below; two in a row share one rule
const cardDisclosure = `${rules} [details+&]:mt-0 [details+&]:border-t-0`;

function Years({ start, end }) {
  return (
    <>
      <time dateTime={dateTimeAttr(start)}>{start}</time>
      {" – "}
      {end ? <time dateTime={dateTimeAttr(end)}>{end}</time> : "Present"}
    </>
  );
}

/** One fact under the card's heading (results, current semester, expected graduation) */
function Fact({ label: term, children }) {
  return (
    <div>
      <dt className={label}>{term}</dt>
      <dd className="mt-1.5">{children}</dd>
    </div>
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
          lead="My studies so far, with results and achievements."
        />

        {/* Timeline: a 1px ink rail joins the entries; on md+ the years sit in their own column */}
        <ol className="relative space-y-10 before:absolute before:inset-y-0 before:left-1.5 before:w-px before:bg-ink md:before:left-42">
          {education.map((school, i) => {
            const {
              institution,
              logo,
              faculty,
              programme,
              startYear,
              endYear,
              expectedEnd,
              current,
              results,
              resultDetails,
              achievements,
              activities,
              credits,
              projectsFromCourses,
            } = school;
            const id = `school-${i}`;
            const ongoing = !endYear;
            const courseProjects = projectsFromCourses ? projectsByCourse() : [];
            // Plain achievements are bullets; those with semester GPAs are disclosures
            const plainAchievements = (achievements ?? []).filter((item) => typeof item === "string");
            const gpaAchievements = (achievements ?? []).filter((item) => typeof item !== "string");
            const projectCount = courseProjects.reduce((sum, { projects }) => sum + projects.length, 0);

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

                <Card as="article" aria-labelledby={id} className="min-w-0">
                  {/* Phones: the logo above the name, so long names keep the card's full width */}
                  <div className="flex flex-col items-start gap-3 sm:flex-row sm:gap-4">
                    {logo && (
                      <Frame
                        src={logo}
                        alt=""
                        bare
                        compact
                        white
                        fit="contain"
                        ratio="aspect-square"
                        sizes="72px"
                        className="w-16 shrink-0 rounded-xs border border-ink sm:w-18"
                      />
                    )}
                    <div>
                      <h2 id={id} className="text-h3">
                        {institution}
                      </h2>
                      <p className="mt-1">{programme}</p>
                      {faculty && <p className="mt-0.5 text-[0.95rem] text-subtext1">{faculty}</p>}
                    </div>
                  </div>

                  {(results || current || expectedEnd) && (
                    <dl className="mt-5 flex flex-wrap gap-x-10 gap-y-4">
                      {results && (
                        <Fact label="Results">
                          <Badge variant="solid">{results}</Badge>
                        </Fact>
                      )}
                      {current && <Fact label="Currently">{current}</Fact>}
                      {expectedEnd && (
                        <Fact label="Expected graduation">
                          <time dateTime={dateTimeAttr(expectedEnd)}>{expectedEnd}</time>
                        </Fact>
                      )}
                    </dl>
                  )}

                  {resultDetails?.length > 0 && (
                    <Disclosure summary={<span className={toggle}>Subject grades</span>} className={clsx("mt-4", cardDisclosure)}>
                      <dl className="divide-y divide-dotted divide-surface1">
                        {resultDetails.map(({ grade, subjects }) => (
                          <div key={grade} className="grid grid-cols-[3rem_1fr] gap-x-3 py-2">
                            <dt className="font-mono font-bold">{grade}</dt>
                            <dd>{subjects.join(", ")}</dd>
                          </div>
                        ))}
                      </dl>
                    </Disclosure>
                  )}

                  {credits && (
                    <div className="mt-5">
                      <h3 id={`${id}-credits`} className={label}>
                        Credits
                      </h3>
                      <p className="mt-1">
                        {credits.completed} of {credits.total} credits completed
                      </p>
                      <CreditMeter
                        completed={credits.completed}
                        inProgress={credits.inProgress}
                        total={credits.total}
                        labelledBy={`${id}-credits`}
                        className="mt-2.5"
                      />
                    </div>
                  )}

                  {achievements?.length > 0 && (
                    <div className="mt-5">
                      <h3 className={label}>Achievements</h3>
                      {plainAchievements.length > 0 && (
                        <ul className="mt-2 list-disc space-y-1 pl-5 marker:text-primary">
                          {plainAchievements.map((achievement) => (
                            <li key={achievement}>{achievement}</li>
                          ))}
                        </ul>
                      )}
                      {/* Opens to each semester's GPA with a gauge. Phones: semester and GPA on one
                          line, the gauge under them; sm+: semester | gauge | GPA in one row */}
                      {gpaAchievements.map(({ text, semesterGpas }) => (
                        <Disclosure key={text} summary={text} className={clsx("mt-2", cardDisclosure)}>
                          <ul className="divide-y divide-dotted divide-surface1">
                            {semesterGpas.map(({ semester, gpa }) => (
                              <li
                                key={semester}
                                className="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-1.5 py-2.5 sm:grid-cols-[11rem_1fr_auto]"
                              >
                                <span>{semester}</span>
                                <span className="font-mono text-[0.95rem] whitespace-nowrap tabular-nums sm:col-start-3 sm:row-start-1">
                                  <span className="sr-only">: </span>GPA {gpa.toFixed(2)}
                                </span>
                                <GpaMeter gpa={gpa} className="col-span-2 sm:col-span-1 sm:col-start-2 sm:row-start-1" />
                              </li>
                            ))}
                          </ul>
                        </Disclosure>
                      ))}
                    </div>
                  )}

                  {activities?.length > 0 && (
                    <Disclosure
                      summary={<span className={toggle}>Leadership &amp; activities&nbsp;({activities.length})</span>}
                      className={clsx("mt-5", cardDisclosure)}
                    >
                      <ul className="list-disc space-y-1 pl-5 marker:text-primary">
                        {activities.map((activity) => (
                          <li key={activity}>{activity}</li>
                        ))}
                      </ul>
                    </Disclosure>
                  )}

                  {courseProjects.length > 0 && (
                    <Disclosure
                      summary={<span className={toggle}>Projects from my courses&nbsp;({projectCount})</span>}
                      className={clsx("mt-5", cardDisclosure)}
                    >
                      <ul className="divide-y divide-dotted divide-surface1">
                        {courseProjects.map(({ code, name, projects }) => (
                          <li key={code} className="grid gap-x-6 gap-y-0.5 py-2 sm:grid-cols-2 sm:items-baseline">
                            <span className="font-mono text-label tracking-[0.14em] text-subtext1 uppercase">
                              {code} <span aria-hidden="true">·</span> {name}
                            </span>
                            <ul className="flex flex-wrap gap-x-5 gap-y-0.5">
                              {projects.map(({ slug, title }) => (
                                <li key={slug}>
                                  <Link href={`/projects/${slug}`} className="text-link hover:underline">
                                    {title}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </li>
                        ))}
                      </ul>
                    </Disclosure>
                  )}
                </Card>
              </li>
            );
          })}
        </ol>
      </Section>

      {/* Hidden while src/data/education.js lists no certificates */}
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
