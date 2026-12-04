# TSIS #01 — T2. Content, Privacy and Ethics

This review uses the current source, English, Kazakh and Russian copy, local images, README, AGENTS, T1, and the available development conversation. It describes the local portfolio. The owner’s publication confirmations are recorded in section 5. Public hosting behavior and external account ownership were not verified.

## 1. Content inventory

| Area | English | Kazakh | Russian | Content and source |
| --- | --- | --- | --- | --- |
| Header | Home · About · Education · Skills · Projects · Activities · Future Plans · Contact | Басты бет · Мен туралы · Білім · Дағдылар · Жобалар · Іс-шаралар · Алдағы жоспарлар · Байланыс | Главная · Обо мне · Образование · Навыки · Проекты · Активности · Планы · Контакты | Translated navigation, menu, skip link and language controls in `copy.ts`. EN / KZ / RU are shared labels. |
| Home | Information Systems | Ақпараттық жүйелер | Информационные системы | Introduction, name, KBTU, study year, city and owner-supplied portrait. The photo has alt text in each language. |
| About | About Me | Мен туралы | Обо мне | Biography, academic interests, reading and Sudoku. |
| Education | Academic Timeline | Оқу жолым | Учебный путь | Previous school, KBTU, program and study dates from owner-supplied information. |
| Education | Academic Edit | Пәндер каталогы | Каталог дисциплин | Six semester tabs. Course names, descriptions and statuses are translated. Course codes and ECTS values are shared. |
| Skills | Technical Skills | Техникалық дағдылар | Технические навыки | Localized study areas and skill descriptions. Technology names and logos are shared. |
| Projects | Selected Work | Таңдаулы жұмыстар | Избранные работы | Localized descriptions of Personal Expense Tracker, OOP Final Project, and Smart Campus. GitHub and demo button labels are translated. The two configured screenshot galleries are empty. |
| Activities | Beyond Academics | Оқудан тыс | Вне учёбы | Theatre volunteering, concert volunteering, and independent learning. Both photos have localized alt text. |
| Plans | What’s Next? | Алда не бар? | Что дальше? | Future study and career interests and six learning areas. The roadmap is separate from current skills. |
| Contact | Let’s Connect. | Хабарласайық. | Давайте общаться. | The same university email appears in all languages. Contact copy, privacy statement and back-to-top link are translated. |

Section labels, interface text and page metadata live in `src/content/copy.ts`. Editable records and photo descriptions live in `src/content/portfolio.ts`. The page updates its title, description and HTML language when the visitor switches languages. The Kazakh button shows KZ and the HTML language uses `kk`.

## 2. Data classification

Here, **public** means intended for display or already present in the local build. Items marked conditional still need a publication decision.

| Class | Information | Reason |
| --- | --- | --- |
| Public | Name, broad location, university, year, degree and previous school | These describe my academic background. The combination makes me identifiable. |
| Public | Course names and codes, semester status, planned credits, skills, project summaries and future plans | These show academic progress and interests without exposing personal academic records. |
| Public | University email | It provides a direct contact route. Publishing it makes it visible to visitors and automated scanners. |
| Public | Portrait and two volunteering photos | The owner approved publication of all three. Photographer rights and any applicable third-party permissions are separate checks. |
| Public | OOP Final Project and Smart Campus links | The owner approved both public links. Their destinations still need a launch check. |
| Private | Draft instructor names, unpublished original files, permission records and account credentials | Keep these outside the public build and release archive. Instructor drafts are ignored in source control and blocked by the local dev configuration. |
| Omitted | Grades, GPA, student ID, private schedules, home address, personal phone and personal email | They are unnecessary for the portfolio and increase exposure. |
| Omitted | Project screenshots and visitor contact-form submissions | The current galleries are empty. The site has no contact form. Visitors can choose to email me through their own email service. |

## 3. Privacy and ethical risk assessment

Likelihood and impact are qualitative estimates for a future public release.

| Risk | Likelihood | Impact | Mitigation |
| --- | --- | --- | --- |
| Personal information exposure | High | Medium | Review the combined effect of my name, school, university, location and portrait before publishing. |
| University email exposure | High | Medium | The owner approved publication. Use university spam controls and treat unsolicited requests cautiously. |
| Personal photograph reuse | Medium | Medium | The owner approved publication. Check photographer rights and visible background details. Use the local copy with source metadata removed. |
| Third-party photographs and consent | Medium | High | Check the volunteering images for identifiable people, badges, artwork and other identifying details. Obtain applicable permission or withhold the image until resolved. |
| Academic information exposure | Low | High | Review the release files for private records and instructor drafts. Publish general course information only. |
| External project links | Medium | Medium | Confirm that each link matches the described project and is intended to be public. Review the final destinations and demo data. |
| Copyright and intellectual property | Medium | Medium | Preserve license notices, check photo ownership and embedded artwork, and confirm rights before adding project screenshots. |
| Oversharing | Medium | High | Review photos and copy together for details that reveal routines, account information or private places. Keep only details needed for the portfolio. |
| False claims or bias in AI-generated text | Medium | Medium | Compare all versions with my actual studies and contributions. Check translations for misleading wording, stereotypes and inflated claims. |
| Account security | Medium | High | Keep hosting, GitHub and email credentials out of source, prompts and release files. Use strong unique passwords and multi-factor authentication where available. |
| Browser local storage | Low | Low | Store only the language code. Keep the page functional when storage is unavailable. The privacy statement explains the stored preference. |

