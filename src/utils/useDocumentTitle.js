import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

const ROUTE_TITLE_KEYS = {
  '/': 'nav.home',
  '/about': 'nav.about',
  '/projects': 'nav.projects',
  '/services': 'nav.services',
  '/contact': 'nav.contact',
};

export default function useDocumentTitle() {
  const { t, i18n } = useTranslation();
  const { pathname } = useLocation();

  useEffect(() => {
    const key = ROUTE_TITLE_KEYS[pathname];
    document.title = key
      ? `${t(key)} · Ayrton Santos`
      : 'Ayrton Santos · AI Engineer & Backend Developer';
  }, [pathname, t, i18n.resolvedLanguage]);
}
