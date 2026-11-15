import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import en from './en.json';
import ar from './ar.json';
import am from './am.json';
import om from './om.json';

const savedLanguage = localStorage.getItem('noordaily_lang') || 'en';

i18n
  .use(initReactI18next)
  .init({
    resources: {
      en: { translation: en },
      ar: { translation: ar },
      am: { translation: am },
      om: { translation: om }
    },
    lng: savedLanguage,
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false
    }
  });

export const updateDocumentDirection = (lng) => {
  const dir = lng === 'ar' ? 'rtl' : 'ltr';
  document.documentElement.dir = dir;
  document.documentElement.lang = lng;
};

// Set initial direction
updateDocumentDirection(savedLanguage);

i18n.on('languageChanged', (lng) => {
  localStorage.setItem('noordaily_lang', lng);
  updateDocumentDirection(lng);
});

export default i18n;

