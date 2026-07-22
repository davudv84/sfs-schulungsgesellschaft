import React from 'react';
import { useLanguage } from '../context/LanguageContext';

const ContactSection: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section id="kontakt" className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            {t('contact.title')}
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          <div className="space-y-6">
            <p className="text-gray-700 whitespace-pre-line">
              {t('contact.address')}
            </p>
            <div className="space-y-3">
              <p className="flex items-start">
                <span className="flex-shrink-0 w-5 text-gray-400">📞</span>
                <span className="ml-3 text-gray-700">{t('contact.phone')}</span>
              </p>
              <p className="flex items-start">
                <span className="flex-shrink-0 w-5 text-gray-400">📧</span>
                <span className="ml-3 text-gray-700">{t('contact.email')}</span>
              </p>
              <p className="flex items-start">
                <span className="flex-shrink-0 w-5 text-gray-400">💬</span>
                <span className="ml-3 text-gray-700">{t('contact.whatsapp')}</span>
              </p>
              <p className="flex items-start">
                <span className="flex-shrink-0 w-5 text-gray-400">🕐</span>
                <span className="ml-3 text-gray-700">{t('contact.officeHours')}</span>
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <button className="w-full flex items-center justify-start gap-3 px-4 py-2 bg-gray-50 hover:bg-gray-100 text-left text-gray-700 border border-gray-200 rounded-md">
              <span className="flex-shrink-0 w-5 text-gray-400">📞</span>
              {t('contact.buttons.call')}
            </button>
            <button className="w-full flex items-center justify-start gap-3 px-4 py-2 bg-gray-50 hover:bg-gray-100 text-left text-gray-700 border border-gray-200 rounded-md">
              <span className="flex-shrink-0 w-5 text-gray-400">📧</span>
              {t('contact.buttons.email')}
            </button>
            <button className="w-full flex items-center justify-start gap-3 px-4 py-2 bg-gray-50 hover:bg-gray-100 text-left text-gray-700 border border-gray-200 rounded-md">
              <span className="flex-shrink-0 w-5 text-gray-400">💬</span>
              {t('contact.buttons.whatsapp')}
            </button>
            <button className="w-full flex items-center justify-start gap-3 px-4 py-2 bg-gray-50 hover:bg-gray-100 text-left text-gray-700 border border-gray-200 rounded-md">
              <span className="flex-shrink-0 w-5 text-gray-400">🗺️</span>
              {t('contact.buttons.directions')}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
