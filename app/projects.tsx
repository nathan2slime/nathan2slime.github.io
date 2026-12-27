"use client";

import { DatabaseIcon } from "@phosphor-icons/react/dist/ssr/Database";
import { FolderOpenIcon } from "@phosphor-icons/react/dist/ssr/FolderOpen";
import { HeadphonesIcon } from "@phosphor-icons/react/dist/ssr/Headphones";
import { MagnifyingGlassIcon } from "@phosphor-icons/react/dist/ssr/MagnifyingGlass";
import { PackageIcon } from "@phosphor-icons/react/dist/ssr/Package";
import { ShoppingBagOpenIcon } from "@phosphor-icons/react/dist/ssr/ShoppingBagOpen";
import { SunIcon } from "@phosphor-icons/react/dist/ssr/Sun";
import { TerminalWindowIcon } from "@phosphor-icons/react/dist/ssr/TerminalWindow";
import { ArrowRightIcon } from "@solar-icons/react/linear/arrow-right";
import { ArrowRightUpIcon } from "@solar-icons/react/linear/arrow-right-up";
import { useState } from "react";
import {
  Alert,
  Badge,
  Button,
  Dialog,
  EmptyState,
  Heading,
  Input,
  Link,
  SearchIcon,
  Spinner,
  Surface,
  Text,
} from "yahha-ui";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "~/components/yan/select";
import { github } from "./portfolio";
import { type LocaleProps, strings } from "./strings";
import { type GithubProject, useGithubProjects } from "./use-github-projects";

const icons: Record<string, typeof TerminalWindowIcon> = {
  "nsh-solar-icons": SunIcon,
  "nsh-aincrad": HeadphonesIcon,
  "order-service": ShoppingBagOpenIcon,
  "stock-sync": PackageIcon,
  "nest-prisma-8": DatabaseIcon,
  "melisearch-cdc": MagnifyingGlassIcon,
};

function ProjectCard({
  project,
  locale,
  compact,
}: LocaleProps & { project: GithubProject; compact?: boolean }) {
  const t = strings[locale];
  const Icon = icons[project.repo] ?? TerminalWindowIcon;
  return (
    <article>
      <Surface className="project-card">
        {!compact && (
          <Icon
            className="project-icon"
            weight="duotone"
            size={38}
            aria-hidden="true"
          />
        )}
        <Heading level={3}>
          <Link
            href={project.htmlUrl}
            external
            className="project-link"
            aria-label={t.openRepo(project.repo)}
          >
            {project.repo}
            <ArrowRightUpIcon className="arrow" size={23} aria-hidden="true" />
          </Link>
        </Heading>
        <Text className="project-description">{project.description}</Text>
        <Badge className="language-badge" data-language={project.language}>
          {project.language ?? t.unknownLanguage}
        </Badge>
      </Surface>
    </article>
  );
}

function ProjectDirectory({
  locale,
  projects,
}: LocaleProps & { projects: GithubProject[] }) {
  const t = strings[locale];
  const [open, setOpen] = useState(false);
  const [dialog, setDialog] = useState<HTMLDivElement | null>(null);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState(t.all);
  const languageOf = (project: GithubProject) =>
    project.language ?? t.unknownLanguage;
  const languages = [
    t.all,
    ...Array.from(new Set(projects.map(languageOf))).sort(),
  ];
  const search = query.trim().toLowerCase();
  const visible = projects.filter(
    (p) =>
      (filter === t.all || languageOf(p) === filter) &&
      `${p.repo} ${p.description}`.toLowerCase().includes(search),
  );

  return (
    <Dialog
      ref={setDialog}
      open={open}
      onOpenChange={setOpen}
      title={t.allProjects}
      closeLabel={t.closeProjects}
      className="project-modal"
      trigger={
        <Button
          className="directory-button"
          variant="ghost"
          endIcon={<ArrowRightIcon size={22} />}
        >
          {t.viewProjectsAll} ({projects.length})
        </Button>
      }
    >
      <div className="project-controls">
        <Input
          type="search"
          label={t.search}
          placeholder={t.placeholder}
          leading={<SearchIcon />}
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
        <div className="language-filter">
          <label htmlFor="project-language">{t.filter}</label>
          <Select value={filter} onValueChange={setFilter}>
            <SelectTrigger id="project-language">
              <SelectValue>{filter}</SelectValue>
            </SelectTrigger>
            <SelectContent
              aria-label={t.filter}
              container={dialog}
              collisionBoundary={dialog}
              collisionPadding={12}
              onEscapeKeyDown={(event) => event.stopPropagation()}
            >
              {languages.map((language) => (
                <SelectItem key={language} value={language}>
                  {language}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
      <div className="result-summary">
        <output>{t.results(visible.length)}</output>
        {(query || filter !== t.all) && (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              setFilter(t.all);
              setQuery("");
            }}
          >
            {t.clearFilters}
          </Button>
        )}
      </div>
      <div className="project-results" key={JSON.stringify([search, filter])}>
        {visible.length ? (
          <div className="projects-grid">
            {visible.map((project) => (
              <ProjectCard
                key={project.repo}
                project={project}
                locale={locale}
                compact
              />
            ))}
          </div>
        ) : (
          <EmptyState motif="paper" title={t.noResults} />
        )}
      </div>
    </Dialog>
  );
}

export function Projects({ locale }: LocaleProps) {
  const t = strings[locale];
  const { projects: repositories, status, retry } = useGithubProjects();
  const projects = repositories.filter(
    ({ fork, description }) => !fork && description?.trim(),
  );
  const featured = projects.slice(0, 6);

  return (
    <section
      id={t.ids.projects}
      className="page-section projects"
      aria-labelledby="projects-heading"
    >
      <div className="heading-row">
        <Heading level={2} id="projects-heading">
          <FolderOpenIcon
            className="doodle"
            weight="duotone"
            aria-hidden="true"
          />
          {t.nav.projects}
        </Heading>
        {status === "loading" ? (
          <Spinner label={t.loading} />
        ) : status === "error" ? (
          <Link
            external
            href={`${github}?tab=repositories`}
            className="github-link"
          >
            {t.viewGithub}
            <ArrowRightUpIcon size={20} aria-hidden="true" />
          </Link>
        ) : (
          projects.length > 0 && (
            <ProjectDirectory projects={projects} locale={locale} />
          )
        )}
      </div>
      {featured.length ? (
        <div className="projects-grid">
          {featured.map((project) => (
            <ProjectCard key={project.repo} project={project} locale={locale} />
          ))}
        </div>
      ) : (
        <EmptyState motif="paper" title={t.noResults} />
      )}
      {status === "error" && (
        <Alert className="projects-alert" tone="warning" role="status">
          <div className="retry">
            {t.offline}
            <Button variant="secondary" onClick={retry}>
              {t.retry}
            </Button>
          </div>
        </Alert>
      )}
    </section>
  );
}
