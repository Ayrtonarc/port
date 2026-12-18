import React from 'react';
import { useTranslation } from 'react-i18next';
import './EditorialPages.css';

const Contact = () => {
  const { t } = useTranslation();
  const contactMethods = t('contact.methods', { returnObjects: true });
  const asideItems = t('contact.asideItems', { returnObjects: true });

  return (
    <main className="page-shell editorial-page editorial-page--contact">
      <header className="editorial-page__header">
        <span className="editorial-micro">{t('contact.eyebrow')} / 01</span>
        <h1 className="editorial-page__title">{t('contact.title')}</h1>
        <p className="editorial-page__lead">{t('contact.lead')}</p>
      </header>

      <div className="contact-spread">
        <section className="contact-catalog" aria-label={t('contact.eyebrow')}>
          <ol className="contact-list">
            {contactMethods.map((method, index) => {
              const isExternal = method.link.startsWith('http');

              return (
                <li className="contact-row" key={`${method.title}-${index}`}>
                  <span className="contact-row__number editorial-micro">{String(index + 1).padStart(2, '0')}</span>
                  <div className="contact-row__copy">
                    <span className="contact-method__label editorial-micro">{method.label}</span>
                    <h2>{method.title}</h2>
                    <p>{method.description}</p>
                  </div>
                  <a
                    className="contact-row__link editorial-micro"
                    href={method.link}
                    target={isExternal ? '_blank' : undefined}
                    rel={isExternal ? 'noopener noreferrer' : undefined}
                  >
                    {method.linkText} ↗
                  </a>
                </li>
              );
            })}
          </ol>
        </section>

        <aside className="contact-approach">
          <span className="editorial-micro">{t('contact.asideKicker')} / 02</span>
          <ul>
            {asideItems.map((item, index) => (
              <li key={item}>
                <span className="editorial-micro">{String(index + 1).padStart(2, '0')}</span>
                <p>{item}</p>
              </li>
            ))}
          </ul>
          <a className="contact-approach__email editorial-micro" href="mailto:ayrtonarc@gmail.com">
            {t('contact.sendEmail')} ↗
          </a>
        </aside>
      </div>
    </main>
  );
};

export default Contact;
