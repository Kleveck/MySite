import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { cvData, projects, links } from './data';
import Game from './Game';
import './App.css';

const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.5 },
};

const MotionSection = motion.section;

function Section({ id, title, children }) {
  return (
    <MotionSection id={id} className="section" {...reveal}>
      <h2 className="section-title">{title}</h2>
      {children}
    </MotionSection>
  );
}

// English by default; only a language the visitor picked with the switch is remembered.
// (The key changed from 'lang', which also stored the automatic browser-based choice.)
const LANG_KEY = 'langChoice';

function initialLang() {
  const saved = localStorage.getItem(LANG_KEY);
  return saved === 'pt' ? 'pt' : 'en';
}

export default function App() {
  const [lang, setLang] = useState(initialLang);
  const t = cvData[lang];

  const chooseLang = (l) => {
    setLang(l);
    localStorage.setItem(LANG_KEY, l);
  };

  useEffect(() => {
    document.documentElement.lang = lang === 'pt' ? 'pt-PT' : 'en';
  }, [lang]);

  return (
    <>
      <nav className="topbar">
        <a href="#top" className="brand">Marco Marcelo</a>
        <div className="nav-links">
          {['about', 'skills', 'projects', 'experience', 'contact'].map((k) => (
            <a key={k} href={`#${k}`}>{t.nav[k]}</a>
          ))}
        </div>
        <div className="lang-switch" role="group" aria-label="Language">
          {['en', 'pt'].map((l) => (
            <button key={l} className={lang === l ? 'active' : ''} onClick={() => chooseLang(l)} aria-pressed={lang === l}>
              {l.toUpperCase()}
            </button>
          ))}
        </div>
      </nav>

      <header id="top" className="hero">
        <div className="hero-intro">
          <img src="/images/Foto.jpg" alt="Marco Marcelo" className="avatar" width="600" height="705" />
          <div>
            <h1>Marco <span className="accent">Marcelo</span></h1>
            <p className="role">{t.role}</p>
            <p className="status"><span className="dot" aria-hidden="true" />{t.status}</p>
          </div>
        </div>
        <Game labels={t.game} />
        <a href="#about" className="scroll-hint">{t.game.scroll} ↓</a>
      </header>

      <main className="content">
        <Section id="about" title={t.aboutTitle}>
          {t.about.map((p, i) => <p key={i} className="lead">{p}</p>)}
        </Section>

        <Section id="skills" title={t.skillsTitle}>
          <div className="skills-grid">
            {t.skills.map((s, i) => (
              <div key={s.group} className={`card skill-card ${i === 0 ? 'highlight' : ''}`}>
                <h3>{s.group}</h3>
                <ul className="chips">
                  {s.items.map((it) => <li key={it}>{it}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </Section>

        <Section id="projects" title={t.projectsTitle}>
          <div className="projects-grid">
            {projects.map((p) => {
              const copy = t.projects[p.id];
              return (
                <article key={p.id} className={`card project ${p.ai ? 'ai' : ''}`}>
                  <div className="project-head">
                    <h3>{p.name}</h3>
                    {p.ai && <span className="badge">{t.aiBadge}</span>}
                  </div>
                  <p className="muted small">{copy.context}</p>
                  <p>{copy.text}</p>
                  <ul className="tags">
                    {p.tags.map((tag) => <li key={tag}>{tag}</li>)}
                  </ul>
                  {p.repo ? (
                    <a className="repo-link" href={p.repo} target="_blank" rel="noreferrer">{t.repoLabel} →</a>
                  ) : (
                    <span className="muted small">{t.privateRepo}</span>
                  )}
                </article>
              );
            })}
          </div>
        </Section>

        <Section id="experience" title={t.experienceTitle}>
          <ol className="timeline">
            {t.experiences.map((e) => (
              <li key={e.company}>
                <h3>{e.role}</h3>
                <p className="muted">{e.company} · {e.period}</p>
                <p>{e.text}</p>
              </li>
            ))}
          </ol>
          <div className="two-cols">
            <div>
              <h3 className="sub-title">{t.educationTitle}</h3>
              {t.education.map((ed) => (
                <div key={ed.title} className="edu">
                  <strong>{ed.title}</strong>
                  <p className="muted">{ed.school} · {ed.period}</p>
                </div>
              ))}
            </div>
            <div>
              <h3 className="sub-title">{t.languagesTitle}</h3>
              <ul className="plain">
                {t.languages.map((l) => <li key={l}>{l}</li>)}
              </ul>
            </div>
          </div>
        </Section>

        <Section id="contact" title={t.contactTitle}>
          <p className="lead">{t.contactText}</p>
          <div className="contact-links">
            <a className="btn primary" href={`mailto:${links.email}`}>{links.email}</a>
            <a className="btn" href={links.github} target="_blank" rel="noreferrer">GitHub</a>
            {links.linkedin && <a className="btn" href={links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>}
            {links.cv && <a className="btn" href={links.cv} download>{t.downloadCv}</a>}
          </div>
        </Section>
      </main>

      <footer className="footer">
        <p>© {new Date().getFullYear()} Marco Marcelo · {t.footer}</p>
      </footer>
    </>
  );
}
