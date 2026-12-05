import { Fraunces, Noto_Sans_JP, Noto_Sans_SC, Noto_Serif_JP, Source_Serif_4, Space_Mono } from "next/font/google";
import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import ThemeProvider from "@/components/ThemeProvider";
import { profile } from "@/data/profile";
import "./globals.css";

// Display serif for headings; SOFT and opsz axes give the soft italic accent.
const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["SOFT", "opsz"],
});

// Body serif
const sourceSerif = Source_Serif_4({
  variable: "--font-source-serif",
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
});

// Labels, navigation, buttons, metadata
const spaceMono = Space_Mono({
  variable: "--font-space-mono",
  subsets: ["latin"],
  weight: ["400", "700"],
});

// Japanese fallback after each main font (see the font stacks in globals.css).
// Not preloaded: Google splits it into small unicode-range files, and browsers
// fetch only the ones for characters actually on the page.
const notoSansJP = Noto_Sans_JP({
  variable: "--font-noto-sans-jp",
  preload: false,
});

// Simplified Chinese fallback after Noto Sans JP, for characters Japanese fonts
// don't have (华, 话, 广 … in the languages section). Not preloaded, for the same reason.
const notoSansSC = Noto_Sans_SC({
  variable: "--font-noto-sans-sc",
  preload: false,
});

// Brand: the navbar nickname ヒュー (`font-brand`), in Black, chosen on the
// font-test page. The favicon uses the same font, outlined into vector shapes.
const notoSerifJP = Noto_Serif_JP({
  variable: "--font-noto-serif-jp",
  weight: "900",
  preload: false,
});

// The deploy workflow sets SITE_URL (e.g. https://<user>.github.io/portfolio), so
// Open Graph and canonical links are absolute on the live site.
const siteUrl = process.env.SITE_URL || "http://localhost:3000";

// Pages add their own `export const metadata = { title: "About", description: "…" }`.
export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${profile.name} · ${profile.title}`,
    template: `%s · ${profile.name}`,
  },
  description: profile.tagline,
  authors: [{ name: profile.name }],
  openGraph: {
    type: "website",
    url: "/",
    siteName: profile.name,
    title: profile.name,
    description: profile.tagline,
  },
  twitter: { card: "summary" },
};

// Colours the mobile browser bar; meta tags can't read CSS variables, so these
// repeat Catppuccin `base` for Latte and Mocha.
export const viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#eff1f5" },
    { media: "(prefers-color-scheme: dark)", color: "#1e1e2e" },
  ],
};

export default function RootLayout({ children }) {
  return (
    // suppressHydrationWarning: next-themes sets the theme class before React loads.
    // data-scroll-behavior: smooth-scroll in-page jumps, but not page navigations.
    <html
      lang="en"
      suppressHydrationWarning
      data-scroll-behavior="smooth"
      className={`${fraunces.variable} ${sourceSerif.variable} ${spaceMono.variable} ${notoSansJP.variable} ${notoSansSC.variable} ${notoSerifJP.variable} h-full antialiased`}
    >
      <body id="top" className="flex min-h-full flex-col font-body">
        <ThemeProvider>
          <a
            href="#main-content"
            className="sr-only bg-text px-3.5 py-2 font-mono text-label font-bold text-base uppercase no-underline focus:not-sr-only focus:fixed focus:top-3 focus:left-4 focus:z-50"
          >
            Skip to content
          </a>
          <Navbar />
          <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
            {children}
          </main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
