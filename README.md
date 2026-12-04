# Rashit Aruzhan’s academic portfolio

A multilingual personal site built with React, TypeScript, Vite and Tailwind. See [AGENTS.md](AGENTS.md) for project conventions.

## Run locally

Use Node.js 20.19+ on the 20.x line, or 22.12+ on a supported newer LTS line. The development server binds to loopback. Keep credentials outside the checkout and keep the raw AI evidence transcript local.

```sh
npm ci
npm run dev
npm run build
npm run preview
```

The build checks TypeScript and generates a static site in `dist/`. There are no separate lint or test scripts.

## Edit the portfolio

- `src/content/copy.ts` contains interface text, accessibility labels and page metadata. Keep English, Kazakh and Russian aligned.
- `src/content/portfolio.ts` contains biography, semesters, courses, skills, projects, activities, plans and the approved email. Provide all three languages for public records.
- Instructor drafts are kept in the ignored local file `src/content/instructors.local`, keyed by semester and course code. After names are verified and approved, copy the original spelling to the matching course’s optional `instructor` property. The local draft is outside the public assets and is never imported.
- Add approved portrait and screenshots under `src/assets/`. Import each file into `portfolio.ts` and record its actual dimensions and translated alt text. Set `portrait` for the personal photo and fill each project’s `gallery` in display order.
- `src/components/` contains the semester tabs, portfolio sections, and activity cards. `src/main.tsx` assembles the page. `src/styles.css` contains the design tokens and layouts.

## Asset credits

The portrait, theatre volunteering photo and concert volunteering photo are user-provided assets from `portfolio-photos.zip`. The WebP copies in `src/assets/photos/` and `src/assets/activities/` preserve the full frame and omit source metadata.

For supplied project screenshots, place optimized copies in `src/assets/projects/` and add them to the corresponding gallery in `portfolio.ts`. Put the dashboard first for the Expense Tracker. Each gallery image links to its full-size file.

Technology logos are local SVGs from [Devicon v2.17.0](https://github.com/devicons/devicon/tree/v2.17.0/icons). The [MIT license](public/icons/LICENSE.txt) is shipped with them. Product names and marks belong to their owners. The terminal and activity line icons are project artwork. The existing Roboto Condensed font is distributed by Fontsource under the SIL Open Font License.

## Deploy on InfinityFree

When ready to publish, run `npm run build` and upload the **contents** of `dist/` to the hosting web root, commonly `htdocs/`. Keep `assets/` and `icons/` beside `index.html`. Asset URLs are relative and navigation uses section anchors. The site requires no production server process, database or route rewrites.
