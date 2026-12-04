"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";
import ThemeToggle from "@/components/layout/ThemeToggle";
import Logo from "@/components/Logo";
import { navigation } from "@/data/navigation";
import { profile } from "@/data/profile";

const normalise = (path) => (path.length > 1 ? path.replace(/\/+$/, "") : path);

// "page" for the current page; "true" for its section (Projects while on a project).
function currentState(pathname, href) {
  if (pathname === href) return "page";
  if (href !== "/" && pathname.startsWith(`${href}/`)) return "true";
  return undefined;
}

export default function Navbar() {
  const pathname = normalise(usePathname());
  // The menu is open only on the page where it was opened, so navigating closes it.
  const [openOn, setOpenOn] = useState(null);
  const open = openOn === pathname;
  const menuButton = useRef(null);

  // Esc closes the menu and returns focus to the button
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setOpenOn(null);
        menuButton.current?.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header className="sticky top-0 z-20 border-b border-ink bg-base/85 backdrop-blur-md backdrop-saturate-150">
      <div className="mx-auto flex max-w-page items-center justify-between gap-4 px-4 py-2.5 sm:px-7">
        {/* Home link: logo + Japanese nickname. 24px counts as large text, so
            primary blue passes AA here (4.34:1 against the 3:1 large-text minimum). */}
        <Link href="/" className="group flex items-center gap-3 no-underline">
          <Logo size={36} />
          <span
            lang="ja"
            className="font-display text-2xl font-medium text-primary decoration-1 underline-offset-4 [font-feature-settings:'palt'] group-hover:underline"
          >
            {profile.nickname}
          </span>
          <span className="sr-only">, home</span>
        </Link>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-5">
            {navigation.map(({ href, label }) => {
              const current = currentState(pathname, href);
              return (
                <li key={href}>
                  <Link
                    href={href}
                    aria-current={current}
                    className={clsx(
                      "block border-b py-1.5 font-mono text-label font-bold tracking-widest uppercase no-underline transition-colors hover:border-link hover:text-link",
                      current ? "border-ink text-text" : "border-transparent text-subtext1",
                    )}
                  >
                    {label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <button
            ref={menuButton}
            type="button"
            onClick={() => setOpenOn(open ? null : pathname)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="inline-flex size-11 cursor-pointer items-center justify-center rounded-xs lg:hidden"
          >
            {/* Two lines that rotate into an X */}
            <span aria-hidden="true" className="relative block h-2.5 w-5.5">
              <span
                className={clsx(
                  "absolute top-0 left-0 h-0.5 w-full bg-text transition-transform duration-200",
                  open && "translate-y-1 rotate-45",
                )}
              />
              <span
                className={clsx(
                  "absolute bottom-0 left-0 h-0.5 w-full bg-text transition-transform duration-200",
                  open && "-translate-y-1 -rotate-45",
                )}
              />
            </span>
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-menu" aria-label="Primary" className="border-t border-ink lg:hidden">
          <ul className="mx-auto max-w-page px-4 pb-2 sm:px-7">
            {navigation.map(({ href, label }) => {
              const current = currentState(pathname, href);
              return (
                <li key={href} className="border-b border-surface1 last:border-b-0">
                  <Link
                    href={href}
                    aria-current={current}
                    onClick={() => setOpenOn(null)}
                    className={clsx(
                      "flex min-h-12 items-center border-l-2 pl-3 font-mono text-button font-bold uppercase no-underline",
                      current ? "border-primary text-link" : "border-transparent text-text hover:text-link",
                    )}
                  >
                    {label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}
