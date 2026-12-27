"use client";

import { useEffect, useState } from "react";
import { github } from "./portfolio";
import preview from "./project-preview.json";

export type GithubProject = {
  repo: string;
  description: string | null;
  language: string | null;
  htmlUrl: string;
  fork?: boolean;
};

type GithubRepository = {
  name: string;
  description?: string | null;
  language: string | null;
  html_url: string;
  fork?: boolean;
};

const username = new URL(github).pathname.split("/").filter(Boolean)[0];
const pageSize = 100;

const initialProjects = preview.map((project) => ({
  ...project,
  htmlUrl: `${github}/${project.repo}`,
}));

function isRepository(value: unknown): value is GithubRepository {
  if (!value || typeof value !== "object") return false;
  const repo = value as Partial<GithubRepository>;
  return (
    typeof repo.name === "string" &&
    typeof repo.html_url === "string" &&
    (repo.description == null || typeof repo.description === "string") &&
    (repo.language === null || typeof repo.language === "string")
  );
}

async function loadRepositories(signal: AbortSignal): Promise<GithubProject[]> {
  const repositories: GithubRepository[] = [];

  for (let page = 1; ; page += 1) {
    const response = await fetch(
      `https://api.github.com/users/${encodeURIComponent(username)}/repos?per_page=${pageSize}&page=${page}&sort=updated&direction=desc`,
      {
        headers: { Accept: "application/vnd.github+json" },
        signal,
      },
    );
    if (!response.ok) throw new Error(`GitHub API: ${response.status}`);

    const data: unknown = await response.json();
    if (!Array.isArray(data) || !data.every(isRepository)) {
      throw new Error("Invalid GitHub repository response");
    }
    repositories.push(...data);
    if (data.length < pageSize) break;
  }

  return repositories.map(
    ({ name, description, language, html_url, fork }) => ({
      repo: name,
      description: description ?? null,
      language,
      htmlUrl: html_url,
      fork,
    }),
  );
}

export function useGithubProjects() {
  const [projects, setProjects] = useState<GithubProject[]>(initialProjects);
  const [status, setStatus] = useState<"loading" | "ready" | "error">(
    "loading",
  );

  useEffect(() => {
    if (status !== "loading") return;
    const controller = new AbortController();
    const signal = AbortSignal.any([
      controller.signal,
      AbortSignal.timeout(12000),
    ]);
    loadRepositories(signal)
      .then((data) => {
        if (controller.signal.aborted) return;
        setProjects(data);
        setStatus("ready");
      })
      .catch(() => {
        if (!controller.signal.aborted) setStatus("error");
      });

    return () => controller.abort();
  }, [status]);

  return { projects, status, retry: () => setStatus("loading") };
}
