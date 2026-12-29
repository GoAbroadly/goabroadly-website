import { PageHead } from '@/components/ui';
import { meta } from '@/lib/meta';
import { office, site } from '@/lib/site';
export const metadata = meta('/privacy-policy', 'Privacy Policy', 'What GoAbroadly collects, why, who sees it, how long we keep it and how to have it deleted.');
export default function P() {
  return <><PageHead crumbs={[['Privacy']]} h1="Privacy policy"><p className="lead">In force from 29 December 2026. This explains what {site.legalName} does with your data.</p></PageHead>
    <section className="sec sec-t"><div className="wrap-s prose">
      <h2>What we collect</h2>
      <p><b>On this website:</b> your name, phone number, the country and intake you choose, your answers in the profile check and anything you write in a message. If you came from an advertisement, we also receive the campaign name.</p>
      <p><b>When you become our student:</b> identity and passport details, marksheets, test scores, work history, bank, loan and sponsor papers, visa history, and medical or TB results only if a visa or university needs them.</p>
      <h2>Why we use it</h2><p>To contact you about your request, advise you, prepare applications and visa files you approve, arrange services you ask for, and keep records the law requires. We do not sell your data.</p>
      <h2>Who sees it</h2><p>Our team, and only as your case needs: universities and their application partners, English test bodies, visa authorities and their centres, lenders you choose, and travel, insurance or housing providers you ask us to use. Some are outside India. Hosting and backup companies store data for us.</p>
      <h2>How long we keep it</h2><ul><li>If you go abroad through us: 3 years after you enrol.</li><li>If not: 12 months after your case closes.</li><li>Invoices and payment records: as long as tax law requires.</li></ul>
      <h2>Your rights</h2><p>You may ask to see, correct or delete your data, name someone to act for you, and withdraw consent at any time. Withdrawing is as easy as giving it: write to <a href={`mailto:${site.email}`}>{site.email}</a> or WhatsApp us. What was already done stays valid.</p>
      <h2>Under 18</h2><p>If you are under 18, please ask a parent or guardian to contact us. We need their consent to handle your data.</p>
      <h2>Complaints</h2><p>Write to {site.founder.name}, {site.email}, {office().line}. We reply within 15 days. If you are not satisfied, you may complain to the Data Protection Board of India once the law allows complaints to it.</p>
    </div></section></>;
}
