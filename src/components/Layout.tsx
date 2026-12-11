import React, {useEffect, useState} from 'react';
import {useLanguage} from '../context/LanguageContext';
import {PageRoute, useRouter} from '../context/RouterContext';
import {BrandLogo} from './BrandLogo';

interface NavItem {
  route: PageRoute;
  ar: string;
  fr: string;
}

const NAV_ITEMS: NavItem[] = [
  {route: 'home', ar: 'الرئيسية', fr: 'Accueil'},
  {route: 'about', ar: 'من نحن', fr: 'À propos'},
  {route: 'languages', ar: 'اللغات', fr: 'Langues'},
  {route: 'it-courses', ar: 'الإعلام الآلي', fr: 'Informatique'},
  {route: 'academic-support', ar: 'دروس الدعم', fr: 'Soutien scolaire'},
  {route: 'training', ar: 'الدورات', fr: 'Formations'},
  {route: 'contact', ar: 'اتصل بنا', fr: 'Contact'},
];

function LanguageSwitcher({surface = 'muted'}: {surface?: 'muted' | 'white'}) {
  const {lang, setLang} = useLanguage();
  return (
    <div
      className={`inline-flex items-center rounded border border-outline-variant p-0.5 ${
        surface === 'muted' ? 'bg-surface-muted' : 'bg-surface'
      }`}
      role="group"
      aria-label="Language switcher"
    >
      <button
        type="button"
        onClick={() => setLang('ar')}
        aria-pressed={lang === 'ar'}
        className={`px-2.5 py-1 rounded-sm font-label text-label-sm transition-colors duration-state-change whitespace-nowrap cursor-pointer ${
          lang === 'ar'
            ? 'bg-primary text-on-primary'
            : 'text-on-surface-muted hover:text-primary'
        }`}
      >
        العربية
      </button>
      <button
        type="button"
        onClick={() => setLang('fr')}
        aria-pressed={lang === 'fr'}
        className={`px-2.5 py-1 rounded-sm font-label text-label-sm transition-colors duration-state-change whitespace-nowrap cursor-pointer ${
          lang === 'fr'
            ? 'bg-primary text-on-primary'
            : 'text-on-surface-muted hover:text-primary'
        }`}
      >
        FR
      </button>
    </div>
  );
}

