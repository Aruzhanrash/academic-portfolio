# TSIS #01 — T7. AI-Assisted Development and Agentic Review

## Workflow and evidence

The portfolio was developed with Codex in the shared workspace. The owner provided requirements, source context, supplied images and follow-up decisions. Codex inspected and edited the project, ran the build and browser checks, and prepared documentation. The local Codex session records identify the original 317-line implementation prompt and full first assistant response. The raw recovery includes 22 final answers and one interrupted exchange. The raw transcript is local and ignored by Git.

The following entries quote real user messages and excerpts of the available assistant responses. They are an index for the AI evidence package. Use the recovered local transcript as the verbatim source for the permission-reviewed submission PDF.

### AI-01 — Handle unavailable screenshot originals

**Exact prompt**

> I attached the project screenshots directly to the chat, not as a ZIP archive. Please check whether you can access and save the attached images as local project assets. If you cannot access the original image files, continue with all other requested changes and let me know which screenshots I need to provide separately.

**Response excerpt**

> I rechecked the chat attachments and workspace. The three screenshots are visible in chat, but their original image files aren’t accessible to save as local assets.

**Outcome.** The site retained the real photos and project descriptions. Empty galleries render no placeholder. The owner later requested that Selected Work stay as it appeared.

### AI-02 — Add the supplied project URL

**Exact prompt**

> ой это [https://github.com/ka1akat/Web_Project.git](https://github.com/ka1akat/Web_Project.git)

**Response excerpt**

> Добавила кнопку **View on GitHub** в карточку **Personal Expense Tracker**. Она открывает [репозиторий Web_Project](https://github.com/ka1akat/Web_Project).

**Outcome.** The URL association was later corrected. The owner confirmed that Personal Expense Tracker had not been uploaded, and the button was removed in T2. See TC-07 in [T6](T6_Testing_Security.md).

### AI-03 — Review against the assignment

**Exact prompt**

> проверь наш сайт на критерий этого файла

**Response excerpt**

> **Портфолио в основном соответствует требованиям к содержанию, но TSIS #01 пока не готов к сдаче.** Главные пробелы — публикация на InfinityFree, история коммитов и комплект доказательств разработки и тестирования.

**Outcome.** The review used the supplied TSIS brief. The owner then requested separate T1–T8 work. The Git and deployment gaps identified at that stage have since been addressed.

### AI-04 — Reverse a rejected diagram revision

**Exact prompt**

> Undo the latest visual refinement of the T3 diagrams.
>
> Restore all five diagrams to their original versions from before the visual refinement, including the original PlantUML sources and rendered SVG files.
>
> Keep the original T3 documentation.
>
> Do not modify the website or any T1 and T2 files. Do not introduce any further design changes.
>
> Confirm that the original diagrams have been restored.

**Response excerpt**

> All five [T3 diagrams](diagrams) are back to their pre-refinement versions. I restored the four changed PlantUML sources, regenerated their SVGs, and verified that all five SVGs match the original dimensions. The use-case diagram was already in its original form.

The link in this excerpt was made repository-relative for publication.

**Outcome.** The owner rejected the refined versions and kept the original diagrams. The reason for preferring the originals was not stated.

### AI-05 — Approve publication and verify GitHub

**Exact prompt**

> I confirm that I have the rights and applicable permissions to publish all three photographs in the public GitHub repository.
>
> Proceed with git push -u origin main.
>
> Verify the remote repository, uploaded files and commit ID. Report the actual result. Do not start T5 or deploy to InfinityFree yet.

**Response excerpt**

> Verified that the remote commit matches the reviewed **49-file** tree, including T1–T4, all five PlantUML sources and SVGs, and the portfolio source and assets. Local `main` is in sync with `origin/main`.

**Outcome.** The owner supplied the photograph-rights confirmation requested before the push. GitHub’s `main` was verified against the actual local commit.

### AI-06 — Test the multilingual site and record evidence

**Exact prompt**

> Complete T5 and T6 according to the TSIS #01 requirements.
>
> T5: Verify complete EN/KZ/RU translations, navigation, metadata, UTF-8, language persistence, responsive layouts and accessibility.
>
> T6: Map every acceptance criterion from T1 to tests. Execute at least 12 tests covering navigation, languages, responsiveness, links, accessibility, browser compatibility, error handling and security. Reuse T5 test results where applicable.
>
> Record expected and actual results, PASS/FAIL status, defects and corrections. Save authentic screenshot evidence.
>
> Check graceful failure, privacy, secrets and production build.
>
> Mark independent human testing, owner translation review, HTTPS and hosted tests as pending unless actually completed.
>
> Create separate documents:
>
> - docs/T5_Multilingual_Accessibility.md
> - docs/T6_Testing_Security.md
>
> Fix only confirmed defects. Do not redesign the website, repeat T1–T4, fabricate evidence, commit, push or deploy.
>
> Minimize token usage. Return only a concise summary, test counts, file paths and remaining issues. Do not print full documents.

**Response excerpt**

> **18 tests executed: 17 passed, 1 failed.** The production build passed. Chrome coverage included all three languages at six viewport widths, and the WebKit compatibility check passed. The sole failure was the external Smart Campus demo, which returned a maintenance page.

**Outcome.** Test results, traceability and three local screenshots are recorded in [T5](T5_Multilingual_Accessibility.md) and [T6](T6_Testing_Security.md). The owner later confirmed the separate manual launch checks.

## Agentic review and evidence for decisions

Codex checked scope and requirements against T1 and T2, inspected the current source and privacy boundaries, and reviewed the existing browser and build evidence. Earlier review findings include the narrow-screen headline overflow, the home-link accessible-name mismatch and the 1051 px header overlap. The fixes were followed by passing responsive and axe checks recorded in T6. The public demo remains a separate external dependency. The repository preparation review found no targeted credential patterns or instructor names in the checked public files and built bundle. The owner independently reviewed translations and confirmed the hosted checks. Those checks do not imply an independent code or security review.

| Decision | AI contribution and evidence |
| --- | --- |
| Accepted — keep unavailable screenshot slots out of the interface | Codex retained descriptions and hid empty galleries. The owner’s later direction explicitly kept Selected Work as it appeared. `SelectedWork` renders a gallery only when it contains images. |
| Accepted — use repository-relative documentation links | The AI publishing plan included reviewing staged files before committing. The owner requested this check and approved the reviewed snapshot. The pre-commit review found 12 resolving repository-relative links, and the approved snapshot was pushed in AI-05. |
| Accepted — keep automation and manual evidence separate | Codex reported verified local results and left manual and hosted checks pending. The owner later supplied those results and requested that they be reported separately. T5 and T6 preserve the distinction. |
| Corrected — Expense Tracker GitHub link | The assistant initially added the supplied URL to the wrong project context. The owner clarified that the project was unpublished. T2 removed the link, and TC-07 confirmed it was absent. |
| Rejected — refined diagram layout | The assistant produced refined T3 diagrams. The owner explicitly requested a rollback, and the original PlantUML and SVG versions were restored. No reason for rejection was supplied. |

**Submission evidence.** The first AI response and original brief have been recovered. Assemble `03_AI_Evidence.pdf` from the permission-reviewed transcript and include the student’s evaluation. The [agentic code review](T7_Agentic_Code_Review.md) records the student’s implementation decisions and verification evidence.
