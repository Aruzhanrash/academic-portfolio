# TSIS #01 — T8. Deployment, Release and Reflection

## Release record

| Item | Evidence |
| --- | --- |
| Deployment date | 4 December 2026, confirmed by the portfolio owner. |
| Public URL | [aruzhanrash.infinityfreeapp.com](https://aruzhanrash.infinityfreeapp.com) |
| Hosting and method | The owner confirmed uploading the production build through InfinityFree File Manager to `htdocs/`. The site uses relative asset paths and serves a single HTML entry point. |
| HTTPS and launch checks | The owner confirmed HTTPS and nine hosted manual passes. See [T6](T6_Testing_Security.md#hosted-manual-checks--owner-confirmed-4-december-2026). An independent tester reported a positive Safari-on-iPhone session. |
| Source repository | [Aruzhanrash/academic-portfolio](https://github.com/Aruzhanrash/academic-portfolio) |
| Verified source commit | [edee7a8f5ecb3ef1b471a458f92deade76871748](https://github.com/Aruzhanrash/academic-portfolio/commit/edee7a8f5ecb3ef1b471a458f92deade76871748), **Add academic portfolio and TSIS engineering documentation**. This was the initial published source commit. |
| Existing release tag | [v1.0.0](https://github.com/Aruzhanrash/academic-portfolio/tree/v1.0.0) resolves locally to `f9f2a69438a99e06c0254fed8b1963e173460eb7`, the documentation and evidence follow-up commit. That commit did not change website source. |
| Update release | The approved fixes and regression evidence are included in the source snapshot selected for [v1.0.1](https://github.com/Aruzhanrash/academic-portfolio/tree/v1.0.1). The earlier v1.0.0 remains the historical baseline. |
| Hosted artifact provenance | The owner confirmed the initial upload. The reviewed record has no checksum tying the hosted bytes to a source commit. The v1.0.1 build below is prepared for manual upload. No v1.0.1 upload or hosted verification is recorded. |
| Screenshots | [Local browser captures](T5_Multilingual_Accessibility.md#local-screenshot-evidence) are available. The owner reported two independent iPhone Safari captures, of the academic catalogue and mobile navigation. The original hosted screenshots were not available for inclusion here. |

## Hosting and external limitations

- The deployment is a manual upload of generated static files. Source and documentation changes do not automatically publish to InfinityFree. The portfolio requires no server application, user account or API.
- The owner confirmed the site worked over HTTPS. A separate command-line request received an empty reply, so this review did not independently verify the hosted page or its bytes through that client. The cause was not established. It does not replace the owner's browser results. Provider logging and host security headers were outside the verification.
- The [Smart Campus demo](https://smart-campus-room-av-90qp.bolt.host) returned HTTP 200 on 4 December 2026, but its HTML title was **Smart Campus Room Availability Checker Maintenance**. The demo remains unavailable for interactive use. The v1.0.1 build retains the approved URL and academic prototype disclaimer and adds a maintenance notice in EN, KZ and RU.
- The [local technical run](T6_Testing_Security.md#expected-and-actual-results) and hosted manual checks have separate totals. The latter do not include Smart Campus availability.

## v1.0.1 production artifact

The v1.0.1 production build contains 26 files. The SHA-256 fingerprint below covers the entire static output. It is the SHA-256 of a UTF-8 manifest ordered by relative POSIX path, with each line containing the file SHA-256, two spaces, the relative path, and a final LF.

`b475e1d0399750589ae0d3dbf329d3d454360e1e9a62c16f3a9962beca8af7bf`

To reproduce the fingerprint from the built directory:

```python
from hashlib import sha256
from pathlib import Path

root = Path("dist")
manifest = "".join(
    f"{sha256(file.read_bytes()).hexdigest()}  {file.relative_to(root).as_posix()}\n"
    for file in sorted(root.rglob("*")) if file.is_file()
)
print(sha256(manifest.encode("utf-8")).hexdigest())
```

This fingerprint identifies the v1.0.1 deployment files. The hosted site has a separate verification status. The ZIP `academic-portfolio-v1.0.1-infinityfree.zip` puts all 26 build files at their deployment paths, with `index.html` at the archive root.

ZIP SHA-256

`2c8a2a2d90ac341bb7b1d7ae60fdd1fa35a2e681154971abe11381c2ece957c3`

## Reflection draft for owner review

The first prompt asked for a full academic portfolio that could present my education and coursework in three languages. It described the visual direction and the information the site should include. The local record includes the original prompt, first assistant response, and source-writing commands. It does not include a browser capture of that first version. The available iterations are enough to show how the project changed as the content became more specific.

One important change was turning a general academic profile into something I could explain during a short demonstration. The portfolio now presents a timeline, courses by semester, project work, volunteering, and future plans. I added photographs that I approved for publication and removed the separate bookshelf and Sudoku game after reviewing the second version. I kept those interests in the biography. The desktop links and mobile menu also changed so that a visitor could reach the sections without scrolling through the whole page.

Using an AI coding assistant made it easier to try changes and run checks. I still had to review what went into the site. For example, a GitHub link was associated with Personal Expense Tracker even though that project had not been uploaded. I corrected the information, and the link was removed. The experience showed me that an address can open successfully while still being the wrong evidence for a project. I made a similar decision with the diagrams. I reviewed the revised layout and asked to restore the earlier versions. The exported diagrams now reflect the version I chose to retain.

I separated the evidence from the claims I could make about the release. The local production build passed, and the automated checks covered language selection, metadata, responsiveness, navigation, accessibility, and storage failure. I reviewed English, Kazakh, and Russian myself. After uploading the build through File Manager, I verified the public HTTPS address and the nine manual checks. A separate person tried the site on an iPhone in Safari and reported a positive experience. That feedback is useful for the mobile layout and interactions, and a formal accessibility audit would cover additional needs.

The main issue at launch is the external Smart Campus demo. The link is present, but the external host returns a maintenance page. A future improvement is to restore the demo or choose an approved replacement and test it again. I would also keep a release record that connects each uploaded build to a Git commit and includes the final screenshots. This would make it easier to tell which version a reviewer is seeing and to verify future changes.

## Remaining submission work

1. Assemble `01_Report.pdf` from the T1–T8 documentation and evidence. Review the reflection in the owner’s own words before submission.
2. Submit the source repository link for `02_Source`. T5–T8 and the original local captures are in the existing tagged snapshot. Use the v1.0.1 source snapshot for the approved code-review corrections.
3. Export `03_AI_Evidence.pdf` with the exact prompts, full recoverable responses and the student’s evaluation. The [T7 evidence index](T7_AI_Workflow_Agentic_Review.md) identifies six real exchanges. Keep any missing original output clearly marked.
4. Prepare `04_Demo.txt` with the public HTTPS URL, final commit identifier and the Smart Campus limitation.
5. Prepare `05_presentation.pptx`. Supply the two original iPhone Safari screenshots for the report or presentation if available.
