import { GithubLogoIcon } from "@phosphor-icons/react/dist/ssr/GithubLogo";
import { LinkedinLogoIcon } from "@phosphor-icons/react/dist/ssr/LinkedinLogo";
import { ArrowDownIcon } from "@solar-icons/react/linear/arrow-down";
import { ArrowUpIcon } from "@solar-icons/react/linear/arrow-up";
import { GlobeIcon } from "@solar-icons/react/linear/globe";
import { LetterIcon } from "@solar-icons/react/linear/letter";
import { MapPointIcon } from "@solar-icons/react/linear/map-point";
import {
  SketchAccordion,
  SketchButtonGroup,
  SketchDivider,
  SketchPageContainer,
  SketchPaper,
  SketchSection,
  SketchSplitLayout,
  SketchText,
  SketchVerticalDivider,
} from "blackchalk";
import { CopyEmail } from "./copy-email";
import { Experience } from "./experience";
import { Header } from "./header";
import { education, email, github, linkedin } from "./portfolio";
import { Projects } from "./projects";
import { AccordionTitle, Action, Paragraph, Rays, Underline } from "./sketches";
import { type LocaleProps, strings } from "./strings";

function SocialLinks({ labels = false }: { labels?: boolean }) {
  return (
    <>
      <Action
        as="a"
        href={github}
        target="_blank"
        rel="noopener noreferrer"
        variant="tertiary"
        className="icon-link"
        aria-label="GitHub"
      >
        <GithubLogoIcon size={29} weight="fill" aria-hidden="true" />
        {labels && "GitHub"}
      </Action>
      <Action
        as="a"
        href={linkedin}
        target="_blank"
        rel="noopener noreferrer"
        variant="tertiary"
        className="icon-link"
        aria-label="LinkedIn"
      >
        <LinkedinLogoIcon size={29} weight="fill" aria-hidden="true" />
        {labels && "LinkedIn"}
      </Action>
    </>
  );
}

function Intro({ locale }: LocaleProps) {
  const t = strings[locale];
  return (
    <SketchSection
      style={{ marginBottom: 0 }}
      id={t.ids.home}
      aria-labelledby="name"
      className="intro"
    >
      <div className="intro-copy">
        <SketchText
          variant="display"
          id="name"
          style={{
            fontSize: "min(calc(var(--sketch-text-6xl) * 1.22), 14cqi)",
          }}
        >
          Jhonathan{" "}
          <span className="last-name">
            Moura
            <Rays />
          </span>
        </SketchText>
        <SketchText
          variant="lead"
          className="role"
          style={{
            fontWeight: 600,
            fontSize:
              "clamp(var(--sketch-text-xs), 4cqi, var(--sketch-text-md))",
          }}
        >
          {t.role}
        </SketchText>
        <SketchButtonGroup
          gap="var(--action-gap)"
          className="actions"
          aria-label={t.shortcuts}
        >
          <Action
            as="a"
            href={`#${t.ids.projects}`}
            variant="primary"
            size="lg"
            endIcon={<ArrowDownIcon size={23} />}
          >
            {t.viewProjects}
          </Action>
          <Action
            as="a"
            href={`#${t.ids.contact}`}
            size="lg"
            fill="none"
            endIcon={<LetterIcon size={21} />}
          >
            {t.getInTouch}
          </Action>
        </SketchButtonGroup>
        <div className="meta">
          <SocialLinks />
          <SketchVerticalDivider
            style={{ alignSelf: "center" }}
            decorative
            className="meta-divider"
          />
          <SketchText as="span" className="location" size="2xs">
            <MapPointIcon size={20} />
            {t.location}
          </SketchText>
        </div>
      </div>
    </SketchSection>
  );
}

function About({ locale }: LocaleProps) {
  const t = strings[locale];
  return (
    <SketchSection
      style={{ marginBottom: 0 }}
      className="page-section"
      aria-labelledby="about-heading"
      id={t.ids.about}
    >
      <SketchSplitLayout
        className="about-columns"
        gap="var(--column-gap, var(--sketch-space-20))"
        left={
          <div className="about">
            <SketchText variant="title" id="about-heading">
              {t.about}
            </SketchText>
            <Paragraph>{t.summary}</Paragraph>
            <SketchText size="2xs" className="languages">
              <GlobeIcon size={22} /> {t.languages}
            </SketchText>
          </div>
        }
        right={
          <div className="education">
            <SketchAccordion
              items={[
                {
                  title: (
                    <AccordionTitle>
                      <SketchText as="span" variant="heading">
                        {t.education}
                      </SketchText>
                    </AccordionTitle>
                  ),
                  content: (
                    <div className="degrees">
                      {education.map(({ school, course, period }) => (
                        <div key={school}>
                          <SketchText style={{ fontWeight: 700 }} size="2xs">
                            {course[locale]}
                          </SketchText>
                          <SketchText
                            size="2xs"
                            style={{ color: "var(--sketch-accent)" }}
                          >
                            {school} · {period}
                          </SketchText>
                        </div>
                      ))}
                    </div>
                  ),
                },
                {
                  title: (
                    <AccordionTitle>
                      <SketchText as="span" variant="heading">
                        {t.certifications}
                      </SketchText>
                    </AccordionTitle>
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
          </div>
        }
      />
    </SketchSection>
  );
}

function Contact({ locale }: LocaleProps) {
  const t = strings[locale];
  return (
    <SketchSection
      style={{ marginBottom: 0 }}
      className="page-section contact"
      id={t.ids.contact}
      aria-labelledby="contact-heading"
    >
      <SketchText variant="title" id="contact-heading">
        {t.nav.contact}
      </SketchText>
      <div className="email">
        <a href={`mailto:${email}`}>
          {email}
          <Underline />
        </a>
        <CopyEmail locale={locale} />
      </div>
      <div className="socials">
        <SocialLinks labels />
      </div>
    </SketchSection>
  );
}

export function Portfolio({ locale }: LocaleProps) {
  const t = strings[locale];
  return (
    <SketchPaper>
      <Header locale={locale} />
      <SketchPageContainer
        maxWidth={1180}
        padding="0 var(--gutter)"
        style={{ paddingBottom: 0 }}
      >
        <main>
          <Intro locale={locale} />
          <SketchDivider decorative className="rule" />
          <Projects locale={locale} />
          <SketchDivider decorative className="rule" />
          <Experience locale={locale} />
          <SketchDivider decorative className="rule" />
          <About locale={locale} />
          <SketchDivider decorative className="rule" />
          <Contact locale={locale} />
        </main>
        <SketchDivider decorative className="rule" />
        <footer>
          <SketchText size="2xs">
            © {new Date().getFullYear()} Jhonathan Moura
          </SketchText>
          <small className="icon-credits">
            <a href="https://www.figma.com/community/file/1166831539721848736">
              {t.credits}
            </a>
            {" · "}
            <a
              rel="license"
              href="https://creativecommons.org/licenses/by/4.0/"
            >
              CC BY 4.0
            </a>
          </small>
          <Action
            as="a"
            href={`#${t.ids.home}`}
            variant="tertiary"
            className="more-link"
            endIcon={<ArrowUpIcon size={23} />}
          >
            {t.backToTop}
          </Action>
        </footer>
      </SketchPageContainer>
    </SketchPaper>
  );
}
