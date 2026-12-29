import type { Metadata, Viewport } from 'next';
import '@fontsource-variable/anek-latin/standard.css';
import '@fontsource-variable/anek-gujarati/index.css';
import '@fontsource-variable/figtree/index.css';
import './globals.css';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { MobileBar } from '@/components/MobileBar';
import { Consent } from '@/components/Consent';
import { Ld } from '@/components/ui';
import { indexable, office, site } from '@/lib/site';

export const revalidate = 3600; // the office address changes by itself on 10 January 2027
export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: 'GoAbroadly', template: '%s | GoAbroadly' },
  description: 'Study abroad consultancy in Ahmedabad.',
  robots: indexable ? undefined : { index: false, follow: false },
};
export const viewport: Viewport = { themeColor: '#0B214A', width: 'device-width', initialScale: 1 };

export default function Layout({ children }: { children: React.ReactNode }) {
  const o = office();
  return (
    <html lang="en-IN"><body>
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <main id="main">{children}</main>
      <Footer />
      <MobileBar />
      <Consent />
      <Ld data={{
        '@context': 'https://schema.org', '@type': ['ProfessionalService', 'EducationalOrganization'], '@id': site.url + '/#org', name: site.name, legalName: site.legalName, slogan: site.tagline, url: site.url,
        logo: site.url + '/icon-512.png', image: site.url + '/opengraph-image', email: site.email, telephone: site.phone.tel, founder: { '@type': 'Person', name: site.founder.name }, foundingDate: '2025-12',
        address: { '@type': 'PostalAddress', streetAddress: o.street, addressLocality: 'Ahmedabad', addressRegion: 'Gujarat', postalCode: o.zip, addressCountry: 'IN' },
        openingHoursSpecification: { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], opens: '10:00', closes: '19:00' },
        areaServed: 'Gujarat', knowsLanguage: ['en', 'gu', 'hi'], hasMap: site.googleMaps,
      }} />
    </body></html>
  );
}
