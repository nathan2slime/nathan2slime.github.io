# Jhonathan Moura

My software engineering portfolio, built with Next.js and TypeScript, is available in [Portuguese](https://nathan2slime.github.io/) and [English](https://nathan2slime.github.io/en/).

## Local development

Use Node.js 24 and npm to install the dependencies and start the development server.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000/). Run `npm run lint` to check the code.

## Deployment

The [GitHub Pages workflow](.github/workflows/pages.yml) deploys the site on every push to `main`. To preview the static site locally, run the following commands and open [localhost:8000](http://localhost:8000/).

```sh
PAGES_BUILD=true npm run build
python3 -m http.server 8000 --directory out --bind 127.0.0.1
```

## Portfolio content

Edit [app/portfolio.ts](app/portfolio.ts) to update projects, work experience, and education.

The **CV** button links to the PDF for the selected language in the [latest cveu release](https://github.com/nathan2slime/cveu/releases/latest). If the GitHub API is unavailable or the release lacks a matching PDF, the site uses the fallback link in [app/use-cv-url.ts](app/use-cv-url.ts).
