import type { MetadataRoute } from 'next';
import { countries } from '@/content/countries';
import { guides } from '@/content/guides';
import { services, visas } from '@/content/services';
import { site } from '@/lib/site';
export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ['', '/countries', '/uk-may-2027-intake', '/services', '/visa-types', '/fees', '/free-flight', '/free-assessment', '/blog', '/about', '/contact', '/gu', '/privacy-policy', '/terms-and-conditions', '/refund-policy', '/cookie-policy'];
  return [...pages, ...countries.map(c => '/countries/' + c.slug), ...services.map(s => '/services/' + s.slug), ...visas.map(v => '/visa-types/' + v.slug), ...guides.map(g => '/blog/' + g.slug)].map(p => ({ url: site.url + p }));
}
