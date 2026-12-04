# TSIS #01 — T3. Software Design and Architecture

This document describes the current portfolio. The sitemap, wireframes, UML diagrams, and design rationale were prepared retrospectively from the implementation, README, AGENTS, T1 and T2, and the available development conversation. They are evidence of how the site works now. The original design artifacts and decision dates are unconfirmed.

## 1. Sitemap and wireframes

The portfolio is a single-page application. Its document order is Home → About Me → Academic Timeline → Academic Edit → Technical Skills → Selected Work → Beyond Academics → What’s Next? → Contact and privacy. These sections share one HTML entry point. URL fragments move within that document.

| Diagram | Editable PlantUML | Rendered SVG |
| --- | --- | --- |
| Sitemap | [Source](diagrams/sitemap.puml) | [Preview](diagrams/sitemap.svg) |
| Desktop wireframe | [Source](diagrams/wireframe-desktop.puml) | [Preview](diagrams/wireframe-desktop.svg) |
| Mobile wireframe | [Source](diagrams/wireframe-mobile.puml) | [Preview](diagrams/wireframe-mobile.svg) |
| UML use cases | [Source](diagrams/use-cases.puml) | [Preview](diagrams/use-cases.svg) |
| UML components | [Source](diagrams/components.puml) | [Preview](diagrams/components.svg) |

The desktop wireframe shows the sticky header, side-by-side introduction and portrait, two-column About and Timeline, semester tabs, skill and activity grids, the project list, roadmap and footer. The mobile wireframe shows the compact menu overlay in its open state and the stacked layout at 390 px. It is a schematic of a scrollable page.

## 2. UML scope

The **use case diagram** distinguishes the visitor’s browser actions from the owner’s local editing and build workflow. The owner edits source files and runs the build. The website has no login or editing screen.

The **component diagram** shows the React components, the TypeScript content modules, the local images and other static assets, and the browser language preference. Dashed arrows indicate dependencies. The component labels match names in the source.

## 3. Architecture and folder structure

React renders the site into the root element in `index.html`. TypeScript types the content records, language codes and component props. Vite serves the development version and bundles production files. Tailwind supplies base styles and utilities. Shared CSS variables, custom layouts, and responsive rules live in `src/styles.css`. PostCSS runs Tailwind and Autoprefixer.

```text
index.html                       HTML entry and initial metadata
src/
  main.tsx                       React root, App, header and footer
  styles.css                     Tailwind directives and site styles
  components/
    AcademicCatalogue.tsx        Semester tabs and course panels
    PortfolioSections.tsx        TechnicalSkills, SelectedWork, FuturePlans
    Interests.tsx                 Beyond Academics
    Icon.tsx                      Terminal and education SVG icons
  content/
    copy.ts                       UI translations and page metadata
    portfolio.ts                  Localized records and image references
    instructors.local             Ignored local draft, outside the build
  assets/
    photos/                        Portrait WebP
    activities/                    Two volunteering WebPs
public/
  favicon.svg
  icons/                           Technology SVGs and MIT notice
docs/                              T1, T2, T3 and editable diagrams
dist/                              Generated static release
```

Project-level files include `README.md`, `AGENTS.md`, `package.json`, `package-lock.json`, `tsconfig.json`, `vite.config.ts`, `tailwind.config.cjs` and `postcss.config.cjs`.

| Component | Responsibility |
| --- | --- |
| `App` | Holds language, menu and active-section state. Renders the hero, About, Timeline and footer directly and coordinates the child sections. |
| `AcademicCatalogue` | Selects and displays the active semester. The default is the term marked current, now Semester 5. The upcoming Semester 6 panel lists its courses and sums their credits. |
| `TechnicalSkills` | Displays grouped skills and local technology logos. |
| `SelectedWork` | Displays three project cards with optional media and links. OOP links to GitHub, and Smart Campus links to its external demo. Personal Expense Tracker has no external link. |
| `Interests` | Displays two volunteering photos and the independent learning entry. |
| `FuturePlans` | Displays the future learning roadmap. |
| `Icon` | Supplies decorative inline SVGs for the OOP terminal and independent learning. |

