'use client';

import { useTranslation } from 'react-i18next';
import { useRouter, usePathname } from 'next/navigation';

// Centralized locale detection hook
export function useCurrentLocale() {
  const { i18n } = useTranslation();
  return i18n.language || 'en';
}

// Get locale without hook (for non-React contexts)
export function getCurrentLocale(): string {
  // This will be used in server-side contexts
  return 'en'; // Default fallback
}

// Validate locale
export function isValidLocale(locale: string): boolean {
  return ['en', 'fr', 'nl'].includes(locale);
}

// Change locale with URL sync
export function useLocaleChange() {
  const { i18n } = useTranslation();
  const router = useRouter();
  const pathname = usePathname();

  return (newLocale: string) => {
    i18n.changeLanguage(newLocale);

    // Update URL to reflect language change
    const segments = pathname.split('/');
    segments[1] = newLocale;
    const newPath = segments.join('/');
    router.push(newPath);
  };
}

// Get locale from URL path (for server-side or edge cases)
export function getLocaleFromPath(pathname: string): string {
  const segments = pathname.split('/');
  const urlLocale = segments[1];
  return isValidLocale(urlLocale) ? urlLocale : 'en';
}

// Type-safe locale type
export type Locale = 'en' | 'fr' | 'nl';

// Available locales
export const locales: Locale[] = ['en', 'fr', 'nl'];
