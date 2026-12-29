import Link from 'next/link';
import { FlightTicket } from '@/components/Money';
import { LeadForm } from '@/components/LeadForm';
import { Close, Faqs, PageHead } from '@/components/ui';
import { meta } from '@/lib/meta';
export const metadata = meta('/uk-may-2027-intake', 'UK April and May 2027 Intake, ₹0 Consultancy Fee', 'Apply for the UK April and May 2027 intake from Ahmedabad, with or without IELTS. ₹0 consultancy fee and a free flight after your visa.');
const plan: [string, string][] = [['January', 'Shortlist, documents and applications.'], ['February', 'Offers and interviews. Funds go into the account.'], ['March', 'Deposit and CAS. The 28 days for your funds finish.'], ['April', 'Visa filed, usually decided in about 3 weeks. Then you fly.']];
export default function P() {
  return <>
    <PageHead crumbs={[['Study in the UK', '/countries/uk'], ['May 2027 intake']]} h1="UK, April and May 2027. There is still time, not much." side={<div className="panel"><h2 className="form-h">Get your May 2027 options</h2><LeadForm form="Website: UK May 2027" intake="May 2027" button="Call me about May 2027" /></div>}>
      <p className="lead">Fewer universities open for this intake than in September, so seats and choices are limited. If your papers are ready, it can save you months.</p>
      <ul className="yes"><li>Consultancy fee ₹0</li><li>With IELTS, PTE or, at some universities, without a test</li><li>Free one-way flight up to ₹45,000 after your visa. <Link href="/free-flight">Terms</Link></li></ul>
    </PageHead>
    <section className="sec tint"><div className="wrap"><h2>A realistic timeline</h2><ol className="steps steps-4">{plan.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}</ol><p className="fine">Each university sets its own last date. Some close earlier than you expect.</p></div></section>
    <section className="sec"><div className="wrap two"><div><h2>May suits you if</h2><ul className="yes"><li>Your marksheets and passport are ready</li><li>Your funds can sit in the bank from February</li><li>You can explain any gap with papers</li></ul></div><div><h2>Wait for September if</h2><ul className="todo"><li>You want a specific course that starts only in September</li><li>Your funds depend on selling property or a loan not yet approved</li><li>You still need to improve your English</li></ul></div></div></section>
    <section className="sec navy"><div className="wrap flysec"><div><h2>Your ticket is on us</h2><p>After your UK student visa through GoAbroadly.</p></div><FlightTicket /></div></section>
    <Faqs items={[['Is the May intake good for jobs?', 'The degree is the same. You finish at a different time of year, so plan your job search around employers’ hiring dates.'], ['Which courses are open?', 'Mostly business, management, computing and health-related master’s. The list changes every week, so ask for today’s.'], ['How long can I stay after the course?', 'Plan for 18 months on the Graduate visa. The two-year version ends for applications from 1 January 2027.']]} />
    <Close />
  </>;
}
