import type { NextConfig } from 'next';

const go = (source: string, destination: string) => ({ source, destination, permanent: true });
const config: NextConfig = {
  poweredByHeader: false,
  images: { formats: ['image/webp'] },
  async headers() {
    return [{ source: '/:path*', headers: [
      { key: 'X-Content-Type-Options', value: 'nosniff' }, { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
      { key: 'X-Frame-Options', value: 'SAMEORIGIN' }, { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
      { key: 'Strict-Transport-Security', value: 'max-age=31536000' },
    ] }];
  },
  /** Old addresses keep working, so Google and shared links are not lost. */
  async redirects() {
    return [
      go('/terms', '/terms-and-conditions'), go('/student-reviews', '/about'), go('/landing.html', '/'),
      go('/study-abroad', '/countries'), go('/study-abroad/:slug', '/countries/:slug'),
      go('/services/visa-consultation', '/services/visa-filing'), go('/services/application-assistance', '/services/university-admission'), go('/services/document-verification', '/services/visa-filing'),
      go('/services/accommodation-support', '/services/pre-departure-support'), go('/services/travel-assistance', '/services/pre-departure-support'), go('/services/post-landing-services', '/services/pre-departure-support'),
      ...['research', 'language-course', 'exchange-program'].map(v => go(`/visa-types/${v}-visa`, '/visa-types/student-visa')),
      go('/visa-types/family-sponsorship', '/visa-types/dependant-visa'),
      ...['skilled-worker-visa', 'temporary-work-visa', 'business-visa', 'self-employment-visa', 'permanent-residency', 'investor-visa'].map(v => go(`/visa-types/${v}`, '/visa-types')),
      go('/blog/navigating-student-visa-process', '/countries/uk'), go('/blog/budgeting-finances-studying-abroad', '/blog/uk-visa-bank-balance-28-days'), go('/blog/top-5-tips-adapting-education-system', '/blog/landing-at-gatwick'),
      go('/blog/pre-departure-checklist', '/blog/landing-at-gatwick'), go('/blog/finding-student-accommodation', '/services/pre-departure-support'), go('/blog/choosing-the-right-study-destination', '/countries'),
      go('/blog/choosing-your-english-test', '/blog/uk-without-ielts'), go('/blog/how-to-write-a-strong-sop', '/services/sop-writing'), go('/blog/finding-scholarships', '/services/scholarship-guidance'),
      go('/blog/education-loans-explained', '/services/education-loan-assistance'), go('/blog/visa-interview-questions', '/blog/uk-credibility-interview'), go('/blog/part-time-jobs-while-studying', '/countries/uk'),
    ];
  },
};
export default config;
