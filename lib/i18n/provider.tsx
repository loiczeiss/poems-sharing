'use client';

import { I18nextProvider } from 'react-i18next';
import { useEffect, useState } from 'react';
import i18n from './config';

interface I18nProviderProps {
  children: React.ReactNode;
  initialLocale: string;
}

export function I18nProvider({ children, initialLocale }: I18nProviderProps) {
  // Ensure we don't render children until i18n is using the locale from the URL.
  // This avoids an initial render with the wrong language that can cause missingKey logs.
  const [ready, setReady] = useState(() => i18n.language === initialLocale);

  useEffect(() => {
    let mounted = true;

    const ensureLanguage = async () => {
      if (!initialLocale) return;
      if (i18n.language !== initialLocale) {
        if (mounted) setReady(false);
        try {
          await i18n.changeLanguage(initialLocale);
        } finally {
          if (mounted) setReady(true);
        }
      } else {
        if (mounted) setReady(true);
      }
    };

    ensureLanguage();
    return () => {
      mounted = false;
    };
  }, [initialLocale]);

  if (!ready) return null;
  return <I18nextProvider i18n={i18n}>{children}</I18nextProvider>;
}
