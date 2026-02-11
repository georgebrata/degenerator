/**
 * i18next configuration for internationalization
 */

import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import enTranslations from './locales/en.json';

export const defaultNS = 'common';
export const resources = {
  en: {
    common: enTranslations.common,
    landing: enTranslations.landing,
    agents: enTranslations.agents,
    soul: enTranslations.soul,
  },
} as const;

/**
 * Initializes i18next with default configuration
 */
export const initI18n = (): typeof i18n => {
  i18n.use(initReactI18next).init({
    resources,
    lng: 'en',
    fallbackLng: 'en',
    defaultNS,
    ns: ['common', 'landing', 'agents', 'soul'],
    interpolation: {
      escapeValue: false, // React already escapes values
    },
    react: {
      useSuspense: true,
    },
  });

  return i18n;
};

export default i18n;
