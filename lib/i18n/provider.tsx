'use client';

import { I18nextProvider } from 'react-i18next';
import { useEffect } from 'react';
import i18n from './config';

interface I18nProviderProps {
  children: React.ReactNode;
  initialLocale: string;
}

export function I18nProvider({ children, initialLocale }: I18nProviderProps) {
  useEffect(() => {
    // Set initial language from i18n detection
    if (initialLocale && i18n.language !== initialLocale) {
      i18n.changeLanguage(initialLocale);
    }
  }, [initialLocale]);

  return <I18nextProvider i18n={i18n}>{children}</I18nextProvider>;
}
