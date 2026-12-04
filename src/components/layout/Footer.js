import Link from "next/link";
import { ArrowUp, Mail } from "lucide-react";
import Button from "@/components/ui/Button";
import SocialIcon from "@/components/layout/SocialIcon";
import { navigation } from "@/data/navigation";
import { profile } from "@/data/profile";

// The "colophon": an ink rule, then everything centred and set in mono.
export default function Footer() {
  const year = new Date().getFullYear(); // the year of the last build

  return (
    <footer className="mt-16 border-t border-ink">
      <div className="mx-auto flex max-w-page flex-col items-center gap-6 px-4 py-10 text-center sm:px-7">
        <ul className="flex flex-wrap justify-center gap-3">
          {profile.socials.map(({ platform, label, href }) => (
            <li key={href}>
              <Button href={href} variant="outline" size="icon" aria-label={label} title={label}>
                <SocialIcon platform={platform} />
              </Button>
            </li>
          ))}
          <li>
            <Button href={`mailto:${profile.email}`} variant="outline" size="icon" aria-label="Email" title="Email">
              <Mail aria-hidden="true" size={18} />
            </Button>
          </li>
        </ul>

        <a
          href={`mailto:${profile.email}`}
          className="font-mono text-sm break-all text-link underline decoration-1 hover:decoration-2"
        >
          {profile.email}
        </a>

        <nav aria-label="Footer">
          <ul className="flex flex-wrap justify-center gap-x-6 gap-y-1">
            {navigation.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="inline-block py-1.5 font-mono text-label font-bold tracking-[0.16em] text-subtext1 uppercase no-underline hover:text-link"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2 font-mono text-label tracking-widest text-subtext1 uppercase">
          <p>
            © {year} {profile.name}
          </p>
          <span aria-hidden="true" className="text-overlay0">
            ·
          </span>
          <a href="#top" className="inline-flex items-center gap-1 py-1.5 text-subtext1 no-underline hover:text-link">
            Back to top <ArrowUp aria-hidden="true" size={14} />
          </a>
        </div>
      </div>
    </footer>
  );
}
