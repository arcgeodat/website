import React, { Suspense, lazy, useEffect, useState } from 'react';
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
  useLocation,
  useNavigate,
} from 'react-router-dom';

import ErrorBoundary from './components/ErrorBoundary';
import Header from './components/website/Header';
import Hero from './components/website/Hero';
import About from './components/website/About';
import License from './components/website/License';
import Services from './components/website/Services';
import Footer from './components/website/Footer';
import SEO from './components/seo/SEO';
import {
  localBusinessSchema,
  websiteSchema,
  breadcrumb,
  contactPageSchema,
} from './components/seo/schema';
import { translations, type SupportedLang } from './translations';

const PortfolioPage = lazy(() => import('./components/website/Portfolio'));
const Contact = lazy(() => import('./components/website/Contact'));

const isSupportedLang = (value: string | null): value is SupportedLang =>
  value === 'ro' || value === 'en' || value === 'ru';

const getInitialLanguage = (): SupportedLang => {
  if (typeof window !== 'undefined') {
    const urlLang = new URLSearchParams(window.location.search).get('lang');
    if (isSupportedLang(urlLang)) {
      return urlLang;
    }
    const saved = localStorage.getItem('arcgeodat_lang');
    if (isSupportedLang(saved)) {
      return saved;
    }
  }
  return 'ro';
};

const PageLoader: React.FC = () => (
  <div className="min-h-screen flex items-center justify-center bg-slate-50">
    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-800" />
  </div>
);

const ScrollManager: React.FC = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = hash.slice(1);
      const scrollToTarget = () => {
        const element = document.getElementById(id);
        if (element) {
          const y = element.getBoundingClientRect().top + window.scrollY - 100;
          window.scrollTo({ top: y, behavior: 'smooth' });
        }
      };
      requestAnimationFrame(scrollToTarget);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [pathname, hash]);

  return null;
};

const AppRoutes: React.FC = () => {
  const [language, setLanguageState] = useState<SupportedLang>(getInitialLanguage);
  const location = useLocation();
  const navigate = useNavigate();

  // Keep state in sync if the user navigates to a URL containing ?lang=
  useEffect(() => {
    const urlLang = new URLSearchParams(location.search).get('lang');
    if (isSupportedLang(urlLang) && urlLang !== language) {
      setLanguageState(urlLang);
      localStorage.setItem('arcgeodat_lang', urlLang);
    }
  }, [location.search, language]);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const setLanguage = (lang: SupportedLang) => {
    setLanguageState(lang);
    localStorage.setItem('arcgeodat_lang', lang);

    const params = new URLSearchParams(location.search);
    if (lang === 'ro') {
      params.delete('lang');
    } else {
      params.set('lang', lang);
    }
    const search = params.toString();
    navigate(
      {
        pathname: location.pathname,
        search: search ? `?${search}` : '',
        hash: location.hash,
      },
      { replace: true }
    );
  };

  const t = translations[language];

  return (
    <>
      <ScrollManager />
      <ErrorBoundary>
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route
              path="/"
              element={
                <>
                  <SEO
                    title={t.seo.homeTitle}
                    description={t.seo.homeDescription}
                    path="/"
                    lang={language}
                    keywords={t.seo.homeKeywords}
                    jsonLd={[localBusinessSchema, websiteSchema]}
                  />
                  <Header language={language} setLanguage={setLanguage} translations={t} />
                  <main id="main-content">
                    <Hero translations={t} />
                    <About translations={t} />
                    <License translations={t} />
                    <Services translations={t} />
                  </main>
                  <Footer translations={t} />
                </>
              }
            />

            <Route
              path="/portfolio"
              element={
                <>
                  <SEO
                    title={t.seo.portfolioTitle}
                    description={t.seo.portfolioDescription}
                    path="/portfolio"
                    lang={language}
                    noindex
                    keywords={t.seo.portfolioKeywords}
                    jsonLd={breadcrumb([
                      { name: t.nav.home, path: '/' },
                      { name: t.nav.portfolio, path: '/portfolio' },
                    ])}
                  />
                  <Header language={language} setLanguage={setLanguage} translations={t} />
                  <main id="main-content" className="flex-grow">
                    <PortfolioPage translations={t} />
                  </main>
                  <Footer translations={t} />
                </>
              }
            />

            <Route
              path="/contact"
              element={
                <>
                  <SEO
                    title={t.seo.contactTitle}
                    description={t.seo.contactDescription}
                    path="/contact"
                    lang={language}
                    keywords={t.seo.contactKeywords}
                    jsonLd={[
                      contactPageSchema,
                      breadcrumb([
                        { name: t.nav.home, path: '/' },
                        { name: t.nav.contact, path: '/contact' },
                      ]),
                    ]}
                  />
                  <Header language={language} setLanguage={setLanguage} translations={t} />
                  <main id="main-content" className="flex-grow">
                    <Contact translations={t} />
                  </main>
                  <Footer translations={t} />
                </>
              }
            />

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </ErrorBoundary>
    </>
  );
};

function App() {
  return (
    <Router>
      <AppRoutes />
    </Router>
  );
}

export default App;
