import Link from 'next/link';
import { Close, PageHead } from '@/components/ui';
import { services, visas } from '@/content/services';
import { meta } from '@/lib/meta';
export const metadata = meta('/services', 'Study Abroad Services in Ahmedabad', 'University selection, SOP, visa file, interview practice, IELTS and PTE classes, loans, scholarships and arrival help in Ahmedabad.');
export default function P() {
  return <>
    <PageHead crumbs={[['Services']]} h1="Take all of it, or only the part you are stuck on"><p className="lead">For UK student applications, everything here except IELTS and PTE classes is part of the ₹0 service.</p></PageHead>
    <section className="sec sec-t"><div className="wrap"><div className="list">{services.map(s => <Link key={s.slug} href={`/services/${s.slug}`}><h2>{s.name}</h2><p>{s.short}</p></Link>)}</div></div></section>
    <section className="sec tint"><div className="wrap"><h2>Visas we help with</h2><div className="worry">{visas.map(v => <Link key={v.slug} href={`/visa-types/${v.slug}`}><h3>{v.name}</h3><p>{v.short}</p></Link>)}</div></div></section>
    <Close />
  </>;
}
