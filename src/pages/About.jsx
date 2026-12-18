import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import './EditorialPages.css';
import myPhoto from '../assets/images/foto.webp';

const About = () => {
  const { t } = useTranslation();

  const technical = t('about.tags', { returnObjects: true });
  const principles = t('about.principles', { returnObjects: true });
  const timeline = t('about.timeline', { returnObjects: true });
  const metrics = t('about.metrics', { returnObjects: true });
  const summary = t('about.summary', { returnObjects: true });

  return (
    <main className="page-shell editorial-page editorial-page--about">
      <header className="editorial-page__header">
        <span className="editorial-micro">{t('about.eyebrow')} / 01</span>
        <h1 className="editorial-page__title">{t('about.title')}</h1>
        <p className="editorial-page__lead">{t('about.lead')}</p>
      </header>

      <section className="about-spread" aria-label={t('about.summaryKicker')}>
        <figure className="about-profile">
          <div className="about-profile__image">
            <img src={myPhoto} alt={t('about.photoAlt')} loading="lazy" />
          </div>
          <figcaption className="editorial-micro">{t('about.photoAlt')}</figcaption>

          <dl className="about-metrics">
            {metrics.map((metric, index) => (
              <div className="about-metric" key={metric.label}>
                <dt className="editorial-micro">{String(index + 1).padStart(2, '0')} / {metric.label}</dt>
                <dd>{metric.value}</dd>
              </div>
            ))}
          </dl>
        </figure>

        <div className="about-story">
          <span className="editorial-micro about-story__kicker">{t('about.summaryKicker')} / 02</span>
          {summary.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}

          <ul className="about-tags editorial-micro" aria-label={t('about.summaryKicker')}>
            {technical.map((item) => <li key={item}>{item}</li>)}
          </ul>

          <div className="editorial-page__actions">
            <Link className="editorial-link editorial-micro" to="/contact">{t('about.contact')} ↗</Link>
            <Link className="editorial-link editorial-micro" to="/projects">{t('about.viewProjects')} ↗</Link>
          </div>
        </div>
      </section>

      <section className="about-principles" aria-labelledby="about-principles-title">
        <div className="editorial-section-heading">
          <span className="editorial-micro">{t('about.principlesKicker')} / 03</span>
          <h2 id="about-principles-title">{t('about.principlesKicker')}</h2>
        </div>
        <ol className="principle-list">
          {principles.map((item, index) => (
            <li key={item}>
              <span className="editorial-micro">{String(index + 1).padStart(2, '0')}</span>
              <p>{item}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="about-timeline" aria-labelledby="about-timeline-title">
        <div className="editorial-section-heading">
          <span className="editorial-micro">{t('about.timelineEyebrow')} / 04</span>
          <h2 id="about-timeline-title">{t('about.timelineTitle')}</h2>
        </div>
        <ol className="timeline-list">
          {timeline.map((item, index) => (
            <li key={`${item.period}-${index}`} className="timeline-item">
              <span className="timeline-item__number editorial-micro">{String(index + 1).padStart(2, '0')}</span>
              <p className="timeline-item__period editorial-micro">{item.period}</p>
              <div className="timeline-item__heading">
                <h3 className="timeline-item__title">{item.title}</h3>
                <p className="timeline-item__detail">{item.detail}</p>
              </div>
              <p className="timeline-item__description">{item.description}</p>
            </li>
          ))}
        </ol>
      </section>
    </main>
  );
};

export default About;
