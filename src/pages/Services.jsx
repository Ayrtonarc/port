import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import './EditorialPages.css';

const Services = () => {
  const { t } = useTranslation();
  const services = t('services.items', { returnObjects: true });

  return (
    <main className="page-shell editorial-page editorial-page--services">
      <header className="editorial-page__header">
        <span className="editorial-micro">{t('services.eyebrow')} / 01</span>
        <h1 className="editorial-page__title">{t('services.title')}</h1>
        <p className="editorial-page__lead">{t('services.lead')}</p>
      </header>

      <section className="services-catalog" aria-label={t('services.eyebrow')}>
        <ol className="service-list">
          {services.map((service, index) => (
            <li className="service-row" key={service.title}>
              <span className="service-row__number editorial-micro">{String(index + 1).padStart(2, '0')}</span>
              <div className="service-row__main">
                <span className="service-row__kicker editorial-micro">{t('services.kicker')} / {String(index + 1).padStart(2, '0')}</span>
                <h2>{service.title}</h2>
                <p>{service.description}</p>
              </div>
              <ul className="service-row__deliverables">
                {service.deliverables.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </li>
          ))}
        </ol>
      </section>

      <section className="services-contact">
        <span className="editorial-micro">{t('services.eyebrow')} / 02</span>
        <p>{t('services.lead')}</p>
        <Link className="editorial-link editorial-micro" to="/contact">{t('nav.contact')} ↗</Link>
      </section>
    </main>
  );
};

export default Services;
