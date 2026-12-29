import { PageHead } from '@/components/ui';
import { meta } from '@/lib/meta';
import { site } from '@/lib/site';
export const metadata = meta('/refund-policy', 'Refund Policy', 'When GoAbroadly refunds a paid service, how much and how fast.');
export default function P() {
  return <><PageHead crumbs={[['Refunds']]} h1="Refund policy"><p className="lead">In force from 29 December 2026.</p></PageHead>
    <section className="sec sec-t"><div className="wrap-s prose">
      <h2>UK student applications</h2><p>You pay us no consultancy fee, so there is nothing to refund and no cancellation charge.</p>
      <h2>Paid consultancy services</h2>
      <table className="tbl"><thead><tr><th scope="col">When you cancel, in writing</th><th scope="col">What you get back</th></tr></thead><tbody>
        <tr><th scope="row">Before we give you a university shortlist</th><td data-l="Refund">80% of our fee</td></tr>
        <tr><th scope="row">After that</th><td data-l="Refund">The part for services we have not started</td></tr>
        <tr><th scope="row">We fail to provide a service you paid for</th><td data-l="Refund">The fee for that service</td></tr>
        <tr><th scope="row">A university or visa authority says no</th><td data-l="Refund">No refund for work already done</td></tr></tbody></table>
      <h2>IELTS and PTE classes</h2><p>The refund terms are given with the course fee before you join.</p>
      <h2>Money paid to others</h2><p>Tuition, deposits, visa fees, test fees and the health surcharge follow the rules of whoever received them. We help you ask for a refund you are entitled to.</p>
      <h2>How to claim</h2><p>Write to <a href={`mailto:${site.email}`}>{site.email}</a> with your name and receipt. Refunds are paid within 10 working days to the account you paid from.</p>
    </div></section></>;
}
