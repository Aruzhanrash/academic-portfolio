# TSIS #01 — T8. Deployment, Release and Reflection

## Release record

| Item | Evidence |
| --- | --- |
| Deployment date | 4 December 2026, confirmed by the portfolio owner. |
| Public URL | [aruzhanrash.infinityfreeapp.com](https://aruzhanrash.infinityfreeapp.com) |
| Hosting and method | The owner confirmed uploading the production build through InfinityFree File Manager to `htdocs/`. The site uses relative asset paths and serves a single HTML entry point. |
| HTTPS and launch checks | The owner confirmed HTTPS and nine hosted manual passes. See [T6](T6_Testing_Security.md#hosted-manual-checks--owner-confirmed-4-december-2026). An independent tester reported a positive Safari-on-iPhone session. |
| Source repository | [Aruzhanrash/academic-portfolio](https://github.com/Aruzhanrash/academic-portfolio) |
| Verified source commit | [edee7a8f5ecb3ef1b471a458f92deade76871748](https://github.com/Aruzhanrash/academic-portfolio/commit/edee7a8f5ecb3ef1b471a458f92deade76871748), **Add academic portfolio and TSIS engineering documentation**. This is the only commit in the local history. The GitHub `main` ref returned the same SHA on recheck. |
| Release artifact and tag | The owner confirmed deploying the production build. A hosted-file checksum or deployment manifest tying those bytes to the source commit was not available. No Git tag was present. The final release tag or archive remains to be prepared. |
| Screenshots | [Local browser captures](T5_Multilingual_Accessibility.md#local-screenshot-evidence) are available. The owner reported two independent iPhone Safari captures, of the academic catalogue and mobile navigation. The original hosted screenshots were not available for inclusion here. |

## Hosting and external limitations

- The deployment is a manual upload of generated static files. Source and documentation changes do not automatically publish to InfinityFree. The portfolio requires no server application, user account or API.
- The owner confirmed the site worked over HTTPS. A separate command-line request received an empty reply, so this review did not independently verify the hosted page or its bytes through that client. The cause was not established. It does not replace the owner's browser results. Provider logging and host security headers were outside the verification.
- The [Smart Campus demo](https://smart-campus-room-av-90qp.bolt.host) returned HTTP 200 on 4 December 2026, but its HTML title was **Smart Campus Room Availability Checker Maintenance**. The demo remains unavailable for interactive use. The portfolio retains the approved URL and academic prototype disclaimer.
- The [local technical run](T6_Testing_Security.md#expected-and-actual-results) and hosted manual checks have separate totals. The latter do not include Smart Campus availability.

## Reflection draft for owner review

The first prompt asked for a full academic portfolio that could present my education and coursework in three languages. It described the visual direction and the information the site should include. The available record shows the original prompt and later working versions. I cannot use the current site as proof of what the first assistant output looked like because an unchanged copy of that output has not been recovered. The available iterations are enough to show how the project changed as the content became more specific.

One important change was turning a general academic profile into something I could explain during a short demonstration. The portfolio now presents a timeline, courses by semester, project work, volunteering, and future plans. I added photographs that I approved for publication and removed the separate bookshelf and Sudoku game after reviewing the second version. I kept those interests in the biography. The desktop links and mobile menu also changed so that a visitor could reach the sections without scrolling through the whole page.

Using an AI coding assistant made it easier to try changes and run checks. I still had to review what went into the site. For example, a GitHub link was associated with Personal Expense Tracker even though that project had not been uploaded. I corrected the information, and the link was removed. The experience showed me that an address can open successfully while still being the wrong evidence for a project. I made a similar decision with the diagrams. I reviewed the revised layout and asked to restore the earlier versions. The exported diagrams now reflect the version I chose to retain.

I separated the evidence from the claims I could make about the release. The local production build passed, and the automated checks covered language selection, metadata, responsiveness, navigation, accessibility, and storage failure. I reviewed English, Kazakh, and Russian myself. After uploading the build through File Manager, I verified the public HTTPS address and the nine manual checks. A separate person tried the site on an iPhone in Safari and reported a positive experience. That feedback is useful for the mobile layout and interactions, and a formal accessibility audit would cover additional needs.

The main issue at launch is the external Smart Campus demo. The link is present, but the external host returns a maintenance page. A future improvement is to restore the demo or choose an approved replacement and test it again. I would also keep a release record that connects each uploaded build to a Git commit and includes the final screenshots. This would make it easier to tell which version a reviewer is seeing and to verify future changes.

## Remaining submission work

1. Assemble `01_Report.pdf` from the T1–T8 documentation and evidence. Review the reflection in the owner’s own words before submission.
2. Submit the source repository link for `02_Source`. The new T5–T8 documentation and local captures are currently local. Commit and push them only after approval. Tag or archive the final release once the submission snapshot is approved.
3. Export `03_AI_Evidence.pdf` with the exact prompts, full recoverable responses and the student’s evaluation. The [T7 evidence index](T7_AI_Workflow_Agentic_Review.md) identifies six real exchanges. Keep any missing original output clearly marked.
4. Prepare `04_Demo.txt` with the public HTTPS URL, final commit identifier and the Smart Campus limitation.
5. Prepare `05_presentation.pptx`. Supply the two original iPhone Safari screenshots for the report or presentation if available.
