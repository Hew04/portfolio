import { ArrowRight, Download, Mail } from "lucide-react";
import Breadcrumb from "@/components/layout/Breadcrumb";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Disclosure from "@/components/ui/Disclosure";
import LevelMeter from "@/components/ui/LevelMeter";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";

// TEMPORARY: a living reference for the theme and UI primitives.
// Delete this route before the final submission.

export const metadata = {
  title: "Style guide",
  robots: { index: false },
};

const swatches = [
  { name: "base", className: "bg-base" },
  { name: "mantle", className: "bg-mantle" },
  { name: "crust", className: "bg-crust" },
  { name: "surface0", className: "bg-surface0" },
  { name: "subtext1", className: "bg-subtext1" },
  { name: "text", className: "bg-text" },
  { name: "ink", className: "bg-ink" },
  { name: "primary", className: "bg-primary" },
  { name: "link", className: "bg-link" },
  { name: "primary-soft", className: "bg-primary-soft" },
  { name: "accent", className: "bg-accent" },
  { name: "green", className: "bg-green" },
  { name: "yellow", className: "bg-yellow" },
  { name: "peach", className: "bg-peach" },
  { name: "red", className: "bg-red" },
  { name: "mauve", className: "bg-mauve" },
];

function Specimen({ theme, label }) {
  return (
    <div className={`${theme} rounded-xs border border-ink bg-base p-5 text-text sm:p-8`}>
      <p className="mb-6 font-mono text-label font-bold text-subtext1 uppercase">{label}</p>

      {/* Colour tokens */}
      <ul className="grid grid-cols-4 gap-3 sm:grid-cols-8">
        {swatches.map((s) => (
          <li key={s.name} className="text-center">
            <span className={`block aspect-square rounded-xs border border-ink ${s.className}`} />
            <span className="mt-1 block font-mono text-[0.6rem] break-words text-subtext1">{s.name}</span>
          </li>
        ))}
      </ul>

      {/* Typography */}
      <div className="mt-10 space-y-4">
        <p className="text-hero font-display motion-safe:animate-rise">
          Hello, <em className="text-primary italic [font-variation-settings:'SOFT'_100]">there.</em>
        </p>
        <h2 className="text-h1">
          Heading one, <em>accented.</em>
        </h2>
        <h2 className="text-h2">
          Heading two, <em>accented.</em>
        </h2>
        <h3 className="text-h3">Heading three for card titles</h3>
        <p className="max-w-measure text-lead text-subtext1">
          Lead paragraph in Source Serif: a short introduction that sits under a heading.
        </p>
        <p className="max-w-measure">
          Body text is set at 18px with a 1.62 line height and a 64-character measure. Inline links
          use the <a href="#top" className="text-link underline">link colour</a>, which passes AA
          contrast in both themes.
        </p>
        <p className="font-mono text-label font-bold text-subtext1 uppercase">Mono label · 2025 · Melaka</p>
      </div>

      {/* Buttons */}
      <div className="mt-10 flex flex-wrap items-center gap-4">
        <Button>
          Primary <ArrowRight aria-hidden="true" size={16} />
        </Button>
        <Button variant="outline">
          <Download aria-hidden="true" size={16} /> Outline
        </Button>
        <Button variant="ghost">Ghost</Button>
        <Button disabled>Disabled</Button>
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-4">
        <Button size="sm">Small</Button>
        <Button size="sm" variant="outline">
          <Mail aria-hidden="true" size={14} /> Small outline
        </Button>
        <Button size="sm" variant="ghost">
          Small ghost
        </Button>
      </div>

      {/* Badges */}
      <div className="mt-8 flex flex-wrap gap-2">
        <Badge>Outline</Badge>
        <Badge variant="solid">Solid</Badge>
        <Badge variant="primary">Primary</Badge>
      </div>

      {/* Level meters: 1, 2 and 3 of 3 segments */}
      <dl className="mt-10 grid max-w-sm gap-4">
        {[
          ["Understand", 1],
          ["Conversational", 2],
          ["Fluent", 3],
        ].map(([word, value]) => (
          <div key={word}>
            <dt className="font-mono text-label font-bold text-link uppercase">{word}</dt>
            <dd className="mt-1.5">
              <LevelMeter value={value} label={`Example level: ${word}`} valueText={word} />
            </dd>
          </div>
        ))}
      </dl>

      {/* Disclosures: closed, and open (a stack shares the dotted rules) */}
      <div className="mt-10 max-w-md divide-y divide-dotted divide-surface1 border-y border-dotted border-surface1">
        <Disclosure summary={<span className="font-mono text-label font-bold uppercase">Closed disclosure</span>}>
          <p>Hidden until the row is opened.</p>
        </Disclosure>
        <Disclosure open summary={<span className="font-mono text-label font-bold uppercase">Open disclosure</span>}>
          <p className="text-subtext1">Enter or Space opens and closes it.</p>
        </Disclosure>
      </div>

      {/* Cards */}
      <div className="mt-10 grid gap-6 sm:grid-cols-2">
        <Card>
          <h3 className="text-h3">Static card</h3>
          <p className="mt-2 text-subtext1">Ink border, 2px corners and a 4px hard shadow.</p>
        </Card>
        <Card as="article" interactive>
          <h3 className="text-h3">
            <a href="#top" className="after:absolute after:inset-0">
              Interactive card
            </a>
          </h3>
          <p className="mt-2 text-subtext1">The whole card is one link and sinks when you hover it.</p>
          <div className="mt-4 flex gap-2">
            <Badge>React</Badge>
            <Badge>2025</Badge>
          </div>
        </Card>
      </div>

      {/* Section heading */}
      <div className="mt-12">
        <SectionHeading
          eyebrow="Section heading"
          title={
            <>
              Featured <em>projects.</em>
            </>
          }
          lead="Eyebrow label with an accent rule, display heading, and an optional lead."
        />
      </div>
    </div>
  );
}

export default function StyleguidePage() {
  return (
    <>
      <Breadcrumb items={[{ label: "Style guide" }]} />
      <Section>
        <SectionHeading
          as="h1"
          eyebrow="Temporary · Phase 4"
          title={
            <>
              Style <em>guide.</em>
            </>
          }
          lead="Catppuccin Latte and Mocha tokens with the letterpress design language, shown side by side whatever your system theme is."
        />
      </Section>
      <Section ruled className="grid gap-8 xl:grid-cols-2">
        <Specimen theme="light" label="Light · Catppuccin Latte" />
        <Specimen theme="dark" label="Dark · Catppuccin Mocha" />
      </Section>
    </>
  );
}
