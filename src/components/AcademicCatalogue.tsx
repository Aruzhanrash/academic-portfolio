import { useRef, useState, type KeyboardEvent } from 'react'
import type { Copy, Language } from '../content/copy'
import { semesters, upcomingCourses, type Subject } from '../content/portfolio'

export function AcademicCatalogue({ subjects, text, language }: {
  subjects: Subject[]
  text: Copy
  language: Language
}) {
  const [selected, setSelected] = useState(semesters.findIndex(semester => semester.status === 'current'))
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const filtered = subjects.filter(subject => subject.semester === selected + 1)

  const totalCredits = upcomingCourses.reduce((sum, course) => sum + course.credits, 0)

  function move(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const next = {
      ArrowRight: (index + 1) % semesters.length,
      ArrowLeft: (index + semesters.length - 1) % semesters.length,
      Home: 0,
      End: semesters.length - 1,
    }[event.key]
    if (next === undefined) return
    event.preventDefault()
    setSelected(next)
    tabs.current[next]?.focus()
  }

  return <section className="paper catalogue" id="academic-edit" tabIndex={-1} aria-labelledby="catalogue-title">
    <div className="section-lead"><div><h2 id="catalogue-title">{text.academicEdit}</h2><p>{text.academicIntro}</p></div></div>
    <div className="semester-tabs" role="tablist" aria-label={text.academicEdit}>
      {semesters.map(({ term, status }, index) => <button key={term.en}
        ref={element => { tabs.current[index] = element }}
        type="button" role="tab" id={'semester-tab-' + index} aria-controls={'semester-panel-' + index}
        aria-selected={selected === index} tabIndex={selected === index ? 0 : -1}
        onClick={() => setSelected(index)} onKeyDown={event => move(event, index)}>
        <strong>{text.semester} {index + 1}</strong>
        <span>{term[language]}</span>
        <span className="semester-status" data-status={status}>{text[status]}</span>
      </button>)}
    </div>
    {semesters.map(({ term, status }, index) => <div key={term.en} role="tabpanel" id={'semester-panel-' + index}
      aria-labelledby={'semester-tab-' + index} tabIndex={0} hidden={selected !== index}>
      {selected === index && (status === 'upcoming' ?
        <div className="upcoming">
          <ul>{upcomingCourses.map(course => <li key={course.title.en}>
            <span>{course.title[language]}</span><span>{course.credits} ECTS</span>
          </li>)}</ul>
          <p><strong>{text.total} · {totalCredits} ECTS</strong></p>
        </div> : filtered.length === 0 ? <p className="empty">{text.noSubjects}</p> :
        <ul className="subject-list">
          {filtered.map(subject => <li key={subject.code}>
            <span className="eyebrow">{subject.code}</span>
            <div>
              <h3>{subject.name[language]}</h3>
              {subject.instructor && <p>{text.instructor} · {subject.instructor}</p>}
              <p>{subject.description[language]}</p>
            </div>
          </li>)}
        </ul>)}
    </div>)}
  </section>
}
