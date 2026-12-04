# TSIS #01 — T6. Testing, Traceability and Security

## Test environment

4 December 2026. Node.js 22.23.5 and Vite 5.4.21. The generated `dist/` was served through a local HTTP server at `/portfolio/`. Most browser tests used headless Chrome with Playwright. The cross-engine smoke test used Playwright WebKit 27.2 (build 2388). External links were checked independently. See [T5 and screenshot evidence](T5_Multilingual_Accessibility.md#local-screenshot-evidence).

## Acceptance criteria traceability

| T1 criterion | Tests | Result |
| --- | --- | --- |
| AC-01 — introduction, portrait, KBTU program and previous school | TC-01, TC-13 | PASS |
| AC-02 — KZ retained on reload, localized metadata and HTML language code | TC-02, TC-03 | PASS |
| AC-03 — mobile keyboard navigation to Projects closes menu, moves focus and marks section current | TC-04, TC-05, TC-10 | PASS |
| AC-04 — Semester 5 default, Semester 6 upcoming with six courses and 30 ECTS, no private academic data | TC-06, TC-17 | PASS |
| AC-05 — three project descriptions, OOP and Smart Campus links, prototype description | TC-07 | PASS for card content and link targets. External demo availability is tracked separately in TC-16. |
| AC-06 — two volunteering entries, independent learning and future roadmap | TC-08 | PASS |
| AC-07 — university email link and privacy statement | TC-09 | PASS |

## Expected and actual results

Local and external technical run: **18 executed, 17 passed, 1 failed**. The nine hosted manual passes below are a separate set.

| Test | Expected | Actual | Status |
| --- | --- | --- | --- |
| TC-01 — Home and education | Intro, portrait, school and KBTU Information Systems are present. | All four were present, and the portrait loaded. | PASS |
| TC-02 — Translation, metadata and encoding | Three locales render their navigation, headings, course text, UTF-8 and metadata. | Verified EN/KZ/RU navigation, headings, `lang`, titles, descriptions and 35 course entries per locale. No replacement glyphs or literal `undefined` in checked text. Source: 51 keys per locale and 164 complete localized records. | PASS |
| TC-03 — Language persistence | KZ survives reload as `kk` and keeps Kazakh metadata. | Stored code, HTML language, title and description matched after reload. | PASS |
| TC-04 — Navigation | Each header link targets its section, updates the current marker and retains the sticky header. | All eight passed. | PASS |
| TC-05 — Mobile keyboard | Enter opens the menu, Escape restores focus, and Projects closes the menu and receives focus and current state. | All four behaviors observed at 390 px. | PASS |
| TC-06 — Semester states | Start on Semester 5, then show the upcoming six 5-ECTS courses, total 30, through keyboard navigation. | ArrowRight opened Semester 6 with the expected count, credits and status. No instructor label in the panel. | PASS |
| TC-07 — Project content | Three cards, approved OOP and Smart Campus URLs and the prototype description. | All present. Expense Tracker has no outgoing project link. | PASS |
| TC-08 — Activities and plans | Two volunteering photos, independent learning and six roadmap groups. | All present in their separate sections. | PASS |
| TC-09 — Contact and privacy | Correct university `mailto:` link, language-storage and external-site disclosures, and no form. | Link, both disclosures and absence of a form confirmed. No email sent. | PASS |
| TC-10 — Responsive layout | No horizontal overflow or desktop header overlap. Compact menu at small widths. | Passed at six widths from 320 to 1440 px in each locale. | PASS |
| TC-11 — Accessibility and motion | Automated scans report no violations. Reduced motion disables smooth scrolling. | Axe returned zero violations in three desktop locale scans. Scroll style switched to `auto` under reduced motion. | PASS |
| TC-12 — Graceful failure | With local storage reads and writes blocked, the page falls back to English and still switches languages. | The simulated storage error was handled. English loaded and KZ remained selectable. | PASS |
| TC-13 — Images and runtime | Local images load, photos have alt text, and Chrome reports no runtime or HTTP errors. | All 14 images loaded. The three photos had alt text. No runtime or HTTP errors were observed. | PASS |
| TC-14 — Browser compatibility | A second browser engine can switch to KZ, use mobile navigation, display Semester 6 and fit a 390 px viewport. | WebKit passed KZ language and metadata, mobile menu navigation, Semester 6, desktop navigation and layout at 390 and 1440 px. | PASS |
| TC-15 — OOP link availability | GitHub endpoint responds successfully. | GitHub returned HTTP 200 for the repository endpoint. | PASS |
| TC-16 — Smart Campus demo availability | The external link opens the usable demo. | The destination returned a maintenance page. On 4 December, the recheck returned HTTP 200 with a maintenance-page title. Demo interaction could not be tested. | FAIL |
| TC-17 — Secrets and private source | The instructor draft is ignored and absent from the bundle. Reviewed paths contain no common credential matches. | Checked 49 tracked paths plus the built JavaScript bundle. No instructor-name or credential-pattern matches after refining the URL pattern. No `.local` files in `dist/`. | PASS |
| TC-18 — Static build | Type check and build finish successfully with relative asset URLs. | Exit 0, 40 modules transformed, Vite build reported 726 ms. Built JavaScript uses a relative URL in `dist/index.html`. | PASS |

## Defects, corrections and limits

- **Current external defect:** Smart Campus still serves a maintenance page. The portfolio displays the approved link correctly. The external demo needs restoration or an approved replacement and a retest.
- **Prior fixes reused as evidence:** A previous browser run found headline overflow at 320 px and a mismatched accessible name on the home link. Those were corrected in prior iterations. A later header overlap at 1051 px was fixed by tightening intermediate desktop spacing. This run found no responsive overflow or axe violation.
- **Prior link and privacy correction:** T2 removed the wrong Expense Tracker URL and updated all three privacy statements. TC-07 and TC-09 verified the resulting behavior.
- The first WebKit attempt could not launch because the browser download was still in progress. After installation, the compatibility retest passed. No application defect was involved.
- The initial credential regex matched punctuation across a minified URL string. A narrower credential-URL pattern resolved the false positive. This was a test correction, and no website files were changed.

## Security and release checks

- Reviewed public data and outbound links against T2. The site uses a university email link and stores only the locale code in browser local storage. The source review found no contact form, account system, analytics integration or explicit API submission. Third-party services and the hosting platform can have their own practices.
- Checked ignore rules with sample environment, private-key, archive and build paths plus the actual instructor draft. Targeted scanning is evidence for the tested patterns and does not establish that all possible secrets are absent.
- The owner confirmed HTTPS and the hosted manual checks listed below. Host security headers and provider logging were outside those checks.

## Hosted manual checks — owner-confirmed, 4 December 2026

The owner reported these checks on the [public portfolio](https://aruzhanrash.infinityfreeapp.com). They are separate from the local automated results.

| ID | Expected result | Actual result reported by the owner | Status |
| --- | --- | --- | --- |
| HM-01 | Public site opens over HTTPS | HTTPS confirmed | PASS |
| HM-02 | English content works | EN verified | PASS |
| HM-03 | Kazakh content works | KZ verified | PASS |
| HM-04 | Russian content works | RU verified | PASS |
| HM-05 | Site images load | Images loaded | PASS |
| HM-06 | Navigation reaches sections | Navigation worked | PASS |
| HM-07 | Semester tabs switch | Tabs worked | PASS |
| HM-08 | GitHub project link opens | GitHub link worked | PASS |
| HM-09 | Contact email link works | Contact link worked | PASS |

The owner reviewed the three translations. She also reported a separate independent Safari-on-iPhone session with a positive overall result. The reported screenshots show the academic catalogue and mobile navigation. Original screenshot files, iPhone model, Safari version and a step-by-step test record were not available for review. This session is recorded as qualitative evidence outside the nine manual checks. Smart Campus availability is tracked separately in TC-16.

## v1.0.1 release verification

The final ZIP was prepared from a fresh clean install and production build using Vite 7.3.8. The 26-file output matched the previously tested content fingerprint. The ZIP inventory and each extracted file matched the generated production directory. The npm registry audit reported zero known vulnerabilities. Targeted scans found no credential patterns, private transcript, instructor draft, or obsolete Expense Tracker link in the build. [Deployment artifact](T8_Deployment_Release.md#v101-production-artifact)

The final browser rerun passed all 16 checks, including TC-01 through TC-14 and two review-specific checks for localized maintenance copy, KBTU branding, and the multilingual no-script notice. Chrome passed all 18 locale and viewport combinations and the three desktop axe scans. WebKit passed its desktop and mobile checks. The development server returned HTTP 403 for all seven protected paths and HTTP 200 for the normal controls. [Final browser results](evidence/v1.0.1-browser-regression.json)

The original 18-case acceptance suite remains **17 passed, one failed**. TC-16 is the external Smart Campus maintenance page observed during candidate verification. This release was prepared locally for InfinityFree. Hosted v1.0.1 checks are pending the owner's upload.
