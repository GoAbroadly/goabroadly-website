import Link from 'next/link';
import { Close, PageHead } from '@/components/ui';
import { guides } from '@/content/guides';
import { meta } from '@/lib/meta';
export const metadata = meta('/blog', 'Study Abroad Guides for Students and Parents', 'Plain guides on UK visa funds, study gaps, studying without IELTS, refusals, interviews and arrival.');
export default function P() {
  return <>
    <PageHead crumbs={[['Guides']]} h1="Straight answers, five minutes each"><p className="lead">Written for the questions students and parents ask before they trust anyone with money.</p></PageHead>
    <section className="sec sec-t"><div className="wrap"><div className="list">{guides.map(g => <Link key={g.slug} href={`/blog/${g.slug}`}><h2>{g.title}</h2><p><span className="tag">{g.topic}, {g.mins} min</span>{g.card}</p></Link>)}</div></div></section>
    <Close />
  </>;
}
