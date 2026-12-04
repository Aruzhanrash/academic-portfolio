import type { Copy, Language } from '../content/copy'
import { activities } from '../content/portfolio'
import { Icon } from './Icon'

export function Interests({ text, language }: { text: Copy; language: Language }) {
  return <section className="paper interests" id="interests" tabIndex={-1} aria-labelledby="interests-title">
    <div className="section-lead"><div><h2 id="interests-title">{text.beyond}</h2><p>{text.beyondIntro}</p></div></div>
    <div className="activity-grid">
      {activities.map(activity => <article key={activity.icon}>
        <div className={'image' in activity ? 'activity-media' : 'activity-media activity-media-icon'}>
          {'image' in activity
            ? <img src={activity.image.src} width={activity.image.width} height={activity.image.height} alt={activity.image.alt[language]} loading="lazy" decoding="async" />
            : <Icon name={activity.icon} />}
        </div>
        <h3>{activity.title[language]}</h3>
        <p>{activity.description[language]}</p>
      </article>)}
    </div>
  </section>
}
