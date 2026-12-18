import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import './Home.css';
import neeucomCover from '../assets/images/covers/neeucom.svg';
import eggClassifierCover from '../assets/images/covers/egg-classifier.svg';
import fraudDetectionCover from '../assets/images/covers/fraud-detection.svg';
import trafficSignsCover from '../assets/images/covers/traffic-signs.svg';

const projectCovers = {
  neeucom: neeucomCover,
  1: eggClassifierCover,
  2: fraudDetectionCover,
  3: trafficSignsCover,
};

const Home = () => {
  const { t } = useTranslation();
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const projects = t('projects.items', { returnObjects: true });
  const publications = t('projects.pubItems', { returnObjects: true });
  const skills = t('home.skills.groups', { returnObjects: true });
  const collectionCopy = t('home.collection', { returnObjects: true });
  const slides = projects.map((project) => ({
    ...project,
    cover: projectCovers[String(project.id)],
  }));
  const currentSlide = slides[activeSlide] || slides[0];

  useEffect(() => {
    if (isPaused || slides.length < 2) return undefined;

    const motionPreference = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    if (motionPreference?.matches) return undefined;

    const intervalId = window.setInterval(() => {
      if (!document.hidden) {
        setActiveSlide((current) => (current + 1) % slides.length);
      }
    }, 7000);

    return () => window.clearInterval(intervalId);
  }, [isPaused, slides.length]);

  const changeSlide = (direction) => {
    setActiveSlide((current) => (current + direction + slides.length) % slides.length);
  };

  return (
    <main className="home-editorial">
      <section className="home-cover" aria-label={t('home.cover.aria')}>
        <div className="home-cover__meta editorial-micro">
          <span>{t('home.cover.metaLeft')}</span>
          <span>{t('home.cover.metaRight')}</span>
        </div>

        <div className="home-cover__frame">
          <a
            className="home-cover__image-link"
            href={currentSlide.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${t('home.cover.viewProject')}: ${currentSlide.title}`}
          >
            <img
              className="home-cover__image"
              src={currentSlide.cover}
              alt={`${currentSlide.title} — ${currentSlide.description}`}
              fetchPriority="high"
            />
          </a>

          <h1 className="home-cover__wordmark">{t('home.cover.heroName')}</h1>

          <a
            className="home-cover__caption"
            href={currentSlide.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-live="polite"
          >
            <span className="editorial-micro">
              {t('home.cover.selected')} · {String(activeSlide + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
            </span>
            <strong>{currentSlide.title}</strong>
            <span className="home-cover__discipline">{currentSlide.category}</span>
            <span className="home-cover__focus">{currentSlide.focus}</span>
            <span className="home-cover__link">{t('home.cover.viewProject')} ↗</span>
          </a>
        </div>

        <div className="home-cover__controls editorial-micro">
          <div className="home-cover__control-group">
            <button type="button" onClick={() => changeSlide(-1)} aria-label={t('home.cover.prevLabel')}>
              ← {t('home.cover.previous')}
            </button>
            <p aria-live="polite">
              {String(activeSlide + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')} · {currentSlide.title}
            </p>
          </div>
          <div className="home-cover__control-group home-cover__control-group--end">
            <button type="button" onClick={() => changeSlide(1)} aria-label={t('home.cover.nextLabel')}>
              {t('home.cover.next')} →
            </button>
            <button
              type="button"
              onClick={() => setIsPaused((paused) => !paused)}
              aria-label={t(isPaused ? 'home.cover.playLabel' : 'home.cover.pauseLabel')}
              aria-pressed={isPaused}
            >
              {isPaused ? `▶ ${t('home.cover.play')}` : `Ⅱ ${t('home.cover.pause')}`}
            </button>
          </div>
        </div>
      </section>

      <section className="home-manifesto" aria-labelledby="home-manifesto-title">
        <span className="editorial-micro">{t('home.manifesto.marker')}</span>
        <h2 id="home-manifesto-title">{t('home.title')}</h2>
        <p>{t('home.lead')}</p>
        <span className="home-manifesto__signature editorial-micro">{t('home.manifesto.roles')}</span>
        <Link className="editorial-link editorial-micro" to="/about">
          {t('home.manifesto.profile')} ↗
        </Link>
      </section>

      <section className="home-collection" aria-labelledby="home-collection-title">
        <div className="home-collection__top editorial-micro">
          <span>{t('home.collection.topLeft')}</span>
          <span>{t('home.collection.topRight')}</span>
        </div>

        <div className="home-collection__heading">
          <h2 id="home-collection-title">{collectionCopy.heading}</h2>
          <p className="editorial-micro">{collectionCopy.side}</p>
        </div>

        <div className="home-work-grid">
          {projects.map((project, index) => (
            <a
              key={project.id}
              className={`work-tile${index === 0 ? ' work-tile--featured' : ` work-tile--${index + 1}`}`}
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${collectionCopy.explore}: ${project.title}`}
            >
              <img
                src={projectCovers[String(project.id)]}
                alt=""
                loading="lazy"
                className="work-tile__image"
              />
              <span className="work-tile__number editorial-micro">
                {String(index + 1).padStart(2, '0')} / {project.category}
              </span>
              <span className="work-tile__copy">
                <span className="work-tile__label editorial-micro">
                  {collectionCopy.projectLabel}: {project.title}
                </span>
                <strong>{project.title}</strong>
                <span className="work-tile__details">
                  <span>{collectionCopy.disciplineLabel}: {project.focus || project.category}</span>
                  <span>{collectionCopy.stackLabel}: {project.stack}</span>
                </span>
                <span className="work-tile__action editorial-micro">{collectionCopy.explore} ↗</span>
              </span>
            </a>
          ))}

          <article className="editorial-note editorial-note--ai">
            <span>{collectionCopy.notes.ai.copy}</span>
            <small className="editorial-micro">{collectionCopy.notes.ai.marker}</small>
          </article>
          <article className="editorial-note editorial-note--backend">
            <span>{collectionCopy.notes.backend.copy}</span>
            <small className="editorial-micro">{collectionCopy.notes.backend.marker}</small>
          </article>
          <Link className="work-index editorial-micro" to="/projects">
            <span>{collectionCopy.indexLink}</span>
            <strong>{collectionCopy.allLink} ↗</strong>
          </Link>
        </div>

        <div className="home-collection__footer editorial-micro">
          <span>{t('home.collection.footerLeft', { projects: projects.length, pubs: publications.length })}</span>
          <span>{t('home.collection.footerRight')}</span>
        </div>
      </section>

      <section className="home-capabilities" aria-labelledby="home-capabilities-title">
        <div className="home-capabilities__heading">
          <span className="editorial-micro">{t('home.skills.eyebrow')}</span>
          <h2 id="home-capabilities-title">{t('home.skills.title')}</h2>
        </div>

        <div className="home-capabilities__list">
          {skills.map((skill, index) => (
            <article className="capability-row" key={skill.title}>
              <span className="capability-row__number editorial-micro">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3>{skill.title}</h3>
              <ul>
                {skill.items.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </article>
          ))}
        </div>

        <Link className="editorial-link editorial-micro" to="/services">
          {collectionCopy.servicesLink} ↗
        </Link>
      </section>

      <section className="home-contact">
        <div>
          <span className="editorial-micro">{collectionCopy.cta.kicker}</span>
          <h2>{collectionCopy.cta.note}</h2>
        </div>
        <Link className="home-contact__link" to="/contact">{collectionCopy.cta.title}</Link>
      </section>
    </main>
  );
};

export default Home;
