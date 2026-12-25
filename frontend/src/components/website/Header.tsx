import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import type { SupportedLang, Translations } from '../../translations';

interface HeaderProps {
  language: SupportedLang;
  setLanguage: (lang: SupportedLang) => void;
  translations: Translations;
}

const Header: React.FC<HeaderProps> = ({ language, setLanguage, translations }) => {
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleSamePageScroll = (partId: string) => {
    setIsMenuOpen(false);
    if (location.pathname !== '/') return;

    if (partId === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const element = document.getElementById(partId);
    if (element) {
      const y = element.getBoundingClientRect().top + window.scrollY - 100;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 bg-white shadow-md z-50 border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <Link
            to="/"
            onClick={() => handleSamePageScroll('home')}
            className="flex items-center space-x-2"
            aria-label="Arcgeodat - Acasă"
          >
            <img
              src="/logo-removebg.webp"
              alt="Arcgeodat Moldova"
              width={80}
              height={80}
              decoding="async"
              className="w-20 h-20 object-contain"
            />
            <div>
              <p className="text-sm text-gray-600 font-medium">{translations.tagline}</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Primary" className="hidden md:flex items-center space-x-8">
            <Link
              to="/"
              onClick={() => handleSamePageScroll('home')}
              className="text-sm font-medium text-gray-700 hover:text-blue-800 transition-colors"
            >
              {translations.nav.home}
            </Link>
            <Link
              to="/#aboutus"
              onClick={() => handleSamePageScroll('aboutus')}
              className="text-sm font-medium text-gray-700 hover:text-blue-800 transition-colors"
            >
              {translations.nav.about}
            </Link>
            <Link
              to="/#services"
              onClick={() => handleSamePageScroll('services')}
              className="text-sm font-medium text-gray-700 hover:text-blue-800 transition-colors"
            >
              {translations.nav.services}
            </Link>
            <Link
              to="/portfolio"
              className="text-sm font-medium text-gray-700 hover:text-blue-800 transition-colors"
            >
              {translations.nav.portfolio}
            </Link>
            <Link
              to="/contact"
              className="text-sm font-medium text-gray-700 hover:text-blue-800 transition-colors"
            >
              {translations.nav.contact}
            </Link>
          </nav>

          {/* Language & Mobile Menu Toggle */}
          <div className="flex items-center gap-4">
            <div className="relative">
              <select
                aria-label="Select language"
                value={language}
                onChange={(e) => setLanguage(e.target.value as SupportedLang)}
                className="text-sm appearance-none px-3 py-1.5 bg-white border border-gray-300 rounded-md shadow-sm pr-8 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
              >
                <option value="ro">RO</option>
                <option value="ru">RU</option>
                <option value="en">EN</option>
              </select>
              <div className="pointer-events-none absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-500 text-xs">
                ▼
              </div>
            </div>

            <button
              type="button"
              aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={isMenuOpen}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 rounded-md hover:bg-gray-100 text-gray-600 hover:text-blue-700 transition-colors"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200 bg-white">
            <nav aria-label="Mobile" className="flex flex-col space-y-4">
              <Link
                to="/"
                onClick={() => handleSamePageScroll('home')}
                className="text-left font-medium text-gray-700 hover:text-blue-800 transition-colors"
              >
                {translations.nav.home}
              </Link>
              <Link
                to="/#aboutus"
                onClick={() => handleSamePageScroll('aboutus')}
                className="text-left font-medium text-gray-700 hover:text-blue-800 transition-colors"
              >
                {translations.nav.about}
              </Link>
              <Link
                to="/#services"
                onClick={() => handleSamePageScroll('services')}
                className="text-left font-medium text-gray-700 hover:text-blue-800 transition-colors"
              >
                {translations.nav.services}
              </Link>
              <Link
                to="/portfolio"
                onClick={() => setIsMenuOpen(false)}
                className="text-left font-medium text-gray-700 hover:text-blue-800 transition-colors"
              >
                {translations.nav.portfolio}
              </Link>
              <Link
                to="/contact"
                onClick={() => setIsMenuOpen(false)}
                className="text-left font-medium text-gray-700 hover:text-blue-800 transition-colors"
              >
                {translations.nav.contact}
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
