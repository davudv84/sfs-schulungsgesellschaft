import React, { useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';

const Hero: React.FC = () => {
  const { t } = useLanguage();

  useEffect(() => {
    // Add this is beyond the scope of the JSX but would be implemented as an actual image if provided for// Actual implementation would require either an image file or CSS-based owl watermark
  }, []);

  return (
    <section className="pt-20 pb-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-sm text-gray-500 mb-4">
            {t('hero.smallText')}
          </p>
          <h1 className="mb-6 text-4xl font-serif font-bold text-gray-900 sm:text-5xl">
            {t('hero.headline')}
          </h1>
          <p className="mb-8 text-lg text-gray-600 max-w-2xl mx-auto">
            {t('hero.supportingText')}
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="#kurse" className="bg-red-600 hover:bg-red-700 text-white font-medium py-3 px-6 rounded transition-colors">
              {t('hero.viewCourses')}
            </a>
            <a href="#anmeldung" className="border border-gray-300 hover:border-gray-400 text-gray-900 font-medium py-3 px-6 rounded transition-colors">
              {t('hero.requestConsultation')}
            </a>
          </div>
        </div>
        {/* Decorative owl watermark would go here - for now we'll leave a placeholder */}
        <div className="absolute -right-10 -bottom-10 w-32 h-32 opacity-5">
          {/* This would be replaced with an actual owl watermark image or SVG */}
          <div className="w-full h-full bg-gray-200 rounded-full flex items-center justify-center">
            <span className="text-gray-400 text-xl">🦉</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
