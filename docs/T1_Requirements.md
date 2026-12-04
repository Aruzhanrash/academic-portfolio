# TSIS #01 — T1. Requirements Baseline and Agile Plan

This baseline was written after the portfolio had already been developed. **Original brief** means a requirement stated in the earliest available project instructions or first update brief. **Later change** means a requirement explicitly added or revised in a later request. **Retrospective** means a requirement or acceptance criterion written here from the current source or the TSIS brief. The IDs, stories, and backlog below were assigned for this document. The available history does not establish that they existed before coding.

The evidence comes from the available development conversation, the project README and AGENTS files, and the current React components, content, styles, and Vite configuration.

## 1. Audience and user goals

- **TSIS teacher and reviewers** need to see my education, coursework, projects, and learning plans, and be able to review the portfolio on desktop or mobile.
- **Classmates and other visitors** should be able to browse in English, Kazakh, or Russian, find project evidence, and contact me by university email.
- **Portfolio owner** needs to update content and translations, decide what is safe to publish, and build the site for static hosting.

## 2. Scope, constraints, risks, and exclusions

The scope is a single-page academic portfolio with an introduction and portrait, About, Academic Timeline, Academic Edit, Technical Skills, Selected Work, Beyond Academics, future plans, and contact. The project uses React, TypeScript, Vite, and Tailwind. The design uses condensed navy typography and burgundy accents. The release must build to static files with relative asset paths. The TSIS brief requires an InfinityFree HTTPS release. The available project history records local work, and publication is pending confirmation.

| Risk | Response |
| --- | --- |
| Publishing private academic data or unapproved names and photos | Use approved public content. Keep instructor drafts outside the bundle and verify permissions for identifiable third parties before launch. |
| Inconsistent translations or crowded small-screen navigation | Keep the three languages aligned and check navigation and content at desktop and mobile widths. |
| Missing screenshots or an unavailable external demo | Use authentic files only. Show the project description and approved links. Recheck the Smart Campus demo before launch. |
| Missing evidence of early decisions or teacher reviews | Keep the available messages and label gaps explicitly. |

Authentication, forms, a backend, a database, tracking, grades, and personal schedules are outside scope. The later brief removed the standalone bookshelf and Sudoku game. Reading and Sudoku remain interests in the biography.

## 3. Functional requirements

| ID | Origin | Requirement |
| --- | --- | --- |
| FR-01 | Original brief, later change | Present my introduction, biography, approved portrait, KBTU program, and previous school. |
| FR-02 | Original brief, later change | Provide complete English, Kazakh, and Russian content. Show EN / KZ / RU and use `kk` for the Kazakh page language. Update the page title and description on change. |
| FR-03 | Later change | Provide sticky desktop links and a compact mobile menu. Jump to the selected section and identify the current section. |
| FR-04 | Original brief, later change | Show six semester tabs. Select Semester 5 on a fresh visit and mark Semester 6 as upcoming with six courses and 30 ECTS. |
| FR-05 | Original brief | List academic technical skills and three projects with descriptions and approved links where available. |
| FR-06 | Original brief, later change | Present theatre and concert volunteering with approved photographs, and describe independent learning. |
| FR-07 | Original brief, later change | Show the future learning roadmap separately from current technical skills. Place upcoming courses in Academic Edit. |
| FR-08 | Original brief | Provide a clickable university email and a short privacy statement. |
| FR-09 | Original baseline | Remember a visitor’s language choice when browser storage is available. |

## 4. Non-functional requirements

| ID | Origin | Requirement |
| --- | --- | --- |
| NFR-01 | Original baseline | The layout must work on mobile, tablet, and desktop without horizontal overflow. |
| NFR-02 | Original baseline, later change | Make key sections reachable through clearly labelled navigation. Keep the language switcher available while browsing. |
| NFR-03 | Original baseline, later change | Use semantic landmarks, meaningful photo alt text, visible focus, keyboard-operable controls, and reduced-motion support. |
| NFR-04 | Original brief | Keep private academic data, unapproved instructor names, and unapproved imagery out of the public release. |
| NFR-05 | Original baseline, retrospective release criterion | Keep secrets out of source and public files. Serve the published site through HTTPS and verify that its local assets load through HTTPS. |
| NFR-06 | Later change, retrospective verification criterion | Use optimized local photos, lazy-load volunteering images, and avoid unnecessary dependencies. Check that production assets load from a static directory. |
| NFR-07 | Original baseline | Keep translations in `src/content/copy.ts` and editable portfolio records in `src/content/portfolio.ts`. The production build must pass with `npm run build`. |

