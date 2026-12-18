import React from 'react';
import { useTranslation } from 'react-i18next';
import ProjectCard from '../components/ProjectCard';
import './EditorialPages.css';

const Projects = () => {
  const { t } = useTranslation();

  const projects = t('projects.items', { returnObjects: true });
  const metrics = t('projects.metrics', { returnObjects: true });
  const publications = t('projects.pubItems', { returnObjects: true });
  const contactMethods = t('contact.methods', { returnObjects: true });
  const scholarUrl = contactMethods.find(
    (method) => method.link && method.link.includes('scholar.google.com')
  )?.link;

  return (
    <main className="page-shell editorial-page editorial-page--projects">
      <header className="editorial-page__header">
        <span className="editorial-micro">{t('projects.eyebrow')} / 01</span>
        <h1 className="editorial-page__title">{t('projects.title')}</h1>
        <p className="editorial-page__lead">{t('projects.lead')}</p>
      </header>

      <section className="projects-metrics" aria-label={t('projects.eyebrow')}>
        {metrics.map((metric, index) => (
          <article className="projects-metric" key={metric.label}>
            <span className="editorial-micro">{String(index + 1).padStart(2, '0')}</span>
            <strong>{metric.value}</strong>
            <p>{metric.label}</p>
          </article>
        ))}
      </section>

      <section className="projects-catalog" aria-labelledby="projects-catalog-title">
        <div className="editorial-section-heading">
          <span className="editorial-micro">{projects.length} / {t('projects.eyebrow')}</span>
          <h2 id="projects-catalog-title">{t('home.projects.title')}</h2>
        </div>
        <div className="projects-list">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} {...project} number={index + 1} />
          ))}
        </div>
      </section>

      <section className="projects-publications" aria-labelledby="projects-publications-title">
        <div className="editorial-section-heading">
          <span className="editorial-micro">{t('projects.pubEyebrow')} / 02</span>
          <h2 id="projects-publications-title">{t('projects.pubTitle')}</h2>
        </div>

        <ol className="publication-list">
          {publications.map((item, index) => (
            <li key={item}>
              <span className="editorial-micro">{String(index + 1).padStart(2, '0')} /</span>
              <p>{item}</p>
            </li>
          ))}
        </ol>

        {scholarUrl && (
          <a
            href={scholarUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="editorial-link editorial-micro"
          >
            {t('projects.pubCta')} ↗
          </a>
        )}
      </section>
    </main>
  );
};

export default Projects;
