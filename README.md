# Jhonathan Moura

My software engineering portfolio uses Next.js, TypeScript, Yahha UI, and Yan's [Button](https://yan.moe/r/button.json) and [Select](https://yan.moe/r/select.json) components. It's available in [Portuguese](https://nathan2slime.github.io/) and [English](https://nathan2slime.github.io/en/).

The light and dark palettes live in [app/globals.css](app/globals.css). [Yahha UI](app/yahha-theme.tsx) and [Yan](app/yan.css) share those colors, including in dialogs.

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

Edit [app/portfolio.ts](app/portfolio.ts) to update the GitHub profile, work experience, and education. Edit [app/strings.ts](app/strings.ts) for Portuguese and English interface text.

The browser loads public repositories from the GitHub API, including on GitHub Pages. Only original repositories with nonblank descriptions appear in the portfolio. The homepage highlights up to six of the most recently updated projects. The full directory supports search by name or description and filtering by language.

[app/project-preview.json](app/project-preview.json) supplies the initial six cards while GitHub responds. If the request fails, visitors can retry or open the GitHub profile. Refresh the preview when changing the profile or the fallback projects.
