import { Download, ExternalLink } from "lucide-react";
import ContactDetails from "@/components/contact/ContactDetails";
import ContactForm from "@/components/contact/ContactForm";
import Breadcrumb from "@/components/layout/Breadcrumb";
import SocialIcon from "@/components/layout/SocialIcon";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import { profile } from "@/data/profile";
import { publicFileExists } from "@/lib/public-file";

export const metadata = {
  title: "Contact",
  description: `Get in touch with ${profile.name}: email, phone, social links, CV download and a contact form.`,
};

const caption = "font-mono text-label font-bold text-subtext1 uppercase";

// OpenStreetMap embed (no API key, no cookies), centred on profile.map
function mapUrls({ lat, lon }) {
  const box = [lon - 0.07, lat - 0.04, lon + 0.07, lat + 0.04].map((n) => n.toFixed(4)).join(",");
  return {
    embed: `https://www.openstreetmap.org/export/embed.html?bbox=${box}&layer=mapnik&marker=${lat},${lon}`,
    page: `https://www.openstreetmap.org/?mlat=${lat}&mlon=${lon}#map=13/${lat}/${lon}`,
  };
}

export default function ContactPage() {
  const hasCv = publicFileExists(profile.cv); // the CV button appears once public/cv.pdf exists
  const map = profile.map && mapUrls(profile.map);

  const details = [
    { kind: "email", label: "Email", value: profile.email, href: `mailto:${profile.email}`, copy: true },
    profile.phone && {
      kind: "phone",
      label: "Phone",
      value: profile.phone,
      href: `tel:${profile.phone.replace(/[^\d+]/g, "")}`,
      copy: true,
    },
    { kind: "location", label: "Based in", value: profile.location },
  ].filter(Boolean);

  return (
    <>
      <Breadcrumb items={[{ label: "Contact" }]} />

      <Section aria-labelledby="contact-title">
        <SectionHeading
          as="h1"
          id="contact-title"
          eyebrow="Contact"
          title={
            <>
              Let’s <em>talk.</em>
            </>
          }
          lead="A question, an opportunity or a project in mind? Send me a message, or reach me directly using whichever of these suits you."
        />

        {/* Details first: on phones they come before the form, for people who just want the email */}
        <div className="grid items-start gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
          <Card as="aside" aria-labelledby="details-title">
            <h2 id="details-title" className="text-h3">
              Contact details
            </h2>
            <div className="mt-5">
              <ContactDetails items={details} />
            </div>

            {profile.socials?.length > 0 && (
              <div className="mt-8">
                <h3 className={caption}>Elsewhere</h3>
                <ul className="mt-3 flex flex-wrap gap-3">
                  {profile.socials.map(({ platform, label, href }) => (
                    <li key={href}>
                      <Button href={href} variant="outline" size="sm">
                        <SocialIcon platform={platform} size={14} /> {label}
                      </Button>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {hasCv && (
              <Button href={profile.cv} download={profile.cvFileName} className="mt-8 w-full">
                <Download aria-hidden="true" size={16} /> Download CV
              </Button>
            )}
          </Card>

          <Card aria-labelledby="form-title">
            <h2 id="form-title" className="text-h3">
              Send a message
            </h2>
            <ContactForm email={profile.email} formspreeId={profile.formspreeId} />
          </Card>
        </div>
      </Section>

      {map && (
        <Section ruled aria-labelledby="map-title">
          <SectionHeading
            id="map-title"
            eyebrow="Location"
            title={
              <>
                Where I’m <em>based.</em>
              </>
            }
            lead={`${profile.location}. The map shows the town, not an exact address.`}
          />
          <div className="relative aspect-[4/3] overflow-hidden rounded-xs border border-ink bg-mantle shadow-press sm:aspect-[16/7]">
            <iframe
              src={map.embed}
              title={`Map of ${profile.location}`}
              loading="lazy"
              className="absolute inset-0 size-full"
            />
          </div>
          <p className="mt-4">
            <a href={map.page} className="inline-flex items-center gap-1.5 text-link underline decoration-1 hover:decoration-2">
              Open the full map on OpenStreetMap <ExternalLink aria-hidden="true" size={16} />
            </a>
          </p>
        </Section>
      )}
    </>
  );
}
