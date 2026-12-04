"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";

// Adds `light` or `dark` to <html>; the colour tokens in globals.css follow it.
export default function ThemeProvider({ children }) {
  return (
    <NextThemesProvider attribute="class" defaultTheme="system" enableSystem>
      {children}
    </NextThemesProvider>
  );
}
