# Internationalization (i18n) with [locale] Directory Structure

This directory contains the internationalization setup for the application, supporting English and French languages using Next.js 13+ App Router with locale-based routing.

## Structure

```
src/
├── app/
│   ├── [locale]/              # Locale-based routing
│   │   ├── layout.tsx         # Locale layout with i18n provider
│   │   ├── page.tsx           # Home page for each locale
│   │   └── entity/
│   │       └── page.tsx       # Entity page for each locale
│   ├── layout.tsx             # Root layout (for API routes and redirects)
│   ├── page.tsx               # Root redirect to default locale
│   └── api/                   # API routes (no localization needed)
├── lib/i18n/
│   ├── context.tsx            # I18n context with locale routing
│   ├── translations/
│   │   ├── en.json           # English translations
│   │   └── fr.json           # French translations
│   └── README.md             # This documentation
└── middleware.ts              # Locale detection and routing
```

## URL Structure

The application now uses locale-based URLs:

- `/` → redirects to `/en` (default locale)
- `/en` → English version
- `/fr` → French version
- `/en/entity` → English entity page
- `/fr/entity` → French entity page

## Key Features

### 1. Automatic Locale Detection

The middleware automatically detects the user's preferred language from the `Accept-Language` header and redirects to the appropriate locale.

### 2. URL-Based Language Switching

Language changes are reflected in the URL, making the app SEO-friendly and allowing users to bookmark localized pages.

### 3. Locale Validation

Invalid locales automatically trigger a 404 page.

## Implementation Details

### Middleware (`middleware.ts`)

```typescript
export function middleware(request: NextRequest) {
  // Detects locale from URL or Accept-Language header
  // Redirects to appropriate locale URL
}
```

### Locale Layout (`app/[locale]/layout.tsx`)

- Validates the locale parameter
- Sets up the I18nProvider with the initial locale
- Sets the HTML lang attribute correctly

### Updated I18n Context

- Integrates with Next.js routing
- Language changes update the URL
- Syncs with URL changes (browser back/forward)

## Usage

### 1. Using the useI18n hook

```tsx
import { useI18n } from '@/lib/i18n/context';

function MyComponent() {
  const { language, setLanguage, t } = useI18n();

  return (
    <div>
      <p>{t('intro.title')}</p>
      <select value={language} onChange={(e) => setLanguage(e.target.value)}>
        <option value="en">English</option>
        <option value="fr">Français</option>
      </select>
    </div>
  );
}
```

### 2. Navigation with Locale

```tsx
import { useRouter, usePathname } from 'next/navigation';

function MyComponent() {
  const router = useRouter();
  const pathname = usePathname();

  const navigateToPage = () => {
    const currentLocale = pathname.split('/')[1] || 'en';
    router.push(`/${currentLocale}/some-page`);
  };
}
```

### 3. Static Generation with Locales

```tsx
// Generate static params for all locales
export async function generateStaticParams() {
  return [{ locale: 'en' }, { locale: 'fr' }];
}
```

## Benefits of Locale-Based Routing

1. **SEO Friendly**: Each language has its own URL
2. **Bookmarkable**: Users can bookmark pages in their preferred language
3. **Browser History**: Back/forward buttons work correctly with language changes
4. **Server-Side Rendering**: Initial page load shows correct language
5. **Search Engine Indexing**: Different languages can be indexed separately

## Adding New Languages

1. Add the new locale to `middleware.ts`:

   ```typescript
   const locales = ['en', 'fr', 'es']; // Add 'es'
   ```

2. Add translations file:

   ```
   src/lib/i18n/translations/es.json
   ```

3. Update the context and layout types:

   ```typescript
   export const locales = ['en', 'fr', 'es'] as const;
   ```

4. Update language selector in components

## Migration from Previous System

The new system automatically handles:

- URL-based locale detection
- Browser language preferences
- Locale persistence through URLs (no localStorage needed)
- SEO optimization for multiple languages

All existing translation keys remain the same, only the routing mechanism has changed.
