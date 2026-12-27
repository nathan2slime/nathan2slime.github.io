"use client";

import { BriefcaseIcon } from "@phosphor-icons/react/dist/ssr/Briefcase";
import { AddIcon } from "@solar-icons/react/linear/add";
import { MinusIcon } from "@solar-icons/react/linear/minus";
import { useState } from "react";
import { Accordion, Badge, Heading } from "yahha-ui";
import { Button } from "~/components/yan/button";
import { experience } from "./portfolio";
import { type LocaleProps, strings } from "./strings";

export function Experience({ locale }: LocaleProps) {
  const t = strings[locale];
  const [all, setAll] = useState(false);
  const jobs = all ? experience : experience.slice(0, 3);
  return (
    <section
      id={t.ids.experience}
      className="page-section experience"
      aria-labelledby="experience-heading"
    >
      <Heading level={2} id="experience-heading">
        <BriefcaseIcon className="doodle" weight="duotone" aria-hidden="true" />
        {t.nav.experience}
      </Heading>
      <Accordion
        id="jobs"
        classNames={{ trigger: "accordion-trigger" }}
        appearance="soft"
        multiple
        items={jobs.map(({ company, role, period, description, stack }) => ({
          value: period[locale],
          title: (
            <span className="job">
              <strong>{company}</strong>
              <span>{role[locale]}</span>
              <span className="job-period">{period[locale]}</span>
            </span>
          ),
          content: (
            <div className="job-detail">
              <ul>
                {description[locale].map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <div className="stack">
                {stack.map((item) => (
                  <Badge tone="accent" key={item}>
                    {item}
                  </Badge>
                ))}
              </div>
            </div>
          ),
        }))}
      />
      <Button
        type="button"
        variant="outline"
        intensity="subtle"
        className="history-button"
        aria-expanded={all}
        aria-controls="jobs"
        onClick={() => {
          if (all) document.getElementById(t.ids.experience)?.scrollIntoView();
          setAll(!all);
        }}
      >
        {all ? t.showLess : `${t.viewJobsAll} (${experience.length})`}
        {all ? (
          <MinusIcon aria-hidden="true" />
        ) : (
          <AddIcon aria-hidden="true" />
        )}
      </Button>
    </section>
  );
}
