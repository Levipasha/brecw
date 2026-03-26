import { useState } from 'react'
import headerImage from './assets/logo.png'
import './App.css'

const NAV = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Academics', href: '#academics' },
  { label: 'Departments', href: '#departments' },
  { label: 'Admissions', href: '#admissions' },
  { label: 'Placements', href: '#placements' },
  { label: 'Contact', href: '#contact' },
]

const DEPARTMENTS = [
  { name: 'Computer Science & Engineering', abbr: 'CSE' },
  { name: 'Electronics & Communication', abbr: 'ECE' },
  { name: 'Electrical & Electronics', abbr: 'EEE' },
  { name: 'Information Technology', abbr: 'IT' },
  { name: 'Artificial Intelligence & ML', abbr: 'AI & ML' },
  { name: 'Civil Engineering', abbr: 'CE' },
]

const NEWS = [
  {
    date: 'Mar 2025',
    title: 'Academic calendar published for odd semester',
  },
  {
    date: 'Feb 2025',
    title: 'Industry–institute interaction week announced',
  },
  {
    date: 'Jan 2025',
    title: 'Workshop on emerging technologies',
  },
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className="site">
      <a href="#main" className="skip-link">
        Skip to main content
      </a>

      <header className="top-bar">
        <div className="top-bar__inner">
          <span className="top-bar__code">
            EAMCET &amp; ICET Counselling Code: <strong>BREW</strong>
          </span>
          <nav className="top-bar__links" aria-label="Quick links">
            <a href="https://mail.brecw.ac.in/" target="_blank" rel="noreferrer">
              WebMail
            </a>
            <span className="top-bar__sep" aria-hidden>
              |
            </span>
            <a href="#placements">Careers / Placements</a>
            <span className="top-bar__sep" aria-hidden>
              |
            </span>
            <a href="#contact">Contact</a>
          </nav>
        </div>
      </header>

      <div className="header-image" aria-label="College header">
        <div className="header-image__inner">
          <img
            className="header-image__img"
            src={headerImage}
            alt="Bhoj Reddy Engineering College for Women - header"
            loading="eager"
          />
        </div>
      </div>

      <nav className="main-nav" aria-label="Primary">
        <button
          type="button"
          className="main-nav__toggle"
          aria-expanded={menuOpen}
          aria-controls="main-menu"
          onClick={() => setMenuOpen((o) => !o)}
        >
          <span className="main-nav__toggle-bars" aria-hidden />
          Menu
        </button>
        <ul
          id="main-menu"
          className={`main-nav__list ${menuOpen ? 'main-nav__list--open' : ''}`}
        >
          {NAV.map((item) => (
            <li key={item.href}>
              <a href={item.href} onClick={() => setMenuOpen(false)}>
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <main id="main">
        <section id="home" className="hero">
          <div className="hero__overlay" />
          <div className="hero__content">
            <h1 className="hero__title">
              Empowering women engineers for a changing world
            </h1>
            <p className="hero__lead">
              A premier women&apos;s engineering institution in Hyderabad,
              committed to academic excellence, research, and holistic
              development.
            </p>
            <div className="hero__actions">
              <a className="btn btn--primary" href="#admissions">
                Admissions
              </a>
              <a className="btn btn--ghost" href="#about">
                About the college
              </a>
            </div>
          </div>
        </section>

        <section id="about" className="section section--cream">
          <div className="section__inner">
            <h2 className="section__title">About BRECW</h2>
            <p className="section__intro">
              Bhoj Reddy Engineering College for Women (BRECW) is located at
              Santosh Nagar Cross Roads, Vinay Nagar, Saidabad, Hyderabad. The
              institution is run by Sangam Laxmibai Vidyapeet and is affiliated
              to Jawaharlal Nehru Technological University Hyderabad (JNTUH).
              The college offers undergraduate programmes in engineering with a
              focus on quality teaching, laboratories, and student support.
            </p>
            <ul className="highlights">
              <li>
                <strong>Women-only</strong> campus fostering inclusive STEM
                education
              </li>
              <li>
                <strong>JNTUH</strong> affiliated programmes and curriculum
              </li>
              <li>
                <strong>Industry-oriented</strong> training and placement
                support
              </li>
            </ul>
          </div>
        </section>

        <section id="academics" className="section">
          <div className="section__inner">
            <h2 className="section__title">Academics</h2>
            <div className="two-col">
              <div>
                <h3 className="subsection-title">Programmes</h3>
                <p>
                  B.Tech programmes are offered in line with AICTE norms and JNTUH
                  regulations. The academic structure includes core courses,
                  electives, mini-projects, and a major project in the final year.
                </p>
              </div>
              <div>
                <h3 className="subsection-title">Examinations</h3>
                <p>
                  Continuous internal evaluation complements end-semester
                  examinations. Students are guided through regulations,
                  credits, and attendance requirements as per university norms.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="departments" className="section section--maroon">
          <div className="section__inner">
            <h2 className="section__title section__title--light">
              Departments
            </h2>
            <div className="dept-grid">
              {DEPARTMENTS.map((d) => (
                <article key={d.abbr} className="dept-card">
                  <span className="dept-card__abbr">{d.abbr}</span>
                  <h3 className="dept-card__name">{d.name}</h3>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="admissions" className="section">
          <div className="section__inner">
            <h2 className="section__title">Admissions</h2>
            <p className="section__intro">
              Admissions to B.Tech are through state-level counselling
              (EAMCET) and related processes as notified by the competent
              authority. Use counselling code <strong>BREW</strong> when
              applicable. For MBA and related programmes, refer to ICET
              counselling where applicable.
            </p>
            <div className="info-cards">
              <div className="info-card">
                <h3>Counselling code</h3>
                <p className="info-card__big">BREW</p>
                <p>EAMCET &amp; ICET (as applicable)</p>
              </div>
              <div className="info-card">
                <h3>Eligibility</h3>
                <p>
                  As per AICTE and JNTUH norms for the respective academic year.
                  Check official notifications for updated criteria.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="placements" className="section section--cream">
          <div className="section__inner two-col two-col--align-start">
            <div>
              <h2 className="section__title">Placements &amp; careers</h2>
              <p>
                The training and placement cell coordinates campus recruitment,
                internships, and skill development. Students participate in
                aptitude training, technical workshops, and mock interviews.
              </p>
            </div>
            <aside className="news-panel" aria-labelledby="news-heading">
              <h3 id="news-heading" className="news-panel__title">
                Announcements
              </h3>
              <ul className="news-list">
                {NEWS.map((n) => (
                  <li key={n.title} className="news-list__item">
                    <time dateTime={n.date}>{n.date}</time>
                    <span>{n.title}</span>
                  </li>
                ))}
              </ul>
            </aside>
          </div>
        </section>

        <section id="contact" className="section">
          <div className="section__inner">
            <h2 className="section__title">Contact</h2>
            <div className="contact-grid">
              <address className="contact-card">
                <strong>Bhoj Reddy Engineering College for Women</strong>
                <br />
                Santosh Nagar Cross Roads, Vinay Nagar,
                <br />
                Saidabad, Hyderabad, Telangana
                <br />
                <span className="contact-card__note">
                  (Representative address from public sources; verify on the
                  official site.)
                </span>
              </address>
              <div className="contact-card">
                <h3 className="subsection-title">Official website</h3>
                <p>
                  <a href="http://www.brecw.ac.in/new/" target="_blank" rel="noreferrer">
                    www.brecw.ac.in
                  </a>
                </p>
                <h3 className="subsection-title">WebMail</h3>
                <p>
                  <a href="http://mail.brecw.ac.in/" target="_blank" rel="noreferrer">
                    mail.brecw.ac.in
                  </a>
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="site-footer__inner">
          <p>
            © {new Date().getFullYear()} Demo layout inspired by BRECW public
            information. Not the official college website.
          </p>
          <p className="site-footer__fine">
            English / हिंदी / తెలుగు: This page is an independent educational
            front-end clone for learning purposes only.
          </p>
        </div>
      </footer>
    </div>
  )
}

export default App