## 4. Navigation, languages and storage

The sticky header uses native anchors. Education targets `#academic-edit`. Academic Timeline has its own `#academics` anchor and a link to Academic Edit. Header navigation moves focus to the selected destination, closes the compact menu, and uses `aria-current` to identify the active section. The compact menu appears at widths of 1050 px and below. CSS provides smooth scrolling unless the visitor requests reduced motion. Semester tabs handle arrow keys, Home and End.

The buttons display EN / KZ / RU and use `en`, `kk` and `ru` internally. `App` selects `copy[language]`, passes the selected text and language to section components, and updates the document’s language, title and description. Components read the corresponding localized values from `portfolio.ts`. Shared values such as course codes and technology names stay the same across languages.

The browser stores one language code under `portfolio-language` in local storage. English is the fallback when no valid value is available. If storage is blocked, visitors can still switch languages for the current page session.

## 5. Static hosting and privacy boundaries

`npm run build` runs `tsc --noEmit` and then `vite build`. The release consists of HTML, JavaScript, CSS, fonts and images in `dist/`. Vite’s relative base supports installation in a hosting subdirectory. For the planned InfinityFree release, the host serves these files over HTTPS. Section fragments are handled by the browser and require no route rewrites. Public hosting was outside this documentation task.

The browser renders public content already included in the release. The site has no backend, API, database, login or contact form. The contact link opens the visitor’s email client. Project links take visitors to external services. The privacy statement explains language storage and external sites’ privacy practices in all three languages. Instructor drafts remain local and are excluded from the production build. Vite’s deny list applies to the development server. Release privacy depends on uploading only the files in `dist/` and reviewing public content as described in T2.

## 6. Design decisions and trade-offs

These are retrospective explanations of the current design. The alternatives explain the trade-offs and are not records of earlier prototypes.

| Decision | Rationale and advantage | Alternative | Disadvantage and trade-off |
| --- | --- | --- | --- |
| One page with fragment navigation | Visitors can move through the portfolio in order or jump directly to a section. Static hosting needs no routing configuration. | Separate pages or a client-side router. | Every section shares one document. Section metadata and page-level loading are less flexible. |
| Typed local content with one language selection | One React layout serves all three languages. Edit interface copy and portfolio records in their respective files. | Three separate localized sites or translated content from a service. | Each language must be updated together. Content edits require rebuilding the site. |
| Browser-local language preference | The choice persists across visits in the same browser. A language code is enough. | Remember the choice only during the visit or encode it in the URL. | The preference is tied to the current browser and site origin. It may be cleared or unavailable. |
| Static release, university email and external links | The portfolio can run on static hosting and avoids collecting form submissions. Project demos can be maintained separately. | A backend with a contact form and hosted project functionality. | The visitor needs an email client or service. Demo availability depends on the external host. |

## 7. Reuse and licenses

| Reuse | Verification |
| --- | --- |
| React and React DOM | MIT. Checked installed package metadata and license files. |
| TypeScript | Apache-2.0. Checked installed package metadata and license file. |
| Vite, Tailwind CSS, PostCSS and Autoprefixer | MIT. Checked installed package metadata and license files. |
| React and React DOM type declarations | MIT. Checked installed package metadata. |
| Roboto Condensed Variable via Fontsource | SIL Open Font License 1.1. Checked the installed font license. |
| Technology logos from Devicon v2.17.0 | README identifies the version. The bundled MIT notice is in `public/icons/LICENSE.txt`. Product marks belong to their owners. |
| Shared section styles and `Icon` | Reused within this project. The terminal and education artwork and favicon have no separate license documented. |
| Portrait and volunteering photographs | Supplied by the owner, who confirmed publication permission. Photographer attribution, image licenses and any applicable third-party permissions remain unconfirmed as recorded in T2. |

## 8. Remaining issues

The diagrams document the current site. Original pre-implementation diagrams and approval records are unconfirmed. The InfinityFree release and hosted checks are outside T3. The remaining photo rights and external-link checks are listed in T2.
