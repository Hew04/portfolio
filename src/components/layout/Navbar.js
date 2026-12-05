"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";
import ThemeToggle from "@/components/layout/ThemeToggle";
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
  const menu = useRef(null);

  // While the menu is open, it closes when:
  // - Esc is pressed (focus goes back to the button);
  // - the visitor clicks or taps anywhere outside the card and the button;
  // - focus moves outside them, e.g. tabbing past the last link (focus carries on to the page);
  // - the window gets wide enough (lg) for the full nav.
  // (The button toggles it, and choosing a link closes it: see onClick below.)
  useEffect(() => {
    if (!open) return;
    const close = () => setOpenOn(null);
    const inside = (target) => menu.current?.contains(target) || menuButton.current?.contains(target);

    const onKeyDown = (event) => {
      if (event.key !== "Escape") return;
      close();
      menuButton.current?.focus();
    };
    const onOutside = (event) => {
      if (!inside(event.target)) close();
    };
    const wide = window.matchMedia("(width >= 64rem)"); // Tailwind's lg
    const onResize = (event) => {
      if (event.matches) close();
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onOutside);
    document.addEventListener("focusin", onOutside);
    wide.addEventListener("change", onResize);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onOutside);
      document.removeEventListener("focusin", onOutside);
      wide.removeEventListener("change", onResize);
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-20 border-b border-ink bg-base/85 backdrop-blur-md backdrop-saturate-150">
      <div className="mx-auto flex max-w-page items-center justify-between gap-4 px-4 py-2.5 sm:px-7">
        {/* Home link: just the Japanese nickname in Noto Serif JP Black, no logo or
            box. 24px counts as large text, so primary blue passes AA (4.34:1 ≥ 3:1). */}
        <Link
          href="/"
          className="font-brand text-2xl font-black text-primary no-underline decoration-1 underline-offset-4 [font-feature-settings:'palt'] hover:underline"
        >
          <span lang="ja">{profile.nickname}</span>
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

      {/* The mobile menu: a letterpress card floating just below the header, over the page,
          so opening it never moves the content. The sticky header is its containing block.
          On a short screen it scrolls inside itself: its max height is the viewport minus the
          header (4rem + 1px), the 0.5rem gap above it and 1rem of space below. p-2 leaves
          room for the focus ring, which overflow-y-auto would otherwise clip. */}
      {open && (
        <nav
          ref={menu}
          id="mobile-menu"
          aria-label="Primary"
          className="absolute inset-x-0 top-full z-10 mx-4 mt-2 max-h-[calc(100dvh-5.5rem)] overflow-y-auto overscroll-contain rounded-xs border border-ink bg-mantle p-2 shadow-press motion-safe:animate-drop sm:mx-7 lg:hidden"
        >
          <ul>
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
