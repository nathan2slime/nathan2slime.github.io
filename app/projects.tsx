"use client";

import { ArrowRightIcon } from "@solar-icons/react/linear/arrow-right";
import { ArrowRightUpIcon } from "@solar-icons/react/linear/arrow-right-up";
import { BotIcon } from "@solar-icons/react/linear/bot";
import { BoxIcon } from "@solar-icons/react/linear/box";
import { ChatRoundDotsIcon } from "@solar-icons/react/linear/chat-round-dots";
import { CloseIcon } from "@solar-icons/react/linear/close";
import { DatabaseSearchIcon } from "@solar-icons/react/linear/database-search";
import { GamepadIcon } from "@solar-icons/react/linear/gamepad";
import { LayersIcon } from "@solar-icons/react/linear/layers";
import { PlanetIcon } from "@solar-icons/react/linear/planet";
import { ShieldCheckIcon } from "@solar-icons/react/linear/shield-check";
import { StarsIcon } from "@solar-icons/react/linear/stars";
import {
  SketchCard,
  SketchCardGrid,
  SketchDivider,
  SketchFilterBar,
  SketchModal,
  SketchModalClose,
  SketchModalTitle,
  SketchPageContainer,
  SketchPaper,
  SketchSection,
  SketchText,
} from "blackchalk";
import { useRef, useState } from "react";
import { github, projects } from "./portfolio";
import { Action, Paragraph, TechStack } from "./sketches";
import { type LocaleProps, strings } from "./strings";

const projectIcons = {
  box: BoxIcon,
  layers: LayersIcon,
  planet: PlanetIcon,
  search: DatabaseSearchIcon,
  chat: ChatRoundDotsIcon,
  bot: BotIcon,
  shield: ShieldCheckIcon,
  stars: StarsIcon,
  gamepad: GamepadIcon,
};

const featured = projects.filter((project) => project.featured);
const languages = [...new Set(projects.map(({ language }) => language))];

function ProjectGrid({
  locale,
  items,
  directory = false,
}: LocaleProps & {
  items: typeof projects;
  directory?: boolean;
}) {
  return (
    <SketchCardGrid
      gap="var(--cards-gap)"
      style={{ gridTemplateColumns: "var(--cards-columns)" }}
      className="projects-grid"
    >
      {items.map(({ repo, description, icon, language }) => {
        const Icon = projectIcons[icon];
        return (
          <SketchCard
            key={repo}
            as="article"
            block
            className="project-card"
            padding="var(--card-padding)"
            fill="var(--note)"
          >
            <Icon size={directory ? 32 : 36} strokeWidth={1.6} />
            <h3>
              <Action
                as="a"
                href={`${github}/${repo}`}
                target="_blank"
                rel="noopener noreferrer"
                variant="tertiary"
                className="project-link"
                style={{ position: "static" }}
                aria-label={strings[locale].openRepo(repo)}
              >
                {repo}
              </Action>
              <ArrowRightUpIcon className="arrow" size={26} />
            </h3>
            <Paragraph>{description[locale]}</Paragraph>
            {directory && <TechStack items={[language]} />}
          </SketchCard>
        );
      })}
    </SketchCardGrid>
  );
}

function ProjectDirectory({ locale }: LocaleProps) {
  const t = strings[locale];
  const results = useRef<HTMLDivElement>(null);
  const [filter, setFilter] = useState(t.all);
  const visible = projects.filter(
    ({ language }) => filter === t.all || filter === language,
  );

  return (
    <SketchModal
      className="project-modal"
      style={{ width: "100%", maxWidth: "none", height: "100dvh", margin: 0 }}
      onClose={() => setFilter(t.all)}
      trigger={
        <Action
          variant="tertiary"
          className="more-link"
          endIcon={<ArrowRightIcon size={23} />}
        >
          {t.viewProjectsAll} ({projects.length})
        </Action>
      }
    >
      <SketchPaper className="project-directory">
        <SketchPageContainer
          maxWidth={1180}
          padding="0 var(--gutter)"
          style={{ paddingBottom: 0 }}
        >
          <div className="project-controls">
            <SketchModalTitle
              as="h2"
              style={{ fontSize: "var(--directory-title)" }}
            >
              {t.allProjects}
            </SketchModalTitle>
            <SketchModalClose>
              <Action
                className="close-projects"
                aria-label={t.closeProjects}
                fill="none"
                endIcon={<CloseIcon size={23} />}
              >
                <span className="close-label">{t.close}</span>
              </Action>
            </SketchModalClose>
            <SketchFilterBar
              aria-label={t.filter}
              filters={[t.all, ...languages].map((label) => ({
                label,
                active: filter === label,
                onClick: () => {
                  setFilter(label);
                  results.current?.scrollTo({ top: 0 });
                },
              }))}
            />
          </div>
          <SketchDivider decorative className="rule" />
        </SketchPageContainer>
        <div ref={results} className="project-results">
          <SketchPageContainer
            maxWidth={1180}
            padding="var(--cards-gap) var(--gutter)"
            style={{ paddingBottom: "var(--cards-gap)" }}
          >
            <ProjectGrid locale={locale} items={visible} directory />
          </SketchPageContainer>
        </div>
      </SketchPaper>
    </SketchModal>
  );
}

export function Projects({ locale }: LocaleProps) {
  const t = strings[locale];
  return (
    <SketchSection
      style={{ marginBottom: 0 }}
      id={t.ids.projects}
      className="page-section projects"
      aria-labelledby="projects-heading"
    >
      <div className="heading-row">
        <SketchText variant="title" id="projects-heading">
          {t.nav.projects}
        </SketchText>
        <ProjectDirectory locale={locale} />
      </div>
      <ProjectGrid locale={locale} items={featured} />
    </SketchSection>
  );
}
