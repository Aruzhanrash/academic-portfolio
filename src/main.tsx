import { StrictMode, useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { copy, languages, type Language } from './content/copy'
import { portfolio } from './content/portfolio'
import { AcademicCatalogue } from './components/AcademicCatalogue'
import { FuturePlans, SelectedWork, TechnicalSkills } from './components/PortfolioSections'
import { Interests } from './components/Interests'
import { Icon } from './components/Icon'
import { useSectionReveal } from './useSectionReveal'
import '@fontsource-variable/roboto-condensed'
import './styles.css'

const navigation = [
  ['top', 'home'], ['about', 'navAbout'], ['academic-edit', 'navEducation'],
  ['skills', 'navSkills'], ['work', 'navProjects'], ['interests', 'navActivities'],
  ['plans', 'navPlans'], ['contact', 'contact'],
] as const
type Section = typeof navigation[number][0]
const languageLabels = { en: 'EN', kk: 'KZ', ru: 'RU' }

const preferenceKey = 'portfolio-language'

function initialLanguage(): Language {
  try {
    const saved = localStorage.getItem(preferenceKey)
    return languages.find(language => language === saved) ?? 'en'
  } catch {
    return 'en'
  }
}

function App() {
  const [language, setLanguage] = useState(initialLanguage)
  const [dark, setDark] = useState(() => document.documentElement.dataset.theme === 'dark')
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState<Section>('top')
  const menuButton = useRef<HTMLButtonElement>(null)
  const masthead = useRef<HTMLElement>(null)
  const main = useRef<HTMLElement>(null)
  const scrollProgress = useRef<HTMLDivElement>(null)
  const text = copy[language]
  useSectionReveal(main)

  function toggleTheme() {
    const theme = dark ? 'light' : 'dark'
    document.documentElement.dataset.theme = theme
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '#192D49' : '#101b2c')
    setDark(!dark)
    try {
      localStorage.setItem('portfolio-theme', theme)
    } catch {
      // The theme still changes for the current page.
    }
  }

  useEffect(() => {
    const targets = navigation.map(([id]) => [id, document.getElementById(id)!] as const)
    const scroller = document.scrollingElement ?? document.documentElement
    let frame = 0

    function updateScroll() {
      frame = 0
      const scrollRange = scroller.scrollHeight - scroller.clientHeight
      const scrollPosition = scroller.scrollTop
      const progress = scrollRange > 0 ? Math.min(1, Math.max(0, scrollPosition / scrollRange)) : 0
      const marker = (masthead.current?.getBoundingClientRect().bottom ?? 0) + 24
      let section: Section = 'top'
      for (const [id, element] of targets) {
        if (element.getBoundingClientRect().top <= marker) section = id
      }
      if (scrollProgress.current) scrollProgress.current.style.transform = `scaleX(${progress})`
      setActiveSection(scrollPosition >= scrollRange - 2 ? 'contact' : section)
    }

    function scheduleUpdate() {
      if (!frame) frame = requestAnimationFrame(updateScroll)
    }

    const resizeObserver = typeof ResizeObserver === 'function' ? new ResizeObserver(scheduleUpdate) : undefined
    resizeObserver?.observe(document.documentElement)
    scheduleUpdate()
    window.addEventListener('scroll', scheduleUpdate, { passive: true })
    window.addEventListener('resize', scheduleUpdate)
    window.addEventListener('hashchange', scheduleUpdate)
    return () => {
      resizeObserver?.disconnect()
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', scheduleUpdate)
      window.removeEventListener('resize', scheduleUpdate)
      window.removeEventListener('hashchange', scheduleUpdate)
    }
  }, [language])

  useEffect(() => {
    document.documentElement.lang = language
    document.title = text.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', text.meta)
    try {
      localStorage.setItem(preferenceKey, language)
    } catch {
      // Language can still be changed when browser storage is unavailable.
    }
  }, [language, text])

  return <>
    <div className="scroll-progress" ref={scrollProgress} aria-hidden="true" />
    <a className="skip-link" href="#main">{text.skip}</a>
    <div className="site-shell" id="top" tabIndex={-1}>
      <header className="masthead" ref={masthead}>
        <a className="wordmark" href="#top" aria-label={text.name + '. · ' + text.home}>{text.name}<span aria-hidden="true">.</span></a>
        <nav aria-label={text.navigation} className="navigation" onKeyDown={event => {
          if (event.key === 'Escape' && menuOpen && menuButton.current?.offsetWidth) {
            setMenuOpen(false)
            menuButton.current.focus()
          }
        }}>
          <button className="nav-toggle" type="button" ref={menuButton} aria-expanded={menuOpen}
            aria-controls="header-links" onClick={() => setMenuOpen(open => !open)}>{text.sections}</button>
          <ul id="header-links" data-open={menuOpen}>
            {navigation.map(([id, label]) => <li key={id}>
              <a href={'#' + id} aria-current={activeSection === id ? 'location' : undefined} onClick={() => {
                setMenuOpen(false)
                document.getElementById(id)?.focus({ preventScroll: true })
              }}>{text[label]}</a>
            </li>)}
          </ul>
        </nav>
        <div className="header-preferences">
          <div className="languages flex items-center" role="group" aria-label={text.language}>
            {languages.map(option => <button type="button" key={option} lang={option} aria-pressed={language === option} onClick={() => setLanguage(option)}>{languageLabels[option]}</button>)}
          </div>
          <button className="theme-toggle" type="button" aria-label={text.darkMode} aria-pressed={dark} onClick={toggleTheme}>
            <Icon name={dark ? 'sun' : 'moon'} />
          </button>
        </div>
      </header>

      <main id="main" ref={main} tabIndex={-1}>
        <section className="hero paper" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow hero-kicker"><span aria-hidden="true" />{text.edition}</p>
            <h1 id="hero-title">{text.heading.split('|').map(line => <span key={line}>{line}</span>)}</h1>
            <p className="student">{text.student}</p>
            <p className="hero-intro">{portfolio.introduction[language]}</p>
            <a className="hero-link" href="#about">{text.explore}</a>
          </div>
          <figure className="portrait">
            <img src={portfolio.portrait.src} width={portfolio.portrait.width} height={portfolio.portrait.height} alt={portfolio.portrait.alt[language]} fetchPriority="high" />
            <figcaption><span>KBTU</span><span>{text.location}</span></figcaption>
          </figure>
          <div className="hero-facts">
            <span>{text.university}</span><span>{text.year}</span><span>{text.location}</span>
          </div>
        </section>

        <div className="feature-spread">
          <section className="paper about" id="about" tabIndex={-1} aria-labelledby="about-title">
            <div className="section-marker" aria-hidden="true">✳</div>
            <h2 id="about-title">{text.aboutTitle}</h2>
            {portfolio.biography.map(paragraph => <p key={paragraph.en}>{paragraph[language]}</p>)}
            <div className="about-credit"><strong>{text.name}</strong><span>KBTU · {text.year}</span></div>
          </section>
          <section className="paper timeline" id="academics" tabIndex={-1} aria-labelledby="timeline-title">
            <h2 id="timeline-title">{text.timeline}</h2>
            <ol>
              {portfolio.timeline.map(entry => <li key={entry.title.en}>
                {entry.date && <span className="eyebrow">{entry.date[language]}</span>}
                <strong>{entry.title[language]}</strong>
                {entry.description && <p>{entry.description[language]}</p>}
              </li>)}
            </ol>
            <a className="text-link" href="#academic-edit">{text.academicEdit}</a>
          </section>
        </div>

        <AcademicCatalogue subjects={portfolio.subjects} text={text} language={language} />

        <TechnicalSkills text={text} language={language} />
        <SelectedWork text={text} language={language} />
        <Interests text={text} language={language} />
        <FuturePlans text={text} language={language} />
      </main>

      <footer className="footer" id="contact" tabIndex={-1}>
        <div>
          <h2>{text.contactTitle}</h2>
          <p>{text.contactIntro}</p>
          <a className="contact-email" href={'mailto:' + portfolio.email}>{portfolio.email}</a>
          <p className="privacy">{text.privacy}</p>
        </div>
        <a href="#top">{text.top}</a>
      </footer>
    </div>
  </>
}

createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>)
