// Server-side locale utilities (no React hooks)

// Validate locale
export function isValidLocale(locale: string): boolean {
  return ['en', 'fr', 'nl'].includes(locale);
}

// Get locale from URL path (for server-side contexts)
export function getLocaleFromPath(pathname: string): string {
  const segments = pathname.split('/');
  const urlLocale = segments[1];
  return isValidLocale(urlLocale) ? urlLocale : 'en';
}

// Type-safe locale type
export type Locale = 'en' | 'fr' | 'nl';

// Available locales
export const locales: Locale[] = ['en', 'fr', 'nl'];

// Generate static params for all supported locales
export function generateLocaleParams() {
  return locales.map((locale) => ({ locale }));
}
