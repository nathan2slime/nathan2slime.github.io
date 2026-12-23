"use client";

import { AddIcon } from "@solar-icons/react/linear/add";
import { MinusIcon } from "@solar-icons/react/linear/minus";
import { SketchAccordion, SketchSection, SketchText } from "blackchalk";
import { useState } from "react";
import { experience } from "./portfolio";
import { AccordionTitle, Action, TechStack } from "./sketches";
import { type LocaleProps, strings } from "./strings";

export function Experience({ locale }: LocaleProps) {
  const t = strings[locale];
  const [all, setAll] = useState(false);
  const jobs = all ? experience : experience.slice(0, 3);
  return (
    <SketchSection
      style={{ marginBottom: 0 }}
      id={t.ids.experience}
      className="page-section"
      aria-labelledby="experience-heading"
    >
      <SketchText variant="title" id="experience-heading">
        {t.nav.experience}
      </SketchText>
      <SketchAccordion
        id="jobs"
        className="jobs"
        type="multiple"
        items={jobs.map(({ company, role, period, description, stack }) => ({
          value: period[locale],
          title: (
            <AccordionTitle>
              <span className="job">
                <SketchText as="span" variant="heading">
                  {company}
                </SketchText>
                <span>{role[locale]}</span>
                <span className="job-period">{period[locale]}</span>
              </span>
            </AccordionTitle>
          ),
          content: (
            <div className="job-detail">
              <ul className="description">
                {description[locale].map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <TechStack items={stack} />
            </div>
          ),
        }))}
      />
      <Action
        className="history-button"
        aria-expanded={all}
        aria-controls="jobs"
        onClick={() => {
          if (all) document.getElementById(t.ids.experience)?.scrollIntoView();
          setAll(!all);
        }}
        fill="none"
        endIcon={all ? <MinusIcon size={20} /> : <AddIcon size={20} />}
      >
        {all ? t.showLess : `${t.viewJobsAll} (${experience.length})`}
      </Action>
    </SketchSection>
  );
}
