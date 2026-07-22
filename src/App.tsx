import { useEffect, useMemo, useRef, useState } from 'react'
import { courses, type Course } from './data/courses'
import './App.css'

const languages = [
  ['de', '🇩🇪', 'Deutsch'], ['en', '🇬🇧', 'English'], ['uk', '🇺🇦', 'Українська'],
  ['ru', '🇷🇺', 'Русский'], ['tr', '🇹🇷', 'Türkçe'], ['sr', '🇷🇸', 'Srpski'], ['ar', '🇸🇦', 'العربية'],
]

const filters = [
  ['all', 'Alle'], ['integration', 'Integrationskurs'], ['alpha', 'Alphabetisierung'],
  ['b2', 'B2 Beruf'], ['morning', 'Vormittag'], ['afternoon', 'Nachmittag'],
  ['evening', 'Abend'], ['online', 'Online'],
]

function matches(course: Course, filter: string) {
  if (filter === 'all') return true
  if (filter === 'integration') return course.category === 'Integrationskurs'
  if (filter === 'alpha') return course.category === 'Alphabetisierung'
  if (filter === 'b2') return course.category.includes('B2')
  if (filter === 'morning') return course.schedule.includes('Vormittag')
  if (filter === 'afternoon') return course.schedule.includes('Nachmittag')
  if (filter === 'evening') return course.schedule.includes('Abend')
  return course.format === 'Online'
}

function CourseCard({ course }: { course: Course }) {
  const title = `${course.courseTitle} ${course.courseNumber}`
  return <article className="course-card">
    <div className="card-top">
      <p>{course.category}</p><span className={course.format === 'Online' ? 'online' : ''}>{course.format}</span>
    </div>
    <h3>{title}</h3>
    <dl>
      <div><dt>Standort</dt><dd>{course.format === 'Online' ? 'Online' : course.location}</dd></div>
      <div><dt>Start</dt><dd>{course.startDate}</dd></div>
      <div><dt>Ende</dt><dd>{course.endDate || 'Noch offen'}</dd></div>
      <div><dt>Tage</dt><dd>{course.days.replace('Montag bis Freitag', 'Mo–Fr')}</dd></div>
      <div><dt>Zeit</dt><dd>{course.time.replace(' Uhr', '')}</dd></div>
      <div><dt>Lehrkraft</dt><dd>{course.teacher}</dd></div>
      <div><dt>Raum</dt><dd>{course.format === 'Online' ? 'Online' : course.room}</dd></div>
    </dl>
    <a className="card-cta" href={`mailto:info@sfs-schulung.de?subject=${encodeURIComponent(`Anmeldung: ${title}`)}`}>Jetzt anmelden <span aria-hidden="true">→</span></a>
  </article>
}

