import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { art } from '@/components/CountryGrid';
import { FlightTicket } from '@/components/Money';
import { Close, Faqs, PageHead } from '@/components/ui';
import { byCountry, countries } from '@/content/countries';
import { byGuide } from '@/content/guides';
import { meta } from '@/lib/meta';
import { site } from '@/lib/site';

type P = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => countries.map(c => ({ slug: c.slug }));
export async function generateMetadata({ params }: P) { const c = byCountry((await params).slug); return c ? meta(`/countries/${c.slug}`, c.seoTitle, c.seoDesc) : {}; }
const ukGuides = ['uk-visa-bank-balance-28-days', 'uk-study-gap', 'uk-without-ielts', 'uk-graduate-visa-18-months', 'uk-credibility-interview', 'uk-visa-refusal-reapply'];

export default async function Page({ params }: P) {
  const c = byCountry((await params).slug); if (!c) notFound();
  const uk = c.slug === 'uk', the = c.the || c.name;
  return <div style={{ ['--ink' as string]: c.ink }}>
    <PageHead crumbs={[['Countries', '/countries'], [c.name]]} h1={uk ? 'Study in the UK from Ahmedabad' : `Study in ${the}`} side={<Image className="post" src={art(c.slug)} unoptimized={art(c.slug).endsWith('svg')} alt="" width={640} height={480} priority sizes="(max-width:800px) 100vw, 460px" />}>
      <p className="lead">{c.line}</p><p>{c.intro}</p>
      <div className="row"><Link className="btn" href="/free-assessment">{uk ? 'Check my chances' : 'Book a free call'}</Link>{uk && <Link className="btn btn-line" href="/uk-may-2027-intake">May 2027 intake</Link>}</div>
    </PageHead>
    <section className="sec sec-t"><div className="wrap">
      <h2>The numbers that matter</h2>
      <dl className="facts">{c.facts.map(f => <div key={f.k}><dt>{f.k}</dt><dd>{f.v}</dd>{f.note && <dd className="fn">{f.note}</dd>}</div>)}</dl>
      <p className="fine">Checked on {site.factsChecked}. Official page: <a href={c.source.url}>{c.source.label}</a>. Rules change, so confirm before you pay or apply.</p>
    </div></section>
    <section className="sec tint"><div className="wrap two">
      <div><h2>Good choice if</h2><ul className="yes">{c.goodFor.map(x => <li key={x}>{x}</li>)}</ul></div>
      <div><h2>Think twice if</h2><ul className="todo">{c.thinkTwice.map(x => <li key={x}>{x}</li>)}</ul></div>
    </div></section>
    {uk && <section className="sec navy"><div className="wrap flysec"><div><h2>₹0 fee, and a free flight after your visa</h2><p>This offer is for UK student visas through GoAbroadly.</p></div><FlightTicket /></div></section>}
    <section className="sec"><div className="wrap split"><h2 className="stick">Mistakes that cost {uk ? 'UK students' : 'students'} an intake</h2><dl className="mist">{c.mistakes.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl></div></section>
    {uk && <section className="sec tint"><div className="wrap"><h2>Read before you apply</h2><div className="worry">{ukGuides.map(byGuide).map(g => g && <Link key={g.slug} href={`/blog/${g.slug}`}><h3>{g.title}</h3><p>{g.card}</p></Link>)}</div></div></section>}
    {!uk && <section className="sec tint"><div className="wrap split"><h2 className="stick">What we charge for {the}</h2><div><p>The ₹0 fee and free flight are for UK student applications. For {the} we tell you our fee in writing before we start, separate from any government or university fee.</p><p><Link className="tlink" href="/fees">See how payments work</Link></p></div></div></section>}
    {c.faqs && <Faqs items={c.faqs} />}
    <Close />
  </div>;
}
