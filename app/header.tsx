"use client";

import { BriefcaseIcon } from "@phosphor-icons/react/dist/ssr/Briefcase";
import { FolderOpenIcon } from "@phosphor-icons/react/dist/ssr/FolderOpen";
import { GlobeIcon } from "@phosphor-icons/react/dist/ssr/Globe";
import { HouseIcon } from "@phosphor-icons/react/dist/ssr/House";
import { PaperPlaneTiltIcon } from "@phosphor-icons/react/dist/ssr/PaperPlaneTilt";
import { UserCircleIcon } from "@phosphor-icons/react/dist/ssr/UserCircle";
import { HamburgerMenuIcon } from "@solar-icons/react/linear/hamburger-menu";
import { MoonIcon } from "@solar-icons/react/linear/moon";
import { SunIcon } from "@solar-icons/react/linear/sun";
import { useEffect, useState } from "react";
import { IconButton, Link, Popover } from "yahha-ui";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "~/components/yan/select";
import { Marker, Underline } from "./sketches";
import {
  type Locale,
  type LocaleProps,
  type Section,
  strings,
} from "./strings";

const sections = [
  { key: "home", Icon: HouseIcon },
  { key: "about", Icon: UserCircleIcon },
  { key: "projects", Icon: FolderOpenIcon },
  { key: "experience", Icon: BriefcaseIcon },
  { key: "contact", Icon: PaperPlaneTiltIcon },
] as const;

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
  const [active, setActive] = useState<Section>("home");
  const [menu, setMenu] = useState<"open" | "closed" | "navigating">("closed");

  function changeLanguage(next: Locale) {
    if (next === locale) return;
    const { path, ids } = strings[next];
    window.location.assign(active === "home" ? path : `${path}#${ids[active]}`);
  }

  useEffect(() => {
    const elements = sections.map(({ key }) => ({
      key,
      element: document.getElementById(t.ids[key]),
    }));
    const header = document.querySelector("header");
    function updateSection() {
      const headerHeight = header?.offsetHeight ?? 0;
      const atEnd =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 2;
      // Em telas altas, a seção seguinte já pode aparecer abaixo de "Sobre mim".
      const threshold = headerHeight + Math.min(160, window.innerHeight * 0.2);
      const current = elements.findLast(
        ({ element }) =>
          element && element.getBoundingClientRect().top <= threshold,
      );
      // Em telas altas, duas âncoras podem levar ao mesmo fim da página.
      if (atEnd) {
        const target = elements.find(
          ({ element }) => element?.id === window.location.hash.slice(1),
        );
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

  const links = sections.map(({ key, Icon }) => (
    <Link
      key={key}
      href={`#${t.ids[key]}`}
      className="section-link"
      aria-current={active === key ? "location" : undefined}
      onClick={() => setMenu("navigating")}
    >
      <Icon weight="duotone" size={23} aria-hidden="true" />
      <span>
        {t.nav[key]}
        <Underline />
      </span>
    </Link>
  ));

  return (
    <header className="site-header">
      <div className="container header-row">
        <Link
          href={`#${t.ids.home}`}
          className="wordmark"
          aria-label={`JM, Jhonathan Moura, ${t.nav.home}`}
        >
          {"<JM />"}
          <Marker />
        </Link>
        <div className="header-actions">
          <Select value={locale} onValueChange={changeLanguage}>
            <SelectTrigger
              className="language-select"
              aria-label={`${t.siteLanguage} — ${t.languageName}`}
              title={t.siteLanguage}
            >
              <GlobeIcon size={19} aria-hidden="true" />
              <SelectValue>{locale.toUpperCase()}</SelectValue>
            </SelectTrigger>
            <SelectContent align="end" aria-label={t.siteLanguage}>
              {Object.entries(strings).map(([code, language]) => (
                <SelectItem key={code} value={code} lang={language.lang}>
                  {language.languageName}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <IconButton
            className="theme-button"
            variant="ghost"
            onClick={toggleTheme}
            aria-label={t.toggleTheme}
            title={t.toggleTheme}
          >
            <MoonIcon className="moon-icon" />
            <SunIcon className="sun-icon" />
          </IconButton>
          <Popover
            className="navigation-menu"
            align="end"
            sideOffset={12}
            open={menu === "open"}
            onOpenChange={(open) => setMenu(open ? "open" : "closed")}
            finalFocus={menu !== "navigating"}
            title="Menu"
            closeLabel={t.closeMenu}
            trigger={
              <IconButton
                className="menu-button"
                variant="ghost"
                aria-label={t.openMenu}
              >
                <HamburgerMenuIcon aria-hidden="true" />
              </IconButton>
            }
          >
            <nav aria-label={t.mainNav}>{links}</nav>
          </Popover>
        </div>
      </div>
    </header>
  );
}
