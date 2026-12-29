import { FlightTicket } from '@/components/Money';
import { Close, PageHead } from '@/components/ui';
import { meta } from '@/lib/meta';
import { site } from '@/lib/site';
export const metadata = meta('/free-flight', 'Free Flight to the UK: Exact Terms', 'A free one-way ticket up to ₹45,000 for UK students whose visa is granted through GoAbroadly. Every condition in plain words.');
export default function P() {
  return <>
    <PageHead crumbs={[['Free flight']]} h1="The free flight, with every condition"><p className="lead">One free one-way economy ticket to the UK, up to {site.flightCap} including taxes.</p></PageHead>
    <section className="sec navy sec-t"><div className="wrap"><FlightTicket /></div></section>
    <section className="sec"><div className="wrap-s prose">
      <h2>You get it if all three are true</h2>
      <ol><li>Your UK Student visa is granted for an application made through us, with us as your agent at the university.</li><li>You have paid the tuition deposit the university asked for.</li><li>You travel for the intake on your visa.</li></ol>
      <h2>How it works</h2>
      <ul><li>We book and pay for the ticket from Ahmedabad or another Indian airport to London, normally Gatwick.</li><li>If the ticket you choose costs more than {site.flightCap}, you pay the difference before we book.</li><li>Ask within 14 days of your visa being granted, and at least 10 days before you travel.</li><li>We show you the options and book after you confirm the date and name in writing.</li><li>Baggage is what the airline includes. Changes after booking are at your cost.</li><li>The ticket is for you only. It cannot be exchanged for money or used for a dependant.</li></ul>
      <h2>When you would repay it</h2>
      <p>You repay what the ticket cost us, less any airline refund, only if you do not travel, do not enrol, or withdraw from the course within 60 days of its start date. You have 30 days to repay.</p>
      <p><b>You do not repay</b> if the reason is serious illness, a death in your close family, or a decision by the university, airline or a government that is not your fault.</p>
      <p className="fine">These terms are part of the service agreement you sign with us. If the two ever differ, the signed agreement applies.</p>
    </div></section>
    <Close title="Start with your chances, not with the ticket." />
  </>;
}
