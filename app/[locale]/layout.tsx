import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import { I18nProvider } from '@/lib/i18n/provider';
import { isValidLocale } from '@/lib/i18n/server-utils';

// import { generatePageMetadata, HOME_METADATA } from '@/lib/metadata';

//
// export async function generateMetadata({params}: { params: Promise<{ locale: string }> }): Promise<Metadata> {
//     const {locale} = await params;

//     const metadata = HOME_METADATA[locale as keyof typeof HOME_METADATA] || HOME_METADATA.en;
//
//     return generatePageMetadata(
//         metadata.title,
//         metadata.description,
//         locale,
//         '',
//         '/core-animation-images/glyphIntro.png',
//     );
// }

export default async function LocaleLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: { locale: string };
}>) {
  const { locale } =  await params

    // Validate the locale parameter using centralized validation
  if (!isValidLocale(locale)) {
    notFound();
  }

  return (
    <I18nProvider initialLocale={locale}>
      <Suspense fallback={null}>{children}</Suspense>
    </I18nProvider>
  );
}
