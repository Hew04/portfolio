import clsx from "clsx";
import Badge from "@/components/ui/Badge";
import Disclosure from "@/components/ui/Disclosure";
import { semesterCredits } from "@/lib/education";

const label = "font-mono text-label font-bold text-subtext1 uppercase";
const code = "font-mono text-[0.85rem] text-subtext1 sm:w-24 sm:shrink-0";

/**
 * The full course list: one disclosure per semester, all closed at first, between
 * dotted rules. Each summary row shows the semester, its credits, the GPA and a
 * Dean's List badge (primary), or an In progress badge for the current semester.
 * Inside, a ledger: the course code in mono, the name, and the credits on the right.
 * On sm+ the summary rows and the codes line up in columns.
 *
 * @param {{ semesters: { name: string, gpa?: string, deansList?: boolean, inProgress?: boolean,
 *   courses: { code: string | null, name: string, credits: number }[] }[] }} props
 */
export default function SemesterList({ semesters, className }) {
  return (
    <div className={clsx("divide-y divide-dotted divide-surface1 border-y border-dotted border-surface1", className)}>
      {semesters.map((semester) => {
        const { name, gpa, deansList, inProgress, courses } = semester;
        return (
          <Disclosure
            key={name}
            summary={
              <span className="flex flex-wrap items-center gap-x-4 gap-y-1">
                <span className="w-full font-display text-[1.05rem] sm:w-44">{name}</span>
                {/* Each part stays on one line, so a narrow row breaks between them, never inside "GPA 4.00" */}
                <span className="font-mono text-label tracking-[0.14em] text-subtext1 uppercase sm:w-48">
                  <span className="whitespace-nowrap">{semesterCredits(semester)} credits</span>
                  {gpa && (
                    <>
                      {" "}
                      <span className="whitespace-nowrap">
                        <span aria-hidden="true">·</span> GPA {gpa}
                      </span>
                    </>
                  )}
                </span>
                {deansList && <Badge variant="primary">Dean’s List</Badge>}
                {inProgress && <Badge>In progress</Badge>}
              </span>
            }
          >
            <table className="w-full">
              <caption className="sr-only">Courses in {name}</caption>
              <thead>
                <tr>
                  <th scope="col" className={`pb-1.5 text-left ${label}`}>
                    Course
                  </th>
                  <th scope="col" className={`pb-1.5 text-right ${label}`}>
                    Credits
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-dotted divide-surface1 border-t border-dotted border-surface1">
                {courses.map((course) => (
                  <tr key={course.code ?? course.name}>
                    <td className="py-2 pr-4 align-top">
                      {/* Phones: the code above the name; sm+: the codes form a column */}
                      <div className="sm:flex sm:items-baseline sm:gap-3">
                        {course.code ? (
                          <span className={clsx("block", code)}>{course.code}</span>
                        ) : (
                          <span aria-hidden="true" className={clsx("hidden sm:block", code)}>
                            —
                          </span>
                        )}
                        <span>{course.name}</span>
                      </div>
                    </td>
                    <td className="py-2 text-right align-top font-mono tabular-nums">{course.credits}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Disclosure>
        );
      })}
    </div>
  );
}
