import Link from 'next/link';
import Image from 'next/image';
import { countries, type Country } from '@/content/countries';

export const art = (slug: string) => `/countries/${slug}.${slug === 'sweden' || slug === 'dubai' ? 'svg' : 'webp'}`;

export const CountryCard = ({ c, big }: { c: Country; big?: boolean }) => (
  <Link href={`/countries/${c.slug}`} className={'ccard' + (big ? ' ccard-big' : '')} style={{ ['--ink' as string]: c.ink }}>
    <Image src={art(c.slug)} unoptimized={art(c.slug).endsWith('svg')} alt="" width={640} height={480} sizes={big ? '(max-width:800px) 100vw, 560px' : '(max-width:800px) 50vw, 280px'} />
    <span className="ccard-t"><b>{c.name}</b><span>{c.line}</span></span>
  </Link>
);
export const CountryGrid = ({ list = countries }: { list?: Country[] }) => <div className="cgrid">{list.map((c, i) => <CountryCard key={c.slug} c={c} big={i === 0 && c.slug === 'uk'} />)}
  {list === countries && <Link href="/free-assessment" className="ccard ccard-ask"><b>Not sure yet?</b><span>Six questions. We tell you if the UK fits, and what to look at if it does not.</span></Link>}</div>;
