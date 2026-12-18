import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import './EditorialPages.css';

const NotFound = () => {
  const { t } = useTranslation();

  return (
    <main className="page-shell editorial-page editorial-page--not-found">
      <header className="editorial-page__header">
        <span className="editorial-micro">404</span>
        <h1 className="editorial-page__title">{t('not_found.title')}</h1>
        <p className="editorial-page__lead">{t('not_found.message')}</p>
        <div className="editorial-page__actions">
          <Link className="editorial-link editorial-micro" to="/">
            {t('not_found.back_home')} ↗
          </Link>
        </div>
      </header>
    </main>
  );
};

export default NotFound;
