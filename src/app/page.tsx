"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import FiberField from "./fiber-field";
import { copy, credentialsProviders, cvFiles, languages, projects, skillSets, type Language } from "./content";

const headings: Record<Language, string> = {
  en: "Software Engineer.",
  pt: "Engenheiro de Software.",
  es: "Ingeniero de Software.",
};
const navigationIds = ["work", "stack", "experience", "contact"];
const profile = "/images/wilson-profile.png";

function ProjectGallery({ project, labels, expand, close }: {
  project: (typeof projects)[number];
  labels: string[];
  expand: string;
  close: string;
}) {
  const [active, setActive] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  return (
    <div className="project-gallery">
      <div className="gallery-toolbar">
        <div className="window-dots" aria-hidden="true"><i /><i /><i /></div>
        <span>{new URL(project.live).hostname}</span>
        <span className="gallery-status" aria-hidden="true">↗</span>
      </div>
      <button
        ref={trigger}
        className="gallery-image"
        type="button"
        aria-label={`${expand}: ${project.name} — ${labels[active]}`}
        onClick={() => dialog.current?.showModal()}
      >
        <Image src={project.pictures[active]} alt={`${project.name} — ${labels[active]}`} fill sizes="(max-width: 900px) 100vw, 58vw" unoptimized />
        <span className="image-expand" aria-hidden="true">⤢</span>
      </button>
      <div className="gallery-tabs">
        {labels.map((label, i) => (
          <button key={project.pictures[i]} type="button" className={i === active ? "gallery-tab selected" : "gallery-tab"} aria-pressed={i === active} onClick={() => setActive(i)}>
            {label}
          </button>
        ))}
      </div>
      <dialog ref={dialog} className="image-dialog" onClose={() => trigger.current?.focus()} onClick={(e) => { if (e.target === e.currentTarget) dialog.current?.close(); }}>
        <div className="dialog-inner">
          <div className="dialog-heading">
            <strong>{project.name} · {labels[active]}</strong>
            <button type="button" autoFocus onClick={() => dialog.current?.close()} aria-label={close}>×</button>
          </div>
          <Image src={project.pictures[active]} alt={`${project.name} — ${labels[active]}`} width={1348} height={926} unoptimized />
        </div>
      </dialog>
    </div>
  );
}

function ExternalLink({ href, children, className = "" }: { href: string; children: React.ReactNode; className?: string }) {
  return <a href={href} target="_blank" rel="noopener noreferrer" className={className}>{children}<span aria-hidden="true">↗</span></a>;
}

