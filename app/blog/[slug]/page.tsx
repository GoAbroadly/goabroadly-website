import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Close, Crumbs, Faqs, Ld, Rich } from '@/components/ui';
import { byGuide, guides, type Block } from '@/content/guides';
import { meta } from '@/lib/meta';
import { site } from '@/lib/site';
type P = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => guides.map(c => ({ slug: c.slug }));
export async function generateMetadata({ params }: P) { const g = byGuide((await params).slug); return g ? { ...meta(`/blog/${g.slug}`, g.title, g.desc), title: g.title.length > 50 ? { absolute: g.title } : g.title } : {}; }
function B({ b }: { b: Block }) {
  if ('h' in b) return <h2>{b.h}</h2>;
  if ('p' in b) return <p><Rich t={b.p} /></p>;
  if ('ul' in b) return <ul className="dots">{b.ul.map(x => <li key={x}><Rich t={x} /></li>)}</ul>;
  if ('tip' in b) return <p className="tip"><Rich t={b.tip} /></p>;
  return <table className="tbl"><thead><tr>{b.table.head.map(h => <th scope="col" key={h}>{h}</th>)}</tr></thead><tbody>{b.table.rows.map(r => <tr key={r[0]}><th scope="row">{r[0]}</th>{r.slice(1).map((c, i) => <td key={i} data-l={b.table.head[i + 1]}>{c}</td>)}</tr>)}</tbody></table>;
}
export default async function Page({ params }: P) {
  const g = byGuide((await params).slug); if (!g) notFound();
  const more = guides.filter(x => x.slug !== g.slug).slice(0, 3);
  const day = new Date(g.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });
  return <>
    <article className="art"><div className="wrap-s">
      <Crumbs items={[['Guides', '/blog'], [g.topic]]} />
      <h1>{g.title}</h1>
      <p className="by">By the GoAbroadly team. Checked {day}. {g.mins} min read.</p>
      <p className="answer"><b>Short answer:</b> {g.answer}</p>
      {g.body.map((b, i) => <B key={i} b={b} />)}
      <p className="fine">General guidance, not legal advice. Rules change, so check the official page before you act.</p>
      <Ld data={{ '@context': 'https://schema.org', '@type': 'Article', headline: g.title, description: g.desc, datePublished: g.date, dateModified: g.date, author: { '@id': site.url + '/#org' }, publisher: { '@id': site.url + '/#org' }, mainEntityOfPage: `${site.url}/blog/${g.slug}` }} />
    </div></article>
    {g.faqs && <Faqs items={g.faqs} title="Two more questions" />}
    <section className="sec tint"><div className="wrap"><h2>Read next</h2><div className="worry">{more.map(x => <Link key={x.slug} href={`/blog/${x.slug}`}><h3>{x.title}</h3><p>{x.card}</p></Link>)}</div></div></section>
    <Close />
  </>;
}
