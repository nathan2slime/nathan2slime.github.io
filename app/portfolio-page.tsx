"use client";

import { CertificateIcon } from "@phosphor-icons/react/dist/ssr/Certificate";
import { GithubLogoIcon } from "@phosphor-icons/react/dist/ssr/GithubLogo";
import { GraduationCapIcon } from "@phosphor-icons/react/dist/ssr/GraduationCap";
import { HandWavingIcon } from "@phosphor-icons/react/dist/ssr/HandWaving";
import { LinkedinLogoIcon } from "@phosphor-icons/react/dist/ssr/LinkedinLogo";
import { PaperPlaneTiltIcon } from "@phosphor-icons/react/dist/ssr/PaperPlaneTilt";
import { UserCircleIcon } from "@phosphor-icons/react/dist/ssr/UserCircle";
import { ArrowDownIcon } from "@solar-icons/react/linear/arrow-down";
import { ArrowUpIcon } from "@solar-icons/react/linear/arrow-up";
import { GlobeIcon } from "@solar-icons/react/linear/globe";
import { LetterIcon } from "@solar-icons/react/linear/letter";
import { MapPointIcon } from "@solar-icons/react/linear/map-point";
import { Accordion, Divider, Heading, Link, Text } from "yahha-ui";
import { Button } from "~/components/yan/button";
import { CopyEmail } from "./copy-email";
import { Experience } from "./experience";
import { Header } from "./header";
import { education, email, github, linkedin } from "./portfolio";
import { Projects } from "./projects";
import { RetroComputer } from "./retro-computer";
import { Marker, Rays, Underline } from "./sketches";
import { type LocaleProps, strings } from "./strings";

function SocialLinks({ labels = false }: { labels?: boolean }) {
  return (
    <div className="socials">
      <Link href={github} external aria-label="GitHub">
        <GithubLogoIcon size={28} weight="fill" aria-hidden="true" />
        {labels && "GitHub"}
      </Link>
      <Link href={linkedin} external aria-label="LinkedIn">
        <LinkedinLogoIcon size={28} weight="fill" aria-hidden="true" />
        {labels && "LinkedIn"}
      </Link>
    </div>
  );
}

function Intro({ locale }: LocaleProps) {
  const t = strings[locale];
  return (
    <section id={t.ids.home} aria-labelledby="name" className="intro">
      <div className="intro-copy">
        <Text className="greeting">
          {t.greeting}
          <HandWavingIcon
            className="doodle wave"
            weight="duotone"
            size={32}
            aria-hidden="true"
          />
        </Text>
        <Heading level={1} id="name">
          Jhonathan{" "}
          <span className="last-name">
            Moura
            <Marker />
            <Rays />
          </span>
        </Heading>
        <Text className="role">{t.role}</Text>
        <nav className="actions" aria-label={t.shortcuts}>
          <Button asChild size="lg" sfx={false}>
            <Link href={`#${t.ids.projects}`}>
              {t.viewProjects}
              <ArrowDownIcon size={21} aria-hidden="true" />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline" intensity="subtle">
            <Link href={`#${t.ids.contact}`}>
              {t.getInTouch}
              <LetterIcon size={21} aria-hidden="true" />
            </Link>
          </Button>
        </nav>
        <div className="meta">
          <SocialLinks />
          <Divider orientation="vertical" decorative />
          <span className="location">
            <MapPointIcon size={20} aria-hidden="true" />
            {t.location}
          </span>
        </div>
      </div>
      <RetroComputer />
    </section>
  );
}

function About({ locale }: LocaleProps) {
  const t = strings[locale];
  return (
    <section
      className="page-section about"
      aria-labelledby="about-heading"
      id={t.ids.about}
    >
      <div>
        <Heading level={2} id="about-heading">
          <UserCircleIcon
            className="doodle"
            weight="duotone"
            aria-hidden="true"
          />
          {t.nav.about}
        </Heading>
        <Text>{t.summary}</Text>
        <Text size="sm" className="languages">
          <GlobeIcon size={21} aria-hidden="true" /> {t.languages}
        </Text>
      </div>
      <Accordion
        appearance="soft"
        classNames={{ trigger: "accordion-trigger" }}
        multiple
        items={[
          {
            value: "education",
            title: (
              <span className="qualification">
                <GraduationCapIcon size={24} aria-hidden="true" />
                {t.education}
              </span>
            ),
            content: (
              <div className="degrees">
                {education.map(({ school, course, period }) => (
                  <div key={school}>
                    <strong>{course[locale]}</strong>
                    <Text size="sm" tone="muted">
                      {school} · {period}
                    </Text>
                  </div>
                ))}
              </div>
            ),
          },
          {
            value: "certifications",
            title: (
              <span className="qualification">
                <CertificateIcon size={24} aria-hidden="true" />
                {t.certifications}
              </span>
            ),
            content: (
              <ul className="certificates">
                {t.certificates.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            ),
          },
        ]}
      />
    </section>
  );
}

function Contact({ locale }: LocaleProps) {
  const t = strings[locale];
  return (
    <section
      className="page-section contact"
      id={t.ids.contact}
      aria-labelledby="contact-heading"
    >
      <Heading level={2} id="contact-heading">
        <PaperPlaneTiltIcon
          className="doodle"
          weight="duotone"
          aria-hidden="true"
        />
        {t.nav.contact}
      </Heading>
      <div className="email">
        <Link href={`mailto:${email}`}>
          {email}
          <Underline />
        </Link>
        <CopyEmail locale={locale} />
      </div>
      <SocialLinks labels />
    </section>
  );
}

export function Portfolio({ locale }: LocaleProps) {
  const t = strings[locale];
  return (
    <>
      <Link className="skip-link" href="#main">
        {t.skip}
      </Link>
      <Header locale={locale} />
      <div className="container">
        <main id="main">
          <Intro locale={locale} />
          <Divider decorative className="rule" />
          <About locale={locale} />
          <Divider decorative className="rule" />
          <Projects locale={locale} />
          <Divider decorative className="rule" />
          <Experience locale={locale} />
          <Divider decorative className="rule" />
          <Contact locale={locale} />
        </main>
        <Divider decorative className="rule" />
        <footer>
          <Text size="sm">© {new Date().getFullYear()} Jhonathan Moura</Text>
          <small className="icon-credits">
            <Link href="https://www.figma.com/community/file/1166831539721848736">
              {t.credits}
            </Link>
            {" · "}
            <Link
              rel="license"
              href="https://creativecommons.org/licenses/by/4.0/"
            >
              CC BY 4.0
            </Link>
          </small>
          <Link href={`#${t.ids.home}`} className="top-link">
            {t.backToTop}
            <ArrowUpIcon size={20} aria-hidden="true" />
          </Link>
        </footer>
      </div>
    </>
  );
}
