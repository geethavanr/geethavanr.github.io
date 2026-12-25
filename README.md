# geethavanr.github.io

My personal site, built with [Astro](https://astro.build).

## Run it on your computer

You need Node.js (version 22 or newer) from nodejs.org.

```
npm install      # downloads Astro into node_modules (first time only)
npm run dev      # starts a preview at http://localhost:4321 that updates as you save
npm run build    # makes the finished site in the dist/ folder
npm run preview  # shows the finished dist/ site locally
```

## Where things live

| I want to... | Edit this |
| --- | --- |
| Add a note | New `.md` file in `src/content/notes/` (math goes between `$$`) |
| Add a project | Copy `src/content/projects/project-template.md`, fill it in, set `draft: false` |
| Change the home page text | `src/pages/index.astro` |
| Change the About page | `src/pages/about.astro` |
| Change colours or fonts | `src/styles/global.css` (the `:root` block at the top) |
| Change the top menu | `src/components/Header.astro` |
| Change the footer links | `src/components/Footer.astro` |
| Change what fields a note needs | `src/content.config.ts` |

## Going live

The site is hosted free on GitHub Pages. Every push to `main` runs `.github/workflows/deploy.yml`,
which builds the site and publishes it at https://geethavanr.github.io.
