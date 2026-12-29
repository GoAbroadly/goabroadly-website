import { notFound } from 'next/navigation';
import { Close, Faqs, PageHead } from '@/components/ui';
import { LeadForm } from '@/components/LeadForm';
import { byVisa, visas } from '@/content/services';
import { meta } from '@/lib/meta';
type P = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => visas.map(c => ({ slug: c.slug }));
export async function generateMetadata({ params }: P) { const s = byVisa((await params).slug); return s ? meta(`/visa-types/${s.slug}`, s.seoTitle, s.seoDesc) : {}; }
export default async function Page({ params }: P) {
  const v = byVisa((await params).slug); if (!v) notFound();
  return <>
    <PageHead crumbs={[['Visas', '/visa-types'], [v.name]]} h1={v.name} side={<div className="panel"><h2 className="form-h">Ask about this visa</h2><LeadForm form={`Website: ${v.name}`} country={v.slug === 'visitor-visa' ? 'USA' : 'UK'} extra={{ Visa: v.name }} button="Request a call back" askTopic /></div>}>
      <p className="lead">{v.short}</p><p>{v.intro}</p>
      <h2 className="h3">It usually works when</h2><ul className="yes">{v.who.map(x => <li key={x}>{x}</li>)}</ul>
      <h2 className="h3">Papers you will need</h2><ul className="dots">{v.docs.map(x => <li key={x}>{x}</li>)}</ul>
      <p className="fine">The final list depends on your country and case.</p>
    </PageHead>
    <Faqs items={v.faqs} /><Close />
  </>;
}
