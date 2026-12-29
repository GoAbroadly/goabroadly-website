import type { Metadata } from 'next';
import { site } from './site';

/** Title, description, canonical and share data for one page. */
export function meta(path: string, title: string, description: string, extra: Metadata = {}): Metadata {
  return {
    title, description,
    alternates: { canonical: path },
    openGraph: { title, description, url: site.url + path, siteName: site.name, type: 'website', locale: 'en_IN', images: ['/opengraph-image'] },
    twitter: { card: 'summary_large_image', title, description, images: ['/opengraph-image'] },
    ...extra,
  };
}