## 5. User stories and acceptance criteria

These criteria describe expected behavior. This table is not a record of new test executions.

| Story | Goal | Given / When / Then |
| --- | --- | --- |
| US-01 | As a reviewer, I want to understand the student’s academic background. | **AC-01** (FR-01) **Given** the portfolio is open, **when** I read Home and Academic Timeline, **then** I see the introduction, portrait, KBTU program, and previous school. |
| US-02 | As a visitor, I want to read in my preferred language. | **AC-02** (FR-02, FR-09) **Given** browser storage is available, **when** I select KZ and reload, **then** Kazakh content and metadata remain selected and the HTML language is `kk`. |
| US-03 | As a mobile keyboard user, I want to reach Projects. | **AC-03** (FR-03, NFR-01–03) **Given** the compact header is displayed, **when** I open the menu and activate Projects with the keyboard, **then** the menu closes, focus moves to Selected Work, and navigation marks it current. |
| US-04 | As a reviewer, I want to distinguish current and planned coursework. | **AC-04** (FR-04, NFR-04) **Given** a fresh visit, **when** I open Academic Edit and select Semester 6, **then** Semester 5 was selected initially and Semester 6 shows Upcoming, six courses, and 30 ECTS without exposing private academic data. |
| US-05 | As a visitor, I want to see the student’s project experience. | **AC-05** (FR-05) **Given** Selected Work is open, **when** I browse its cards, **then** I see three project descriptions, the OOP Final Project GitHub link, and a Smart Campus demo link with an academic prototype description. |
| US-06 | As a reviewer, I want to understand activities and future goals. | **AC-06** (FR-06, FR-07) **Given** I am browsing the portfolio, **when** I open Activities and Future Plans, **then** I see two volunteering entries and independent learning, followed by a separate future learning roadmap. |
| US-07 | As a visitor, I want to contact the owner. | **AC-07** (FR-08) **Given** I reach Contact, **when** I inspect the email link and footer, **then** I find a university `mailto:` link and a short privacy statement. |

## 6. Prioritized product backlog

This backlog was reconstructed from the conversation. P0 means essential to the baseline or release. P1 means an important refinement.

| Priority | Item | Recorded status |
| --- | --- | --- |
| P0 | Build the multilingual portfolio, academic catalogue, projects, and contact (FR-01, FR-02, FR-04, FR-05, FR-08) | Implemented locally |
| P0 | Make navigation responsive and keyboard-operable, with language persistence (FR-02, FR-03, FR-09, NFR-01–03) | Implemented locally |
| P0 | Review public content and verify asset permissions before release (NFR-04, NFR-05) | Local content controls in place. Final permission review pending. |
| P0 | Prepare and verify the static HTTPS release (NFR-05–07) | Local build available. Hosting and hosted checks pending. |
| P1 | Add approved photos, reorganize planned courses, and simplify hobbies (FR-01, FR-04, FR-06, FR-07) | Implemented locally |
| P1 | Recheck the Smart Campus demo link (FR-05) | Open. The previous audit reached a maintenance page. |

## 7. Actual development iterations

| Iteration | Evidence from the conversation |
| --- | --- |
| 1. Expand the existing portfolio | The first update added the education timeline, five semester tabs, skills, three projects, activities, a roadmap, and multilingual content. The bookshelf remained and the existing Sudoku grid became playable. |
| 2. Revise content and navigation | The second brief added the full name, portrait, volunteering photos, and the upcoming sixth semester. It removed the bookshelf and Sudoku game after review of the local version. |
| 3. Refine the header and layout | A later request changed KK to KZ, made desktop navigation links visible, and refined the portrait and activity layouts. |

## 8. Teacher supervision checkpoints

The teacher clarified that separate evidence of supervision checkpoints is not required. The conversation documents student requests and local development feedback. No teacher approvals are recorded here.

| Checkpoint | Status |
| --- | --- |
| 1. Requirements approval | Not documented. No teacher approval of scope, stories, or backlog was found. |
| 2. Design approval | Not documented. No teacher approval of the sitemap, wireframes, or UML was found. |
| 3. Prototype review | Local iterations are documented. Teacher review and resulting changes are not documented. |
| 4. Quality review | Local checks are reported in the conversation. Teacher review and resulting changes are not documented. |
| 5. Launch review | Pending. No confirmed public release or teacher launch review was found. |

## 9. Missing evidence for T1

- A dated pre-coding baseline and the first working version or commit. The available first update already refers to an existing site.
- A contemporaneous backlog or iteration log, if one was kept.