export default function Home() {
  const [language, setLanguage] = useState<Language>("en");
  const t = copy[language];
  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  return (
    <>
      <a href="#work" className="skip-link">{t.workCta}</a>
      <header className="site-header">
        <nav className="nav-shell" aria-label="Primary navigation">
          <a className="brand" href="#top" aria-label="Wilson Wanderley">
            <span className="brand-logo">WJ<span>.</span></span>
            <span className="brand-name">Wilson<br />Wanderley</span>
          </a>
          <div className="nav-links">
            {t.nav.map((label, i) => <a key={navigationIds[i]} href={`#${navigationIds[i]}`}>{label}</a>)}
          </div>
          <div className="nav-actions">
            <div className="language-switch" role="group" aria-label="Language">
              {languages.map((item) => <button type="button" key={item.id} lang={item.id} aria-label={item.name} aria-pressed={language === item.id} onClick={() => setLanguage(item.id)}>{item.label}</button>)}
            </div>
          </div>
        </nav>
      </header>

      <main>
        <section className="hero" id="top">
          <FiberField />
          <div className="hero-veil" aria-hidden="true" />
          <div className="hero-inner shell">
            <div className="identity">
              <div className="portrait">
                <div className="portrait-ring" aria-hidden="true" />
                <div className="portrait-inside">
                  <Image src={profile} alt="Wilson Wanderley" fill sizes="(max-width: 650px) 170px, 300px" priority unoptimized />
                </div>
                <span className="portrait-orbit orbit-one" aria-hidden="true" />
                <span className="portrait-orbit orbit-two" aria-hidden="true" />
              </div>
              <div className="identity-text">
                <p>Wilson Wanderley</p>
                <span>{t.location}</span>
              </div>
            </div>
            <div className="hero-copy">
              <p className="availability"><span className="status-light" /> {t.open}</p>
              <h1>{headings[language]}<br /><span>{t.role}.</span></h1>
              <p className="hero-intro">{t.intro}</p>
              <div className="hero-actions">
                <a className="button primary" href="#work">{t.workCta}<span aria-hidden="true">↘</span></a>
                <a className="button secondary" href={cvFiles[language]} download>{t.cv}<span aria-hidden="true">↓</span></a>
                <a className="inline-link" href="/cv/Wilson_Ireland_CV.pdf" download>{t.cvIreland}<span aria-hidden="true">↓</span></a>
              </div>
              <div className="hero-metrics">
                <div><strong>3+</strong><span>{t.experienceMetric}</span></div>
                <div><strong>Full stack</strong><span>{t.stackMetric}</span></div>
              </div>
            </div>
          </div>
          <div className="hero-stack shell" aria-label="Core technologies">
            {["Java", "Spring Boot", "TypeScript", "React", "Next.js", "PostgreSQL", "Docker"].map(label => <span key={label}>{label}</span>)}
          </div>
        </section>

        <section id="work" className="section shell work-section">
          <div className="section-heading">
            <h2>{t.workTitle}</h2>
            <p>{t.workDescription}</p>
          </div>
          <div className="projects">
            {projects.map(project => (
              <article id={project.id} key={project.id} className={`project ${project.flagship ? "flagship" : ""}`}>
                <ProjectGallery project={project} labels={project.flagship ? t.logisticsScreens : t.financeScreens} expand={t.expand} close={t.close} />
                <div className="project-content">
                  {project.flagship && <div className="project-label"><span className="status-light" />{t.featured}</div>}
                  <p className="project-category">{project.flagship ? t.logisticsCategory : t.financeCategory}</p>
                  <h3>{project.name}</h3>
                  <p className="project-description">{project.flagship ? t.logisticsDescription : t.financeDescription}</p>
                  {project.flagship && <dl className="project-facts">{t.logisticsFacts.map(([value, label]) => <div key={label}><dt>{value}</dt><dd>{label}</dd></div>)}</dl>}
                  <div className="tags">{project.stack.map(item => <span key={item}>{item}</span>)}</div>
                  <p className="project-note">{project.flagship ? t.logisticsNote : t.financeNote}</p>
                  <div className="project-links">
                    <ExternalLink className="button primary compact" href={project.live}>{t.demo}</ExternalLink>
                    <ExternalLink className="button secondary compact" href={project.repository}>{t.source}</ExternalLink>
                    {project.documentation && <ExternalLink className="inline-link" href={project.documentation}>{t.evidence}</ExternalLink>}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="stack" className="section expertise-section">
          <div className="shell">
            <div className="section-heading"><h2>{t.expertiseTitle}</h2><p>{t.expertiseDescription}</p></div>
            <div className="skill-grid">
              {skillSets.map((items, i) => <article key={i} className="skill-panel">
                <div className="skill-top"><span className="skill-symbol" aria-hidden="true">{["{ }", "</>", "▦"][i]}</span><h3>{t.skillGroups[i]}</h3></div>
                <div className="tags">{items.map(item => <span key={item}>{item}</span>)}</div>
              </article>)}
            </div>
          </div>
        </section>

        <section id="experience" className="section shell experience-section">
          <aside className="about-panel" id="about">
            <h2>{t.aboutTitle}</h2>
            <p>{t.aboutDescription}</p>
            <div className="language-list">{t.languages.map(label => <span key={label}>{label}</span>)}</div>
          </aside>
          <div className="experience-content">
            <h2>{t.experienceTitle}</h2>
            <div className="timeline">
              <article><p className="dates">{t.jobDates}</p><h3>{t.job}</h3><p className="institution">IEE — Instituto Evolutivo de Educação</p><p>{t.jobDescription}</p></article>
              <article><p className="dates">{t.completed}</p><h3>{t.postgraduate}</h3><p>{t.postgraduateDescription}</p></article>
              <article><p className="dates">{t.educationDates}</p><h3>{t.education}</h3><p className="institution">Faculdade Apogeu</p><p>{t.educationDescription}</p></article>
            </div>
          </div>
        </section>

        <section id="certifications" className="section credentials-section">
          <div className="shell">
            <div className="section-heading"><h2>{t.credentialsTitle}</h2><p>{t.credentialsDescription}</p></div>
            <div className="credentials-grid">
              {t.credentials.map((credential, i) => <article className="credential" key={i}>
                <div className="credential-meta"><span>{credentialsProviders[i]}</span><span>2026</span></div>
                <h3>{credential.title}</h3><p>{credential.detail}</p>
              </article>)}
            </div>
          </div>
        </section>
      </main>

      <footer id="contact">
        <div className="shell footer-shell">
          <div className="contact-panel">
            <div><h2>{t.contactTitle}</h2><p>{t.contactDescription}</p></div>
            <a className="button primary" href="mailto:fluwnense45@gmail.com">{t.email}<span aria-hidden="true">↗</span></a>
          </div>
          <div className="footer-row">
            <a href="#top" className="footer-brand"><span className="brand-logo">WJ<span>.</span></span><span>© 2026 Wilson Wanderley<br />{t.footer}</span></a>
            <div className="social-links">
              <ExternalLink href="https://github.com/wilsonjr-create">GitHub</ExternalLink>
              <ExternalLink href="https://www.linkedin.com/in/wilsonjr99/">LinkedIn</ExternalLink>
              <ExternalLink href="https://wa.me/5561999593358">WhatsApp</ExternalLink>
              <a href="mailto:fluwnense45@gmail.com">Email<span aria-hidden="true">↗</span></a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