export function Layout({children}: {children: React.ReactNode}) {
  const {t} = useLanguage();
  const {route, navigate} = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [route]);

  const handleLinkClick = (e: React.MouseEvent, target: PageRoute) => {
    e.preventDefault();
    navigate(target);
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface font-body">
      {/* Sticky Header */}
      <header className="sticky top-0 z-50 bg-surface border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl h-20 flex items-center justify-between gap-gutter-md">
          {/* Original Logo */}
          <a
            href="/"
            onClick={(e) => handleLinkClick(e, 'home')}
            className="flex items-center shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm"
            aria-label="ICOSIUM School"
          >
            <BrandLogo className="h-10 w-auto object-contain" alt="ICOSIUM School Logo" />
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-gutter-lg" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => {
              const active = route === item.route;
              return (
                <a
                  key={item.route}
                  href={`/${item.route === 'home' ? '' : item.route}`}
                  onClick={(e) => handleLinkClick(e, item.route)}
                  aria-current={active ? 'page' : undefined}
                  className={`font-label text-label-md py-1 whitespace-nowrap shrink-0 transition-colors duration-state-change ${
                    active
                      ? 'text-primary border-b-2 border-primary'
                      : 'text-on-surface-muted hover:text-primary'
                  }`}
                >
                  {t(item.ar, item.fr)}
                </a>
              );
            })}
          </nav>

          {/* Header Actions */}
          <div className="flex items-center gap-gutter-sm shrink-0">
            <LanguageSwitcher surface="muted" />

            <a
              href="/catalog"
              onClick={(e) => handleLinkClick(e, 'catalog')}
              className={`hidden sm:inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-2.5 rounded font-label text-label-md transition-colors duration-state-change whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                route === 'catalog'
                  ? 'bg-primary-deep text-on-primary'
                  : 'bg-primary text-on-primary hover:bg-primary-deep'
              }`}
            >
              <span>{t('اكتشف الدورات', 'Découvrir les cours')}</span>
            </a>

            {/* Mobile Menu Toggle */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded bg-surface-muted text-on-surface border border-outline-variant hover:bg-surface-tinted hover:text-primary cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                {mobileMenuOpen ? 'close' : 'menu'}
              </span>
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-outline-variant bg-surface px-gutter-md py-gutter-md">
            <nav className="flex flex-col gap-gutter-sm" aria-label="Mobile navigation">
              {NAV_ITEMS.map((item) => {
                const active = route === item.route;
                return (
                  <a
                    key={item.route}
                    href={`/${item.route === 'home' ? '' : item.route}`}
                    onClick={(e) => handleLinkClick(e, item.route)}
                    className={`px-3 py-2 rounded font-label text-label-lg transition-colors duration-state-change ${
                      active
                        ? 'bg-surface-tinted text-primary'
                        : 'text-on-surface hover:bg-surface-muted'
                    }`}
                  >
                    {t(item.ar, item.fr)}
                  </a>
                );
              })}
              <a
                href="/catalog"
                onClick={(e) => handleLinkClick(e, 'catalog')}
                className="mt-2 inline-flex items-center justify-center px-gutter-md py-3 rounded bg-primary text-on-primary font-label text-label-lg hover:bg-primary-deep transition-colors duration-state-change"
              >
                {t('اكتشف الدورات', 'Découvrir les cours')}
              </a>
            </nav>
          </div>
        )}
      </header>

      {/* Page Main Content */}
      <main className="flex-1 flex flex-col">{children}</main>

      {/* Footer */}
      <footer className="bg-surface-muted border-t border-outline-variant py-section-sm">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-xl">
          <div className="flex flex-col gap-gutter-md">
            <a
              href="/"
              onClick={(e) => handleLinkClick(e, 'home')}
              className="self-start bg-surface p-1 rounded border border-outline-variant"
              aria-label="ICOSIUM School"
            >
              <BrandLogo className="h-10 w-auto object-contain" alt="ICOSIUM School Logo" />
            </a>
            <p className="font-body text-body-sm text-on-surface-muted">
              {t(
                'ICOSIUM — فضاء للتعلم وتطوير المهارات.',
                'ICOSIUM — Un espace pour apprendre et développer ses compétences.',
              )}
            </p>
          </div>

          <div className="flex flex-col gap-gutter-sm">
            <h3 className="font-title text-title-md text-on-surface">
              {t('البرامج التعليمية', 'Programmes')}
            </h3>
            <a
              href="/languages"
              onClick={(e) => handleLinkClick(e, 'languages')}
              className="font-body text-body-sm text-on-surface-muted hover:text-primary transition-colors duration-state-change"
            >
              {t('تعليم اللغات', 'Apprentissage des langues')}
            </a>
            <a
              href="/it-courses"
              onClick={(e) => handleLinkClick(e, 'it-courses')}
              className="font-body text-body-sm text-on-surface-muted hover:text-primary transition-colors duration-state-change"
            >
              {t('الإعلام الآلي', 'Informatique')}
            </a>
            <a
              href="/academic-support"
              onClick={(e) => handleLinkClick(e, 'academic-support')}
              className="font-body text-body-sm text-on-surface-muted hover:text-primary transition-colors duration-state-change"
            >
              {t('دروس الدعم', 'Cours de soutien')}
            </a>
            <a
              href="/training"
              onClick={(e) => handleLinkClick(e, 'training')}
              className="font-body text-body-sm text-on-surface-muted hover:text-primary transition-colors duration-state-change"
            >
              {t('الدورات التكوينية', 'Formations')}
            </a>
          </div>

          <div className="flex flex-col gap-gutter-sm">
            <h3 className="font-title text-title-md text-on-surface">
              {t('روابط سريعة', 'Liens rapides')}
            </h3>
            <a
              href="/about"
              onClick={(e) => handleLinkClick(e, 'about')}
              className="font-body text-body-sm text-on-surface-muted hover:text-primary transition-colors duration-state-change"
            >
              {t('من نحن', 'À propos')}
            </a>
            <a
              href="/catalog"
              onClick={(e) => handleLinkClick(e, 'catalog')}
              className="font-body text-body-sm text-on-surface-muted hover:text-primary transition-colors duration-state-change"
            >
              {t('دليل الدورات', 'Catalogue des cours')}
            </a>
            <a
              href="/registration"
              onClick={(e) => handleLinkClick(e, 'registration')}
              className="font-body text-body-sm text-on-surface-muted hover:text-primary transition-colors duration-state-change"
            >
              {t('التسجيل والاستفسارات', 'Inscriptions et demandes')}
            </a>
            <a
              href="/contact"
              onClick={(e) => handleLinkClick(e, 'contact')}
              className="font-body text-body-sm text-on-surface-muted hover:text-primary transition-colors duration-state-change"
            >
              {t('اتصل بنا', 'Contact')}
            </a>
          </div>

          <div className="flex flex-col gap-gutter-sm">
            <h3 className="font-title text-title-md text-on-surface">
              {t('التواصل والموقع', 'Contact & Localisation')}
            </h3>
            <p className="font-body text-body-sm text-on-surface-muted">
              02 Boulevard Mokhtari Ali, Boufarik, Blida, Algeria
            </p>
            <a
              href="tel:028377649"
              className="font-label text-label-md text-primary hover:text-primary-deep self-start"
              dir="ltr"
            >
              028 37 76 49
            </a>
            <div className="flex items-center gap-gutter-sm pt-1">
              <a
                href="https://www.facebook.com/icosiumschoool/?locale=ar_AR"
                target="_blank"
                rel="noopener noreferrer"
                className="font-label text-label-sm text-primary hover:underline"
              >
                Facebook
              </a>
              <span className="text-on-surface-muted" aria-hidden="true">
                •
              </span>
              <a
                href="/contact"
                onClick={(e) => handleLinkClick(e, 'contact')}
                className="font-label text-label-sm text-on-surface-muted hover:text-primary transition-colors duration-state-change"
              >
                {t('روابط التواصل', 'Réseaux sociaux')}
              </a>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl mt-gutter-xl pt-gutter-lg border-t border-outline-variant flex flex-col sm:flex-row items-center justify-between gap-gutter-md">
          <p className="font-body text-body-sm text-on-surface-muted">
            {t('© ICOSIUM School — بوفاريك، البليدة', '© ICOSIUM School — Boufarik, Blida')}
          </p>
          <LanguageSwitcher surface="white" />
        </div>
      </footer>
    </div>
  );
}
