import Link from 'next/link';
import { Fragment, type ReactNode } from 'react';
import { site, waDefault } from '@/lib/site';

/** Turns **bold** and [text](link) into markup. */
export function Rich({ t }: { t: string }) {
  return <>{t.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/).map((s, i) => {
    if (s.startsWith('**')) return <b key={i}>{s.slice(2, -2)}</b>;
    const m = s.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (m) return m[2].startsWith('/') ? <Link key={i} href={m[2]}>{m[1]}</Link> : <a key={i} href={m[2]}>{m[1]}</a>;
    return <Fragment key={i}>{s}</Fragment>;
  })}</>;
}
export const Ld = ({ data }: { data: object }) => <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />;

export function Crumbs({ items }: { items: [string, string?][] }) {
  return <>
    <nav className="crumbs" aria-label="Breadcrumb"><ol><li><Link href="/">Home</Link></li>{items.map(([t, h]) => <li key={t}>{h ? <Link href={h}>{t}</Link> : <span aria-current="page">{t}</span>}</li>)}</ol></nav>
    <Ld data={{ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [['Home', '/'] as [string, string?], ...items].map(([name, h], i) => ({ '@type': 'ListItem', position: i + 1, name, ...(h ? { item: site.url + h } : {}) })) }} />
  </>;
}
export function Faqs({ items, title = 'Questions people ask us' }: { items: [string, string][]; title?: string }) {
  return (
    <section className="sec"><div className="wrap faq">
      <h2>{title}</h2>
      <div>{items.map(([q, a]) => <details key={q}><summary>{q}</summary><p><Rich t={a} /></p></details>)}</div>
      <Ld data={{ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: items.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }} />
    </div></section>
  );
}
export function Close({ title = 'Bring us your marksheet and your doubts.', text = 'One free call. You will leave with a clear answer, even if the answer is “not yet”.' }: { title?: string; text?: ReactNode }) {
  return (
    <section className="close"><div className="wrap close-in">
      <div><h2>{title}</h2><p>{text}</p></div>
      <div className="row"><Link className="btn" href="/free-assessment">Check my chances</Link><a className="btn btn-inv" href={waDefault}>WhatsApp {site.phone.show}</a></div>
    </div></section>
  );
}
export const PageHead = ({ crumbs, h1, children, side }: { crumbs: [string, string?][]; h1: string; children?: ReactNode; side?: ReactNode }) => (
  <section className="phead"><div className="wrap"><Crumbs items={crumbs} /><div className={side ? 'phead-2' : ''}><div><h1>{h1}</h1>{children}</div>{side}</div></div></section>
);
