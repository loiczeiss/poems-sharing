import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import HttpBackend from 'i18next-http-backend';

// Declare the namespaces available in the project
const ns = ['common', 'home'] as const;

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  // Load translation files over HTTP from public/locales/[lng]/[ns].json
  .use(HttpBackend)
  .init({
    fallbackLng: 'en',
    supportedLngs: ['en', 'fr', 'nl'],
    nonExplicitSupportedLngs: true, // map en-US -> en
    load: 'languageOnly', // only use language codes without region
    ns: ns as unknown as string[],
    defaultNS: 'common',
    debug: process.env.NODE_ENV === 'development',
    interpolation: {
      escapeValue: false, // React already escapes values
    },
    detection: {
      // Trust the locale segment in the URL to avoid races and stale localStorage values
      order: ['path'],
      lookupFromPathIndex: 0,
      lookupFromSubdomainIndex: 0,
      caches: [],
    },
    backend: {
      // Ensure your JSON files are placed under public/locales/{lng}/{ns}.json
      loadPath: '/locales/{{lng}}/{{ns}}.json',
    },
    react: {
      useSuspense: true,
    },
  });

export default i18n;
