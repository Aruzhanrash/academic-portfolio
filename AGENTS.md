# Portfolio project

## Design and requirements baseline

Maintain the existing editorial portfolio around Rashit Aruzhan’s Information Systems studies. Use oversized condensed navy type, a slate portrait field, white space, fine rules and burgundy accents. Keep the approved portrait uncropped and replaceable. Give the biography, timeline, catalogue, work, interests and plans distinct layouts.

## Project conventions

Use React, TypeScript, Vite, Tailwind and shared CSS variables. Keep translations in `src/content/copy.ts` and editable records in `src/content/portfolio.ts`. Supply English, Kazakh and Russian text for each public record. Use semantic markup, keyboard-accessible controls and visible focus states.

Keep academic claims grounded in supplied information. Keep private details out of public assets and source. Only add working, owner-approved links. The production site must remain static and use relative asset paths. Keep deployment local until explicitly requested. Keep unapproved instructor names in the ignored local draft and out of bundled content. Add only authentic, approved portraits, volunteering photos and project screenshots.

## Commands and acceptance criteria

Run `npm ci`, `npm run dev`, and `npm run build`. Verify desktop, tablet and mobile layouts, language persistence and metadata, semester tabs, anchor navigation, links, photo loading and any configured screenshot galleries. Confirm that unapproved instructor details are absent from the production output. Production output must build successfully and serve from a static directory.
