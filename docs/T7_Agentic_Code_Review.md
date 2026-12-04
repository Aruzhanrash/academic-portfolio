# TSIS #01 — T7 Agentic Code Review

- **Review date** 4 December 2026, Asia/Almaty
- **AI platform and model** OpenAI Codex for VS Code, `gpt-6.2-sol`, recorded in the local Codex session's review-turn metadata
- **Reviewed revision** `f9f2a69438a99e06c0254fed8b1963e173460eb7`

## Scope and evidence

Reviewed React and TypeScript source, CSS, the content and translation modules, public assets and references, Vite/Tailwind configuration, the package manifest and lockfile, README, AGENTS, T1–T8 and Git history. T1 defines acceptance, T2 records approval and data boundaries, T3 describes the architecture, T4 records implementation, T5–T6 report earlier verification, T7 records AI decisions, and T8 describes hosting. The review was read-only for the website. No source fix, dependency update, commit, push, new tag or deployment was performed.

- **Fresh build passed.** `npm run build -- --outDir <new temporary directory>` completed the TypeScript check and Vite build with 40 modules transformed. The generated HTML uses relative favicon, script and stylesheet URLs. A temporary output directory preserved the existing `dist/`. Dependencies were already installed. This was a build check, rather than a clean-install check.
- **Fresh endpoint check.** HTTPS GET of the configured Smart Campus URL followed redirects and returned HTTP 200, final URL `https://smart-campus-room-av-90qp.bolt.host/`, and HTML title **Smart Campus Room Availability Checker Maintenance**. TC-16 remains failed. The HTTP status establishes that a page was served. The title identifies it as maintenance. No demo workflow was exercised. [Checked endpoint](https://smart-campus-room-av-90qp.bolt.host/)
- **Fresh repository and artifact inspection.** Local HEAD, local `origin/main` and the peeled `v1.0.0` tag resolve to the same SHA. Git contains two commits, and the second changes only seven documentation and evidence files. No fresh remote-ref or InfinityFree deployment check was made. Targeted credential-pattern searches found no matches in tracked text across the two revisions or in the fresh static output. No instructor draft or legacy Expense Tracker URL was found in the output. These checks do not establish the absence of arbitrary secrets or provider-side logging.
- **Earlier evidence.** T5/T6 record 17 automated passes and one failure, nine owner-confirmed hosted checks, and separate qualitative iPhone Safari feedback. This review did not rerun the browser suite, relaunch the development server, or independently verify hosted bytes, accessibility conformance or photo permissions. [T5](T5_Multilingual_Accessibility.md) · [T6](T6_Testing_Security.md) · [T8](T8_Deployment_Release.md)

## Acceptance review

| Criterion | Source and evidence | Review determination |
| --- | --- | --- |
| AC-01 / FR-01 | `src/main.tsx:108–141` renders hero, portrait, biography and timeline. `src/content/portfolio.ts:90–104` supplies portrait and schooling. T6 TC-01/13. | Supported by source and prior checks. |
| AC-02 / FR-02, FR-09 | `src/main.tsx:17–27,69–78,102–104` maps KZ to `kk`, preserves it and updates title/description. UTF-8 is declared at `index.html:4`. T6 TC-02/03/12. | Persistence and metadata supported. See CR-04 for one visible localization inconsistency. |
| AC-03 / FR-03, NFR-01–03 | `src/main.tsx:38–65,85–100` updates current section and handles focus, Escape and anchor activation. `src/styles.css:125–177` defines the sticky, responsive header. T6 TC-04/05/10/11/14. | Supported by source and prior checks. |
| AC-04 / FR-04, NFR-04 | `src/content/portfolio.ts:54–70` defines the six semesters, Semester 5 current, and six 5-ECTS courses. `src/components/AcademicCatalogue.tsx:10–26,31–56` handles selection, keyboard and totals. T6 TC-06/17. | Supported by source and prior checks. See CR-08 for future data changes. |
| AC-05 / FR-05 | `src/content/portfolio.ts:195–254` defines three cards, the OOP link and Smart Campus prototype disclaimer and URL. T6 TC-07/15/16. | Card and target criteria supported. Demo usability fails CR-01. Expense Tracker is correctly link-free. |
| AC-06 / FR-06, FR-07 | `src/content/portfolio.ts:293–344`, `src/components/Interests.tsx:5–19`, `src/components/PortfolioSections.tsx:48–58` implement activities and a separate roadmap. T6 TC-08. | Supported by source and prior checks. |
| AC-07 / FR-08 | `src/main.tsx:153–160` uses the approved university mail link and a localized privacy statement. T6 TC-09. | Supported by source and prior checks. |

NFR-01–03 are supported by the existing viewport, keyboard, semantics and reduced-motion evidence. NFR-04–05 are supported locally by the asset/content boundaries and targeted inspection, with CR-02/03/09 covering outstanding risks and release provenance. NFR-06–07 are supported by local WebP assets, lazy loading for activity photos, separate content/copy files, and the fresh static build. The runtime dependencies are React, React DOM and the imported Fontsource font. Tailwind is required by `src/styles.css:1–3` and the utility classes in `src/main.tsx:102`; PostCSS and Autoprefixer participate in the CSS build. No unused direct package was identified. Vitest at `src/content/portfolio.ts:251` describes a separate project and is absent from the portfolio manifest.

## Confirmed defects and gaps

### CR-01 · Medium · Smart Campus link presents a maintenance page as a working demo

- **Location and requirement** [Portfolio link](../src/content/portfolio.ts#L253), [project anchor](../src/components/PortfolioSections.tsx#L42), [localized CTA](../src/content/copy.ts#L57). FR-05, AC-05 and TC-16.
- **Evidence and impact** The GET returned 200 with the maintenance title above. The card advertises a live demo and provides no availability context beside the link. It keeps the correct academic prototype disclaimer, but the visitor cannot use the promised demo.
- **Correction and verification** Restore the approved demo or add an owner-approved localized maintenance status next to the link. Recheck the final URL and page content, then exercise the availability workflow before marking TC-16 passed.

### CR-02 · Medium · Vite lockfile resolves to an advisory-affected version

- **Location and requirement** [Manifest](../package.json#L23), [Vite resolution](../package-lock.json#L2145), [development configuration](../vite.config.ts#L3). NFR-05–07 and README local development.
- **Evidence and impact** The lockfile pins `vite` 5.4.21. The upstream advisory GHSA-p4f5-76q4-ffq7 includes this version and describes risk when Vite's dev server is explicitly exposed to the network. The checked-in npm script and config do not expose it by default. No dev-server exposure or compromise was demonstrated, and the demonstrated condition does not describe InfinityFree's static runtime. The lockfile also pins `esbuild` 0.21.5 at line 1170, within GHSA-67mh-4wv8-2f99's range for esbuild's own dev server. The reviewed workflow does not start that server independently. [Vite advisory](https://github.com/vitejs/vite/security/advisories/GHSA-p4f5-76q4-ffq7) · [esbuild advisory](https://github.com/evanw/esbuild/security/advisories/GHSA-67mh-4wv8-2f99)
- **Correction and verification** Upgrade Vite and refresh the lockfile to a supported release that addresses current advisories, review its Node requirements, and keep development on loopback. Use a clean install, a dependency audit, a production build and prior browser checks to verify the change. No exploit reproduction is necessary.

### CR-03 · Medium · Sensitive local evidence is eligible for accidental staging

- **Location and requirement** [Evidence publication note](AI_Evidence_Full.md#L3), [ignore rules](../.gitignore#L33). NFR-04–05 and AGENTS publication constraints.
- **Evidence and impact** `git status` lists the full transcript as untracked, and `git check-ignore` does not match it. Its own note says it includes local paths and original details intended for local review. A broad staging command could include it in the public repository. This is a confirmed staging gap. The dossier is absent from both Git revisions and the fresh build.
- **Correction and verification** Add a precise ignore rule for the local transcript or keep the raw copy outside a public checkout. Prepare a separate approved evidence export. Verify with `git check-ignore`, the staged file list and the production file list before publishing.

### CR-04 · Low · The university abbreviation is hard-coded in translated views

- **Location and requirement** [Portrait caption](../src/main.tsx#L118), [About signature](../src/main.tsx#L130), [localized university entry](../src/content/portfolio.ts#L101). FR-02 and T5 translation consistency.
- **Evidence and impact** Both UI locations emit literal Latin `KBTU` in all three locales, while the same university is abbreviated as `ҚБТУ` in Kazakh and `КБТУ` in Russian in the timeline. The localized label around the abbreviation does change.
- **Correction and verification** Add a single locale-aware abbreviation to the copy module, or document a deliberate uniform brand spelling. Switch through EN/KZ/RU and compare the caption, signature and timeline against the owner's preferred terminology.

### CR-05 · Low · Dead and overridden styles obscure the effective layout rules

- **Location and requirement** [Legacy project/plan selectors](../src/styles.css#L90), [terminal overrides](../src/styles.css#L250), [current markup](../src/components/PortfolioSections.tsx#L22). NFR-06–07 and AGENTS maintainability conventions.
- **Evidence and impact** The stylesheet targets `.project dl`, `.project dt` and `.plans dt`; the current components emit paragraphs and lists instead. The terminal background is defined at line 257 and unconditionally replaced at 259. Older hero sizing at lines 49–52 and 106–108 serves as a fallback for the later container sizing at 119–122 and should be documented if retained. There is no observed visual failure from the dead definitions.
- **Correction and verification** Remove the selectors with no callers and merge the unconditional terminal override. Preserve useful fallback declarations. Compare the computed styles and screenshots across the recorded viewport and locale matrix, then rebuild.

### CR-06 · Low · Release and evidence documents contain outdated status claims

- **Location and requirement** [T8 release record](T8_Deployment_Release.md#L12), [T8 submission list](T8_Deployment_Release.md#L38), [T7 workflow](T7_AI_Workflow_Agentic_Review.md#L5), [T7 evidence gap](T7_AI_Workflow_Agentic_Review.md#L126). T7 evidence traceability and T8 release traceability.
- **Evidence and impact** T8 describes a one-commit repository, a missing tag and uncommitted T5–T8 files. Local history has two commits and `v1.0.0` points to the second, which tracks those files. T7 says the first response was missing. The later local dossier contains the complete response and source-writing commands. The older statements represent historical observations and are misleading as current status.
- **Correction and verification** Date the earlier state, add the current tag and SHA in T8, and update T7 to reference the recovered first response. Compare the claims with local refs, the tag tree, and the original Codex session. Preserve the separate open question of hosted artifact provenance.

## Optional improvements and residual risks

### CR-07 · Low · Give visitors a localized fallback when JavaScript cannot start

- **Location and requirement** [HTML entry](../index.html#L11), [React bootstrap](../src/main.tsx#L166). FR-02 and NFR-02–03, informed by TC-12.
- **Evidence and impact** The document body has an empty root and a module script. The existing storage fallback handles unavailable local storage, but disabled scripting or a failed JavaScript download can leave visitors with no visible explanation. This failure case is outside the current named acceptance tests.
- **Correction and verification** Add a minimal static no-script notice, with language attributes for any multilingual text. If bundle-load failure recovery is desired, use a static placeholder replaced on successful boot. Verify with scripting disabled and separately with only the generated JS blocked, then restore normal loading.

### CR-08 · Low · Give semesters stable identifiers and guard the default

- **Location and requirement** [Semester records](../src/content/portfolio.ts#L54), [initial selection and filtering](../src/components/AcademicCatalogue.tsx#L10), [project term lookup](../src/components/PortfolioSections.tsx#L27). FR-04–05, AC-04–05 and NFR-07.
- **Evidence and impact** The current arrays agree. Reordering semesters would silently change course and project associations, and removing the lone `current` status would initialize selection to `-1`, leaving no selected tab or visible panel. These cases are conditional on future data edits.
- **Correction and verification** Add stable semester IDs, derive the course/term association by ID, and explicitly choose a valid fallback tab. Verify against the current six entries and controlled reordered/no-current fixtures.

### CR-09 · Low · Record the exact deployed build for a future release

- **Location and requirement** [T8 artifact gap](T8_Deployment_Release.md#L13), [README deploy instructions](../README.md#L34), [Vite relative base](../vite.config.ts#L4). NFR-05–07 and T8 release traceability.
- **Evidence and impact** The owner-confirmed upload and Git tag describe different evidence. The documentation-only tag commit leaves the website source unchanged, but no checksum or upload manifest ties the deployed files to a build.
- **Correction and verification** Record the approved artifact hash, source SHA and upload date for a future release. Compare hashes for the local artifact and hosted files when retrieval is available.

### CR-10 · Low · Make development-server privacy rules match the documented local-file policy

- **Location and requirement** [Vite deny configuration](../vite.config.ts#L5), [Git ignore rules](../.gitignore#L14), [local-only instructor workflow](../README.md#L22). NFR-04–05.
- **Evidence and impact** The Vite deny list explicitly covers the named instructor draft plus several credential classes. Git excludes additional categories such as `.npmrc`, key files and archives. Git ignore is a repository rule and cannot express a dev-server policy. No additional secret file or live exposure was demonstrated.
- **Correction and verification** Keep private files outside the dev-served tree where practical and align the deny list with the project's local-only conventions when updating Vite. Verify against harmless fixture names using the documented development configuration and confirm production output excludes them.

## False positives and non-defects

| ID / severity | Exact evidence and criterion | Disposition, correction and verification |
| --- | --- | --- |
| FP-01 / None | `src/content/portfolio.ts:195–214,232`, `src/components/PortfolioSections.tsx:42`. AC-05 / TC-07. | **Expense Tracker has no incorrect GitHub link.** Its data has no `link` field. The OOP card owns the only GitHub project URL. The legacy `Web_Project` string was absent from current source and fresh output. Keep it link-free until the owner supplies an approved URL. |
| FP-02 / None | `src/main.tsx:17,69–78,102–104`, `index.html:2–4`. FR-02 and AC-02. | KZ is the visible label and `kk` is the Kazakh language code. Static HTML defaulting to English is intentional. No correction. Verify the switch and reload as in TC-02/03. |
| FP-03 / None | `src/content/portfolio.ts:24,106–194,256`, `src/components/AcademicCatalogue.tsx:56`, `src/main.tsx:157`. NFR-04–05 and AC-07. | The published university email is approved in T2. An optional instructor field and generic label do not disclose names. No correction. Inspect course data and fresh output after content updates. |
| FP-04 / None | `src/content/portfolio.ts:213,252`, `src/components/PortfolioSections.tsx:32–39`. NFR-04 and T7 owner decision. | Empty galleries intentionally emit no screenshots or placeholder UI. No correction. Verify after any approved gallery is configured. |
| FP-05 / None | `src/content/portfolio.ts:232,253`, `src/components/PortfolioSections.tsx:42`. FR-05 and NFR-05. | Both configured project URLs are HTTPS and open in the same browsing context. No opener issue or unsafe URL scheme was found. Verify link schemes and final destinations when an approved link changes. See CR-01 for availability. |

The owner's next step is to evaluate these findings and approve any corrections. This report records recommendations and does not characterize them as accepted.

## Student decisions and verification of the local candidate

The student approved the following scope on 4 December 2026. This section records the later implementation and supersedes the review's original pending-decision status.

| Finding | Student decision | Implemented change and observed result |
| --- | --- | --- |
| CR-01 | Accepted. Retain the approved demo URL with a clear notice. | The Smart Campus card shows the localized maintenance notice in EN, KZ and RU. Browser checks verified the exact notices and link. The endpoint still returned HTTP 200 with a maintenance title, so TC-16 remains failed. |
| CR-02 | Accepted. Upgrade to a compatible supported Vite version. | Vite 7.3.8 and esbuild 0.28.2 are locked. The clean install and production build passed on Node 22.23.5. The full npm audit reported zero known vulnerabilities in the resolved tree. [Vite support policy](https://vite.dev/releases) · [Vite advisory](https://github.com/vitejs/vite/security/advisories/GHSA-p4f5-76q4-ffq7) |
| CR-03 | Accepted. Ignore only the private transcript at its exact path. | `git check-ignore -v docs/AI_Evidence_Full.md` matched the anchored rule. The file was absent from the production inventory. |
| CR-04 | Corrected. Preserve the official abbreviation KBTU across EN, KZ and RU. | The full university name remains translated. Chrome verified KBTU in the introduction, portrait caption, About signature and timeline for every locale. |
| CR-05 | Accepted. Remove confirmed dead CSS and redundant declarations. | Removed description-list selectors with no callers and consolidated the terminal background while preserving its effective color and the headline fallback. The responsive and accessibility regressions passed. |
| CR-06 | Accepted. Bring the documentation up to date. | T4 and T7 record recovery of the first AI reply. T8 identifies the existing source tag, the historical upload, and the local candidate as separate evidence. Local HEAD and the tag remain at `f9f2a69438a99e06c0254fed8b1963e173460eb7`. |
| CR-07 | Accepted. Add a simple multilingual no-script notice. | A scripting-disabled browser displayed the three notices and verified `lang="en"`, `lang="kk"` and `lang="ru"`. |
| CR-08 | Rejected. Avoid a semester ID refactor in this release. | The catalogue component and semester records retain their existing structure. The default tab, keyboard navigation, six upcoming courses and 30 ECTS passed regression. |
| CR-09 | Approved for the final local build. | The SHA-256 fingerprint of the complete 26-file build is recorded with its reproduction method in [T8](T8_Deployment_Release.md#v101-production-artifact). The candidate was not deployed. |
| CR-10 | Accepted. Improve local development file protection. | Vite starts on loopback with strict file permissions and an expanded deny list. Seven protected requests returned 403, including harmless credential, key, archive, draft and secrets fixtures and the existing raw transcript. A normal fixture and the app entry returned 200. |

Public project links remained associated with their original cards. The Expense Tracker card was verified link-free in all three locales. The GitHub OOP destination returned HTTP 200.

### Repeat verification

- **Commands and scope.** `npm ci --offline --cache .npm-cache --no-audit --no-fund` used cached registry artifacts and passed. The separate registry command `npm audit --cache .npm-cache --json --fetch-retries=0` returned zero known vulnerabilities. `npm run build` passed with 36 modules transformed. A temporary static server served the actual build under `/portfolio/`. The development server and its harmless fixtures were temporary.
- **Original test cases TC-01–18.** 17 passed, one failed. The failure remains the external Smart Campus maintenance page. TC-14 initially could not start WebKit from the default path. The rerun used the existing WebKit cache and passed at 390 and 1440 px.
- **Change-specific checks.** The combined CR-01/04 check, CR-07 with JavaScript disabled, and CR-10 file protection check passed. The private transcript, instructor draft, legacy Expense Tracker URL and targeted credential patterns were absent from the generated output. All initial asset references were relative and resolved locally.
- **Acceptance mapping.** AC-01 passed through TC-01/13. AC-02 passed through TC-02/03/12. AC-03 passed through TC-04/05/10/14. AC-04 passed through TC-06/17. AC-05 passed its card, destination and disclaimer checks through TC-07/15, with external availability tracked separately in TC-16. AC-06 passed TC-08. AC-07 passed TC-09.
- **Responsive and accessibility evidence.** Chrome passed 18 combinations of three languages and widths of 320, 390, 768, 1051, 1280 and 1440 pixels. The checks covered page overflow, header layout, anchors, keyboard menu focus, and semester tabs. Axe reported zero violations in the three desktop locale scans. Fourteen images loaded. This verification is local and does not extend the historical hosted or manual accessibility evidence.

### Changed files and release status

- Application and styling: `index.html`, `src/components/PortfolioSections.tsx`, `src/content/copy.ts`, `src/content/portfolio.ts`, `src/styles.css`.
- Dependencies and development configuration: `package.json`, `package-lock.json`, `vite.config.ts`, `.gitignore`.
- Documentation: `README.md`, `docs/T4_Implementation.md`, `docs/T7_AI_Workflow_Agentic_Review.md`, `docs/T7_Agentic_Code_Review.md`, `docs/T8_Deployment_Release.md`.

The implementation-stage diff passed `git diff --check`. The owner subsequently approved GitHub publication as v1.0.1 while leaving the InfinityFree upload and hosted verification pending. See [T8](T8_Deployment_Release.md#v101-production-artifact) for the deployment artifact.
