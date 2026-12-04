import type { Copy, Language } from '../content/copy'
import { plans, portfolio, semesters, technicalSkills } from '../content/portfolio'
import { Icon } from './Icon'

type Props = { text: Copy; language: Language }

export function TechnicalSkills({ text, language }: Props) {
  return <section className="paper technical" id="skills" tabIndex={-1} aria-labelledby="skills-title">
    <div className="section-lead"><div><h2 id="skills-title">{text.technical}</h2><p>{text.technicalIntro}</p></div></div>
    <div className="skill-grid">
      {technicalSkills.map(group => <div key={group.title.en}>
        <h3>{group.title[language]}</h3>
        <ul>{group.items.map(item => <li key={item.label.en}>
          {item.icon && <img src={import.meta.env.BASE_URL + 'icons/' + item.icon + '.svg'} alt="" width="20" height="20" loading="lazy" />}
          {item.label[language]}
        </li>)}</ul>
      </div>)}
    </div>
  </section>
}

export function SelectedWork({ text, language }: Props) {
  return <section className="paper work" id="work" tabIndex={-1} aria-labelledby="work-title">
    <div className="work-title"><h2 id="work-title">{text.work}</h2><p>{text.workIntro}</p></div>
    <div className="work-content">
      {portfolio.projects.map((project, index) => <article key={project.id} className="project">
        <p className="eyebrow">{text.project} {String(index + 1).padStart(2, '0')} · {project.category[language]} · {semesters[project.semester - 1].term[language]}</p>
        <h3>{project.title[language]}</h3>
        {project.type && <p className="project-type">{project.type[language]}</p>}
        <p>{project.description[language]}</p>
        {project.terminal && <div className="terminal-visual"><Icon name="terminal" /></div>}
        {project.gallery && project.gallery.length > 0 &&
          <ul className="project-gallery" aria-label={text.gallery}>
            {project.gallery.map(image => <li key={image.src}>
              <a href={image.src} aria-label={text.openScreenshot + ' · ' + image.alt[language]}>
                <img src={image.src} alt={image.alt[language]} width={image.width} height={image.height} loading="lazy" decoding="async" />
              </a>
            </li>)}
          </ul>}
        <ul className="project-details">{project.details.map(detail => <li key={detail.en}>{detail[language]}</li>)}</ul>
        {project.technologies && <p className="project-tech">{project.technologies.join(' · ')}</p>}
        {project.link?.status === 'maintenance' && <p className="project-notice">{text.maintenance}</p>}
        {project.link && <a className="text-link" href={project.link.url}>{text[project.link.kind]}</a>}
      </article>)}
    </div>
  </section>
}

export function FuturePlans({ text, language }: Props) {
  return <section className="paper plans" id="plans" tabIndex={-1} aria-labelledby="plans-title">
    <h2 id="plans-title">{text.plans}</h2>
    <div className="plans-intro">{plans.introduction.map(paragraph => <p key={paragraph.en}>{paragraph[language]}</p>)}</div>
    <h3>{text.roadmap}</h3>
    <div className="roadmap-grid">
      {plans.roadmap.map(group => <div key={group.title.en}>
        <h4>{group.title[language]}</h4>
        <ul>{group.items.map(item => <li key={item.en}>{item[language]}</li>)}</ul>
      </div>)}
    </div>
  </section>
}
