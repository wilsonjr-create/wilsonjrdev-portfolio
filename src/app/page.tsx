"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import FiberField from "./fiber-field";
import TechnologyStrip, { TechnologyIcon } from "./technology-strip";
import ProjectGallery from "./project-gallery";
import ContactSection from "./contact-section";
import { copy, credentialsProviders, cvFiles, languages, projects, skillSets, type Language } from "./content";

const headings: Record<Language, string> = {
  en: "Software Engineer.",
  pt: "Engenheiro de Software.",
  es: "Ingeniero de Software.",
};
const navigationIds = ["work", "stack", "experience", "contact"];
const profile = "/images/wilson-profile.webp";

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
      <FiberField />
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
          <div className="hero-inner shell">
            <div className="identity">
              <div className="portrait">
                <div className="portrait-ring" aria-hidden="true" />
                <div className="portrait-inside">
                  <Image src={profile} alt="Wilson Wanderley" fill sizes="(max-width: 650px) 170px, 300px" priority unoptimized />
                </div>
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
          <TechnologyStrip language={language} />
        </section>

        <section id="work" className="section shell work-section">
          <div className="section-heading">
            <h2>{t.workTitle}</h2>
          </div>
          <div className="projects">
            {projects.map(project => {
              const details = project.id === "wj-bank"
                ? { category: t.bankCategory, description: t.bankDescription, screens: t.bankScreens, facts: t.bankFacts, note: t.bankNote }
                : project.id === "wj-logistics"
                  ? { category: t.logisticsCategory, description: t.logisticsDescription, screens: t.logisticsScreens, facts: t.logisticsFacts, note: t.logisticsNote }
                  : { category: t.comandoCategory, description: t.comandoDescription, screens: t.comandoScreens, facts: t.comandoFacts, note: t.comandoNote };
              return (
              <article id={project.id} key={project.id} className={`project ${project.flagship ? "flagship" : ""}`}>
                <div className="project-header">
                  <div>
                    {project.flagship && <div className="project-label"><span className="status-light" />{t.featured}</div>}
                    <h3>{project.name}</h3>
                    <p className="project-category">{details.category}</p>
                  </div>
                  <div className="project-links">
                    {project.live && <ExternalLink className="button primary compact" href={project.live}>{t.demo}</ExternalLink>}
                    <ExternalLink className={`button ${project.live ? "secondary" : "primary"} compact`} href={project.repository}>{t.source}</ExternalLink>
                    {project.documentation && <ExternalLink className="inline-link" href={project.documentation}>{t.evidence}</ExternalLink>}
                  </div>
                </div>
                <ProjectGallery project={project} labels={details.screens} expand={t.expand} close={t.close} language={language} />
                <div className="project-content">
                  <div>
                    <p className="project-description">{details.description}</p>
                    <div className="tags">{project.stack.map(item => <span key={item}>{item}</span>)}</div>
                  </div>
                  <div>
                    <dl className="project-facts">{details.facts.map(([value, label]) => <div key={label}><dt>{value}</dt><dd>{label}</dd></div>)}</dl>
                    <p className="project-note">{details.note}</p>
                  </div>
                </div>
              </article>
              );
            })}
          </div>
        </section>

        <section id="stack" className="section expertise-section">
          <div className="shell">
            <div className="section-heading"><h2>{t.expertiseTitle}</h2></div>
            <div className="skill-grid">
              {skillSets.map((items, i) => <article key={i} className="skill-panel">
                <div className="skill-top"><span className="skill-symbol" aria-hidden="true">{["{ }", "</>", "▦"][i]}</span><h3>{t.skillGroups[i]}</h3></div>
                <div className="tags skill-tags">{items.map(item => <span key={item}><TechnologyIcon name={item} />{item}</span>)}</div>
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

      <ContactSection language={language} />
    </>
  );
}
