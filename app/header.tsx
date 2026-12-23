"use client";

import { CloseIcon } from "@solar-icons/react/linear/close";
import { DownloadMinimalisticIcon } from "@solar-icons/react/linear/download-minimalistic";
import { GlobeIcon } from "@solar-icons/react/linear/globe";
import { HamburgerMenuIcon } from "@solar-icons/react/linear/hamburger-menu";
import { MoonIcon } from "@solar-icons/react/linear/moon";
import { SunIcon } from "@solar-icons/react/linear/sun";
import {
  SketchDivider,
  SketchDrawer,
  SketchDrawerClose,
  SketchDrawerTitle,
  SketchPageContainer,
} from "blackchalk";
import { useEffect, useState } from "react";
import { Action, Underline } from "./sketches";
import { type LocaleProps, type Section, strings } from "./strings";
import { useCvUrl } from "./use-cv-url";

const sections = Object.keys(strings.pt.ids) as Section[];

function toggleTheme() {
  const { dataset } = document.documentElement;
  dataset.theme = dataset.theme === "dark" ? "light" : "dark";
  try {
    localStorage.setItem("sketch-theme", dataset.theme);
  } catch {
    // A troca de tema também funciona quando o navegador bloqueia o armazenamento.
  }
}

export function Header({ locale }: LocaleProps) {
  const t = strings[locale];
  const cvUrl = useCvUrl(locale);
  const otherLocale = locale === "pt" ? "en" : "pt";
  const other = strings[otherLocale];
  const [active, setActive] = useState<Section>("home");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const elements = sections.map((key) => ({
      key,
      element: document.getElementById(t.ids[key]),
    }));
    function updateSection() {
      const atEnd =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 2;
      const current = elements.findLast(
        ({ element }) =>
          element &&
          element.getBoundingClientRect().top <= window.innerHeight * 0.32,
      );
      // Em telas altas, duas âncoras podem levar ao mesmo fim da página.
      if (atEnd) {
        const target = elements.find(
          ({ element }) => element?.id === window.location.hash.slice(1),
        );
        const headerHeight =
          document.querySelector("header")?.offsetHeight ?? 0;
        setActive(
          target?.element &&
            target.element.getBoundingClientRect().top >= headerHeight - 1
            ? target.key
            : "contact",
        );
      } else {
        setActive(current?.key ?? "home");
      }
    }
    updateSection();
    window.addEventListener("scroll", updateSection, { passive: true });
    window.addEventListener("resize", updateSection);
    window.addEventListener("hashchange", updateSection);
    return () => {
      window.removeEventListener("scroll", updateSection);
      window.removeEventListener("resize", updateSection);
      window.removeEventListener("hashchange", updateSection);
    };
  }, [t]);

  const links = sections.map((key) => (
    <Action
      key={key}
      as="a"
      variant="tertiary"
      href={`#${t.ids[key]}`}
      className="section-link"
      style={{ fontWeight: 600 }}
      aria-current={active === key ? "location" : undefined}
      onClick={() => setOpen(false)}
    >
      {t.nav[key]}
      <Underline />
    </Action>
  ));

  return (
    <header className="site-header">
      <SketchPageContainer
        maxWidth={1180}
        padding="0 var(--gutter)"
        style={{ paddingBottom: 0 }}
      >
        <div className="header-row">
          <Action
            as="a"
            href={`#${t.ids.home}`}
            variant="tertiary"
            className="wordmark"
            aria-label={`Jhonathan Moura, ${t.nav.home}`}
          >
            {"<JM />"}
          </Action>
          <nav className="desktop-nav" aria-label={t.mainNav}>
            {links}
          </nav>
          <div className="header-actions">
            <Action
              as="a"
              href={cvUrl}
              aria-description={t.download}
              className="cv-button"
              fill="var(--note)"
              endIcon={
                <DownloadMinimalisticIcon size={19} className="download-icon" />
              }
            >
              CV
            </Action>
            <Action
              as="a"
              variant="tertiary"
              className="language-link"
              lang={other.lang}
              hrefLang={other.lang}
              href={
                active === "home"
                  ? other.path
                  : `${other.path}#${other.ids[active]}`
              }
              aria-label={other.languageName}
              title={other.languageName}
              startIcon={<GlobeIcon size={20} />}
            >
              {otherLocale.toUpperCase()}
            </Action>
            <Action
              className="icon-link theme-button"
              variant="tertiary"
              onClick={toggleTheme}
              aria-label={t.toggleTheme}
            >
              <MoonIcon className="moon-icon" size={24} />
              <SunIcon className="sun-icon" size={25} />
            </Action>
            <div className="mobile-menu">
              <SketchDrawer
                size={300}
                open={open}
                onOpenChange={setOpen}
                trigger={
                  <Action
                    variant="tertiary"
                    className="icon-link"
                    aria-label={t.openMenu}
                  >
                    <HamburgerMenuIcon size={26} />
                  </Action>
                }
              >
                <div className="drawer-heading">
                  <SketchDrawerTitle
                    style={{ fontSize: "var(--sketch-text-xl)" }}
                  >
                    Menu
                  </SketchDrawerTitle>
                  <SketchDrawerClose>
                    <Action
                      variant="tertiary"
                      className="icon-link"
                      aria-label={t.closeMenu}
                    >
                      <CloseIcon size={24} />
                    </Action>
                  </SketchDrawerClose>
                </div>
                <SketchDivider decorative />
                <nav className="mobile-nav" aria-label={t.mainNav}>
                  {links}
                </nav>
              </SketchDrawer>
            </div>
          </div>
        </div>
        <SketchDivider className="rule" decorative />
      </SketchPageContainer>
    </header>
  );
}
