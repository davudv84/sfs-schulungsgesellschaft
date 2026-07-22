import React from 'react';
import { useLanguage } from '../context/LanguageContext';

const Footer: React.FC = () => {
  const { t } = useLanguage();

  return (
    <footer className="bg-gray-900 text-gray-200 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-4 text-sm">
          <div>
            <h3 className="mb-4 text-white font-serif font-bold">{t('header.schoolName')}</h3>
            <p className="text-gray-300 whitespace-pre-line">
              SFS Schulungsgesellschaft mbH<br />
              Mülheimer Str. 6<br />
              46049 Oberhausen
            </p>
          </div>

          <div>
            <h4 className="mb-3 text-white font-medium">{t('footer.nav.courses')}</h4>
            <p className="space-y-1">
              <a href="#kurse" className="hover:text-white transition-colors">{t('header.nav.courses')}</a>
              <a href="#anmeldung" className="hover:text-white transition-colors">{t('header.nav.registration')}</a>
              <a href="#kontakt" className="hover:text-white transition-colors">{t('header.nav.contact')}</a>
            </p>
          </div>

          <div>
            <h4 className="mb-3 text-white font-medium">{t('footer.nav.impressum')}</h4>
            <p className="space-y-1">
              <a href="#" className="hover:text-white transition-colors">{t('footer.nav.impressum')}</a>
              <a href="#" className="hover:text-white transition-colors">{t('footer.nav.privacy')}</a>
            </p>
          </div>

          <div>
            <h4 className="mb-3 text-white font-medium">Social</h4>
            <p className="space-y-1">
              {/* Placeholder for social links */}
              <a href="#" className="hover:text-white transition-colors">Facebook</a>
              <a href="#" className="hover:text-white transition-colors">Instagram</a>
            </p>
          </div>
        </div>

        <div className="mt-8 pt-4 border-t border-gray-700 text-center text-xs">
          <p className="text-gray-400">
            {t('footer.copyright')}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