export default function App() {
  const [language, setLanguage] = useState('de')
  const [location, setLocation] = useState('Oberhausen')
  const [filter, setFilter] = useState('all')
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)
  const visible = useMemo(() => courses.filter(c => c.location === location && matches(c, filter)), [location, filter])

  useEffect(() => {
    document.documentElement.lang = language
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr'
  }, [language])

  useEffect(() => {
    document.body.classList.toggle('menu-open', menuOpen)
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && menuOpen) {
        setMenuOpen(false)
        menuButton.current?.focus()
      }
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => {
      document.body.classList.remove('menu-open')
      window.removeEventListener('keydown', closeOnEscape)
    }
  }, [menuOpen])

  const closeMenu = () => setMenuOpen(false)
  const changeLocation = (place: string) => setLocation(place)
  const selectLanguage = (code: string) => {
    setLanguage(code)
    setMenuOpen(false)
  }

  return <>
    <header className="site-header">
      <a className="brand" href="#top" aria-label="SFS Startseite"><strong>SFS</strong><span>Schulungsgesellschaft<br />German Language School</span></a>
      <nav aria-label="Hauptnavigation"><a href="#kurse">Kurse</a><a href="#standorte">Standorte</a><a href="#kontakt">Kontakt</a></nav>
      <a className="header-cta" href="#kontakt">Beratung</a>
      <a className="mobile-language" href="#language-title" aria-label="Zur Sprachauswahl"><span aria-hidden="true">◎</span><span className="sr-only">Sprache auswählen</span></a>
      <button ref={menuButton} className="menu-toggle" type="button" aria-label={menuOpen ? 'Menü schließen' : 'Menü öffnen'} aria-controls="mobile-menu" aria-expanded={menuOpen} onClick={() => setMenuOpen(open => !open)}><span></span><span></span><span></span></button>
      <div id="mobile-menu" className={`mobile-menu ${menuOpen ? 'open' : ''}`} aria-hidden={!menuOpen}>
        <nav aria-label="Mobile Navigation"><a href="#kurse" onClick={closeMenu}>Kurse</a><a href="#standorte" onClick={closeMenu}>Standorte</a><a href="#kontakt" onClick={closeMenu}>Kontakt &amp; Beratung</a><a href="#language-title" onClick={closeMenu}>Sprache auswählen</a></nav>
      </div>
    </header>

    <main id="top">
      <section className="hero wrap">
        <div className="hero-copy">
          <h1>Deutsch lernen.<br />Ankommen.<br />Weiterkommen.</h1>
          <p>Integrations-, Berufs- und Alphabetisierungskurse in Mülheim und Oberhausen.</p>
          <div className="hero-actions"><a className="button primary" href="#kurse">Kurse ansehen</a><a className="button secondary" href="#kontakt">Beratung</a></div>
        </div>
        <div className="language-panel" aria-labelledby="language-title">
          <h2 id="language-title"><span aria-hidden="true">◎</span> Sprache auswählen</h2>
          <div className="language-grid">
            {languages.map(([code, flag, name]) => <button key={code} lang={code} dir={code === 'ar' ? 'rtl' : 'ltr'} aria-label={`${name} als Sprache auswählen`} className={language === code ? 'selected' : ''} onClick={() => selectLanguage(code)} aria-pressed={language === code}><span aria-hidden="true">{flag}</span><b>{name}</b></button>)}
          </div>
        </div>
      </section>

      <section id="standorte" className="location-sticky">
        <div className="location-switch wrap" role="group" aria-label="Standort auswählen">
          {['Oberhausen', 'Mülheim'].map(place => <button key={place} onClick={() => changeLocation(place)} className={location === place ? 'active' : ''} aria-pressed={location === place}><span aria-hidden="true">⌖</span>{place}</button>)}
        </div>
      </section>

      <section id="kurse" className="courses wrap">
        <div className="section-heading"><div><p className="section-number">01</p><h2>Kurse in {location}</h2></div><p>{visible.length} {visible.length === 1 ? 'Kurs' : 'Kurse'}</p></div>
        <div className="filter-scroll" aria-label="Kurse filtern">
          {filters.map(([value, label]) => <button key={value} className={filter === value ? 'active' : ''} onClick={() => setFilter(value)} aria-pressed={filter === value}>{label}</button>)}
        </div>
        <p className="sr-only" aria-live="polite">{visible.length} Kurse in {location} für den Filter {filters.find(item => item[0] === filter)?.[1]} gefunden.</p>
        {visible.length ? <div className="course-grid">{visible.map(course => <CourseCard course={course} key={course.id} />)}</div> : filter !== 'all' && courses.some(c => c.location === location) ? <div className="empty"><h3>Keine passenden Kurse gefunden.</h3><p>Ändern Sie den Filter oder zeigen Sie wieder alle Kurse an.</p><button className="button primary" onClick={() => setFilter('all')}>Alle Kurse anzeigen</button></div> : <div className="empty"><h3>Aktuell keine Kurse in {location}.</h3><p>Wir beraten Sie gerne persönlich zu den nächsten Kursstarts.</p><a className="button primary" href="#kontakt">SFS kontaktieren</a></div>}
      </section>

      <section id="kontakt" className="contact">
        <div className="wrap contact-inner"><div><p className="section-number">02</p><h2>Wir helfen Ihnen<br />gerne weiter.</h2></div><div className="contact-details"><p>Sie sind nicht sicher, welcher Kurs passt? Sprechen Sie mit unserem Team.</p><a href="tel:+492086206560">0208 620 65 60</a><a href="mailto:info@sfs-schulung.de">info@sfs-schulung.de</a><p>Mülheimer Straße 6<br />46049 Oberhausen</p></div></div>
      </section>
    </main>
    <footer className="footer wrap"><div className="brand"><strong>SFS</strong><span>Schulungsgesellschaft<br />German Language School</span></div><p>© 2026 SFS Schulungsgesellschaft mbH</p><div><a href="#">Impressum</a><a href="#">Datenschutz</a></div></footer>
  </>
}
