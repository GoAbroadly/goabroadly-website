import Link from 'next/link';
import { Close, PageHead } from '@/components/ui';
import { visas } from '@/content/services';
import { meta } from '@/lib/meta';
export const metadata = meta('/visa-types', 'Student, Visitor and Dependant Visa Help', 'Student, visitor and dependant visa help in Ahmedabad, with clear document lists and written fees.');
export default function P() {
  return <>
    <PageHead crumbs={[['Visas']]} h1="Three visas we know well"><p className="lead">Student visas are our main work. We also prepare visitor and dependant files.</p></PageHead>
    <section className="sec sec-t"><div className="wrap"><div className="list">{visas.map(v => <Link key={v.slug} href={`/visa-types/${v.slug}`}><h2>{v.name}</h2><p>{v.short}</p></Link>)}</div>
      <p className="after">Looking for a work permit, PR or investor visa? Ask us first. If it is not something we should handle, we will tell you so.</p></div></section>
    <Close />
  </>;
}
