"use client";

import type { ReactNode } from "react";
import { ThemeProvider, type ThemeTokens } from "yahha-ui";

// CSS variables keep the page and portaled dialogs in sync before hydration.
const tokens: ThemeTokens = {
  ink: "var(--ink)",
  muted: "var(--muted)",
  accent: "var(--accent)",
  accentHover: "var(--accent-hover)",
  accentSoft: "var(--wash)",
  line: "var(--line)",
  surface: "var(--surface)",
  fieldBackground: "var(--surface)",
  focus: "var(--focus)",
};

export function YahhaTheme({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider theme="blue" tokens={tokens}>
      {children}
    </ThemeProvider>
  );
}
