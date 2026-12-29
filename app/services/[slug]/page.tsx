import { notFound } from 'next/navigation';
import { Close, Faqs, PageHead } from '@/components/ui';
import { LeadForm } from '@/components/LeadForm';
import { byService, services } from '@/content/services';
import { meta } from '@/lib/meta';
type P = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => services.map(c => ({ slug: c.slug }));
export async function generateMetadata({ params }: P) { const s = byService((await params).slug); return s ? meta(`/services/${s.slug}`, s.seoTitle, s.seoDesc) : {}; }
export default async function Page({ params }: P) {
  const s = byService((await params).slug); if (!s) notFound();
  return <>
    <PageHead crumbs={[['Services', '/services'], [s.name]]} h1={s.name} side={<div className="panel"><h2 className="form-h">Ask about this</h2><LeadForm form={`Website: ${s.name}`} country={s.slug === 'ielts-pte-classes' ? 'Not sure yet' : 'UK'} extra={{ Service: s.name }} button="Request a call back" /></div>}>
      <p className="lead">{s.short}</p><p>{s.intro}</p>
      <h2 className="h3">What you get</h2><ul className="yes">{s.get.map(x => <li key={x}>{x}</li>)}</ul>
      <h2 className="h3">What we need from you</h2><ul className="dots">{s.you.map(x => <li key={x}>{x}</li>)}</ul>
    </PageHead>
    <section className="sec tint"><div className="wrap"><h2>How it goes</h2><ol className="steps steps-4">{s.steps.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}</ol></div></section>
    <Faqs items={s.faqs} /><Close />
  </>;
}
