// src/components/Footer.js
import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

const Footer = () => {
  const { t } = useTranslation();
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <div>
          <p className="site-footer__eyebrow">{t('footer.eyebrow')}</p>
          <p className="site-footer__text">{t('footer.text')}</p>
        </div>

        <div className="site-footer__links" aria-label={t('nav.mainNav')}>
          <Link to="/projects">{t('footer.projects')}</Link>
          <Link to="/services">{t('footer.services')}</Link>
          <Link to="/contact">{t('footer.contact')}</Link>
        </div>

        <p className="site-footer__meta">{t('footer.rights', { year })}</p>
      </div>
    </footer>
  );
};

export default Footer;
