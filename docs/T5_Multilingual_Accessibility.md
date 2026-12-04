# TSIS #01 — T5. Multilingual Experience and Accessibility

## Scope and method

On 4 December 2026, I checked the production build served locally from a static directory under the `/portfolio/` path. I reviewed the translation sources and exercised the rendered interface with headless Chrome. The corresponding test cases and results are in [T6](T6_Testing_Security.md).

## Language coverage

- The interface exposes **EN / KZ / RU**. The HTML language codes are `en`, `kk`, and `ru`.
- The source check found **51 interface keys per language** and **164 localized records** with all three language values populated. The records include shared names or terms where translation is unnecessary.
- In each locale, Chrome rendered the expected navigation labels and section headings. All six tabs displayed their expected course counts, with 35 entries across the six tabs per locale. The projects, activities and roadmap were present in all three locales.
- The document reported UTF-8 in all three modes. The title and meta description changed with the selected language. The rendered text and description contained no replacement characters or literal `undefined` values in this check.
- After selecting KZ and reloading, the page kept Kazakh content and metadata and used `kk` in the HTML. When browser storage was blocked in the test, the site opened in English and still allowed language switching.

The automated checks verified translation coverage and behavior. Separately, the owner confirmed on 4 December 2026 that she reviewed EN, KZ and RU and that all three languages passed manual checks on the public release.

## Responsive layout and accessibility

- Chrome passed 18 locale and viewport combinations at 320, 390, 768, 1051, 1280 and 1440 pixels without horizontal overflow. The compact menu appeared at mobile and tablet widths, and desktop header controls did not overlap.
- Keyboard checks verified opening and dismissing the mobile menu, focus transfer to Selected Work, and selecting Semester 6 with an arrow key. Header anchors were checked for their targets and current-section indication.
- Automated axe scans reported zero violations in the three desktop locales. The reduced-motion setting switched scrolling to `auto`. The three photos have meaningful localized alt text in the source.
- The current source uses semantic landmarks, a skip link, focus styling, linked tab panels and pressed states on the language buttons. Automated results do not cover every accessibility need or replace independent keyboard and assistive-technology testing.

## Local screenshot evidence

| Capture | What it shows |
| --- | --- |
| [Desktop, EN](evidence/desktop-en.png) | 1440 × 900, hero, photo, desktop navigation and EN selection. |
| [Tablet, KZ](evidence/tablet-kz-semester-6.png) | 768 × 900, Kazakh semester catalogue, Semester 6 and 30 ECTS. |
| [Mobile, RU](evidence/mobile-ru-menu.png) | 390 × 900, Russian compact menu open and RU selected. |

## Hosted and independent manual evidence

The owner confirmed the public [InfinityFree release](https://aruzhanrash.infinityfreeapp.com), HTTPS, translation review and the hosted manual pass. She also relayed that an independent tester used Safari on an iPhone and reported that everything worked well. The two reported iPhone screenshots show the academic catalogue and mobile navigation. Their original files were not available in the evidence reviewed here, and the Chrome screenshots above are from local testing. The tester did not report a formal assistive-technology audit.