## 4. Asset and source inventory

| Asset | Verified source or attribution | Ownership and permission status |
| --- | --- | --- |
| Personal portrait | Owner-supplied `portfolio-photos.zip`, saved as `src/assets/photos/rashit-aruzhan.webp`. | The photo shows the portfolio owner. The owner approved publication. Photographer, copyright holder and license are unconfirmed. |
| Theatre volunteering photograph | Same owner-supplied archive, saved as `src/assets/activities/theatre-volunteering.webp`. | The owner approved publication. Photographer, copyright holder and license are unconfirmed. Check the person in the image and any identifiable posters or artwork. |
| Concert volunteering photograph | Same owner-supplied archive, saved as `src/assets/activities/concert-volunteering.webp`. | The owner approved publication. Photographer, copyright holder and license are unconfirmed. Check the people, badges and artwork in the frame. |
| Technology logos | Local SVGs in `public/icons/`. README identifies Devicon v2.17.0. The included MIT notice credits konpa. | The MIT notice applies to the distributed icon assets. Product names and marks belong to their respective owners. |
| Icons and favicon | Terminal and education line art in `src/components/Icon.tsx`. Favicon in `public/favicon.svg`. | README identifies the line art as project artwork. A separate license or rights statement for the project artwork and favicon was not found. |
| Fonts | Roboto Condensed Variable bundled through Fontsource. The installed license credits Google Inc. and states SIL Open Font License 1.1. | The license is verifiable in the installed package. Retain its notice with distribution as required by the license. |
| Project descriptions | Localized copy in `src/content/portfolio.ts`, based on owner-supplied academic project details and AI-assisted editing. | The owner approved publishing the OOP and Smart Campus descriptions. Keep team contributions clearly attributed. A separate license for the descriptions was not found. |
| External links | The source contains the OOP Final Project GitHub link and the Smart Campus Bolt demo link. Personal Expense Tracker has no GitHub link because it has not been uploaded. | The owner approved the OOP and Smart Campus public links. External account control was not independently verified. A previous audit reached a maintenance page for Smart Campus. |

I checked the three local WebP files. Their metadata showed no EXIF, XMP or IPTC blocks. That check does not establish ownership or permission and does not remove identifying details visible in the images.

## 5. Consent and publication permissions

The portfolio owner confirmed permission to publish her name, portrait, university, education details, city and university email. She approved public use of all three supplied photos, including both volunteering photographs. She also approved publishing descriptions and public links for the OOP and Smart Campus team projects.

Photographer names, copyright holders, photo licenses and separate written consent records are unconfirmed. Check photographer rights, any applicable consent for identifiable third parties, and rights for visible artwork or badge material before launch.

- Keep draft instructor names private. If any are proposed for publication later, obtain approval before adding them.
- If screenshots are added later, confirm that the source is authentic and authorized and that account details, credentials and private records are absent.

## 6. Privacy statement review

The current statement says that this is an educational portfolio containing selected information about my studies, interests and projects. It also says the site does not request personal information from visitors or use a contact form. All three language versions make those same claims, and they match the local implementation.

The source has a `mailto:` link that opens the visitor’s email client. The website itself does not submit a form or send the email. The code reads and writes `portfolio-language` in browser local storage with one value from `en`, `kk` or `ru`. I found no application code that sends that value to a server, and no analytics, tracking code, login or custom backend in the reviewed source. All three versions now explain that the language preference is saved locally in the browser and that external websites linked from the portfolio follow their own privacy practices. Hosting logs and external services were outside this local review.

## 7. Ethical use of AI

I used an AI coding assistant to develop and refine the portfolio, including layout, translations, accessibility and browser checks. My project details and supplied photographs were the basis for the site. The portfolio owner is responsible for correcting translations, checking academic claims, representing team contributions fairly and deciding what may be published. The available conversation records requests and implementation reports. It does not establish third-party consent.

## 8. Remaining checks before publication

- Check photographer rights and any applicable third-party permissions before launch.
- Review all three languages for accuracy and appropriate public detail. Check release files for instructor drafts, credentials, private records and original media.
- Confirm that required license notices accompany the distributed assets. Review the hosted privacy statement against actual storage, host practices and external links.
- On the public HTTPS release, check the email link, project destinations and local assets. Record the outcome of the Smart Campus demo check.
