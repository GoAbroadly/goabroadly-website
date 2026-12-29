import Link from 'next/link';
import { FlightTicket, Ledger } from '@/components/Money';
import { Close, Faqs, PageHead } from '@/components/ui';
import { meta } from '@/lib/meta';
export const metadata = meta('/fees', 'Our Fees: ₹0 for UK Student Applications', 'What you pay for studying in the UK, who gets it, and how GoAbroadly earns. ₹0 consultancy fee for UK student applications.');
export default function P() {
  return <>
    <PageHead crumbs={[['Fees']]} h1="₹0 to us for the UK. Here is everything else."><p className="lead">Show this page to the person who is paying.</p></PageHead>
    <section className="sec sec-t"><div className="wrap split"><div className="stick"><h2>A UK student’s bill</h2><p>You also keep living funds in the bank for 28 days. That money stays yours. <Link href="/blog/uk-visa-bank-balance-28-days">See how much</Link></p></div><Ledger /></div></section>
    <section className="sec navy"><div className="wrap flysec"><div><h2>And we buy the flight</h2><p>After your UK student visa through us, with the deposit paid.</p></div><FlightTicket /></div></section>
    <section className="sec"><div className="wrap split"><h2 className="stick">Services that are paid</h2>
      <dl className="mist">
        <div><dt>Student applications to other countries</dt><dd>We give you our fee in writing before we start. Sometimes it is ₹0 there too.</dd></div>
        <div><dt>Visitor and dependant visas</dt><dd>A fixed fee in writing, separate from the government fee.</dd></div>
        <div><dt>IELTS and PTE classes</dt><dd>A course fee, shown before you join a batch.</dd></div>
      </dl></div></section>
    <section className="sec tint"><div className="wrap split"><h2 className="stick">Money rules</h2>
      <ul className="yes big"><li>Pay universities and visa authorities directly.</li><li>If you ask us to pay a cost for you, we first write down the full rupee amount and show the official fee and any card, exchange or handling charge separately, ours included.</li><li>Never pay a staff member in cash or into a personal account. If someone asks, write to info@goabroadly.in the same day.</li></ul></div></section>
    <Faqs title="About the ₹0" items={[
      ['How do you earn?', 'Universities, or the partners we apply through, usually pay us a commission when you enrol. The amount differs between universities. Ask us about any university on your list and we will tell you if we are paid for it.'],
      ['Do I pay if my visa is refused?', 'Not to us, for a UK student application. The visa fee is not refunded by the UK government. Tuition refunds follow the university’s policy, and we help you ask for one you are entitled to.'],
      ['Is there a cancellation fee?', 'No. If you stop working with us on the ₹0 service, you owe us nothing.'],
    ]} />
    <Close />
  </>;
}
