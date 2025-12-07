// Define supported locales
export const locales = ['en', 'fr', 'nl'] as const;
export type Locale = (typeof locales)[number];

// Validate locale
export function isValidLocale(locale: string): locale is Locale {
  return locales.includes(locale as Locale);
}
