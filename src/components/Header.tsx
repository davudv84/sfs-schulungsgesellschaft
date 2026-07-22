import React from 'react';
import { useLanguage } from '../context/LanguageContext';

const Header: React.FC = () => {
  const { t, language, setLanguage } = useLanguage();

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between py-4">
          <div className="flex items-center space-x-3">
            {/* Logo placeholder */}
            <div className="h-12 w-12 bg-gray-200 rounded flex items-center justify-center">
              <span className="text-gray-600 font-bold">SFS</span>
            </div>
            <span className="hidden md:block text-xl font-serif font-bold text-gray-900">
              {t('header.schoolName')}
            </span>
          </div>

          <nav className="hidden md:flex md:space-x-8 mt-4 md:mt-0">
            <a href="#kurse" className="text-gray-600 hover:text-gray-900 transition-colors">
              {t('header.nav.courses')}
            </a>
            <a href="#anmeldung" className="text-gray-600 hover:text-gray-900 transition-colors">
              {t('header.nav.registration')}
            </a>
            <a href="#kontakt" className="text-gray-600 hover:text-gray-900 transition-colors">
              {t('header.nav.contact')}
            </a>
          </nav>

          <div className="flex items-center space-x-4 mt-4 md:mt-0">
            {/* Language selector */}
            <div className="relative">
              <button className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors">
                <span>{t('header.languageSelector')}</span>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              <div className="absolute right-0 mt-2 w-56 bg-white border border-gray-200 rounded-md shadow-lg py-1 z-20 hidden md:hidden">
                <button onClick={() => setLanguage('de')}
                  className={`w-full text-left px-3 py-2 text-sm ${language === 'de' ? 'bg-gray-100' : ''}`}
                >
                  Deutsch
                </button>
                <button onClick={() => setLanguage('en')}
                  className={`w-full text-left px-3 py-2 text-sm ${language === 'en' ? 'bg-gray-100' : ''}`}
                >
                  English
                </button>
                <button onClick={() => setLanguage('uk')}
                  className={`w-full text-left px-3 py-2 text-sm ${language === 'uk' ? 'bg-gray-100' : ''}`}
                >
                  Українська
                </button>
                <button onClick={() => setLanguage('sr')}
                  className={`w-full text-left px-3 py-2 text-sm ${language === 'sr' ? 'bg-gray-100' : ''}`}
                >
                  Српски
                </button>
                <button onClick={() => setLanguage('ar')}
                  className={`w-full text-left px-3 py-2 text-sm ${language === 'ar' ? 'bg-gray-100' : ''}`}
                >
                  العربية
                </button>
                <button onClick={() => setLanguage('ru')}
                  className={`w-full text-left px-3 py-2 text-sm ${language === 'ru' ? 'bg-gray-100' : ''}`}
                >
                  Русский
                </button>
                <button onClick={() => setLanguage('tr')}
                  className={`w-full text-left px-3 py-2 text-sm ${language === 'tr' ? 'bg-gray-100' : ''}`}
                >
                  Türkçe
                </button>
              </div>
            </div>

            {/* CTA Button */}
            <a href="#anmeldung" className="bg-red-600 hover:bg-red-700 text-white font-medium py-2 px-4 rounded transition-colors">
              {t('header.ctaButton')}
            </a>
          </div>

          {/* Mobile menu button */}
          <button className="md:hidden flex items-center p-2 text-gray-600 hover:text-gray-900 transition-colors">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
