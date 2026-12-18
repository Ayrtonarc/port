import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import './Navbar.css';

const Navbar = () => {
  const { t, i18n } = useTranslation();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname, i18n.resolvedLanguage]);

  const links = [
    { to: '/', label: t('nav.home'), end: true },
    { to: '/about', label: t('nav.about') },
    { to: '/projects', label: t('nav.projects') },
    { to: '/services', label: t('nav.services') },
  ];

  const toggleLanguage = () => {
    const next = i18n.resolvedLanguage === 'en' ? 'es' : 'en';
    i18n.changeLanguage(next);
  };

  return (
    <header className="site-nav">
      <div className="container nav-inner">
        <Link to="/" className="site-nav__brand" aria-label={t('nav.goHome')}>
          <span className="site-nav__brand-mark">{t('nav.brandMark')}</span>
          <span className="site-nav__brand-name">{t('nav.brandName')}</span>
        </Link>

        <button
          type="button"
          className="site-nav__toggle"
          aria-expanded={menuOpen}
          aria-controls="site-nav-links"
          aria-label={t(menuOpen ? 'nav.menuClose' : 'nav.menuOpen')}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className="site-nav__toggle-bar" />
          <span className="site-nav__toggle-bar" />
          <span className="site-nav__toggle-bar" />
        </button>

        <nav
          id="site-nav-links"
          className={`site-nav__links${menuOpen ? ' is-open' : ''}`}
          aria-label={t('nav.mainNav')}
        >
          <div className="site-nav__primary">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                className={({ isActive }) =>
                  `site-nav__link${isActive ? ' is-active' : ''}`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </div>

          <button
            type="button"
            className="site-nav__lang"
            onClick={toggleLanguage}
            aria-label={t('nav.switchLabel')}
          >
            {t('nav.switchTo')}
          </button>

          <NavLink
            to="/contact"
            className={({ isActive }) =>
              `site-nav__cta${isActive ? ' is-active' : ''}`
            }
          >
            {t('nav.contact')}
          </NavLink>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
