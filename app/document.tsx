import type { Metadata } from "next";
import type { ReactNode } from "react";
import { type Locale, type LocaleProps, strings } from "./strings";
import { YahhaTheme } from "./yahha-theme";
import "yahha-ui/style.css";
import "@fontsource-variable/dm-sans";
import "@fontsource-variable/caveat";
import "./yan.css";
import "./globals.css";

export function portfolioMetadata(locale: Locale): Metadata {
  const t = strings[locale];
  return {
    title: `Jhonathan Moura | ${t.role}`,
    description: t.meta,
    authors: [{ name: "Francisco Cajlon Jhonathan Moura Batista" }],
  };
}

export function PortfolioDocument({
  children,
  locale,
}: LocaleProps & { children: ReactNode }) {
  return (
    <html lang={strings[locale].lang} suppressHydrationWarning>
      <head>
        <link rel="alternate" hrefLang="pt-BR" href={strings.pt.path} />
        <link rel="alternate" hrefLang="en" href={strings.en.path} />
        <script>
          {`try { if (localStorage.getItem('sketch-theme') === 'dark') document.documentElement.dataset.theme = 'dark' } catch {}`}
        </script>
      </head>
      <body>
        <YahhaTheme>{children}</YahhaTheme>
      </body>
    </html>
  );
}
