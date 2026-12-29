import Link from 'next/link';
import { PageHead } from '@/components/ui';
import { meta } from '@/lib/meta';
import { site } from '@/lib/site';
export const metadata = meta('/terms-and-conditions', 'Terms and Conditions', 'Terms for using the GoAbroadly website and services.');
export default function P() {
  return <><PageHead crumbs={[['Terms']]} h1="Terms and conditions"><p className="lead">In force from 29 December 2026. “We” means {site.legalName}, Ahmedabad.</p></PageHead>
    <section className="sec sec-t"><div className="wrap-s prose">
      <h2>What we are</h2><p>We are an education consultancy. We are not a law firm, a university or a visa authority.</p>
      <h2>This website</h2><p>The guides and figures here are general information. We check them, but rules change and official pages always come first. The profile check gives a first indication, not a decision.</p>
      <h2>Becoming our student</h2><p>Our services start when you sign our service agreement. If it differs from this website, the signed agreement applies.</p>
      <h2>Fees</h2><p>We charge no consultancy fee for UK student applications. Universities or partners usually pay us a commission when you enrol. Fees for other services are given to you in writing first. Third-party costs are yours to pay. See the <Link href="/fees">fees page</Link>.</p>
      <h2>Free flight</h2><p>The offer is for UK students only and has conditions. They are all on the <Link href="/free-flight">free flight page</Link>.</p>
      <h2>No guarantee</h2><p>Only universities and governments decide on admission, scholarships, CAS and visas. We cannot guarantee any result, and no staff member is allowed to promise one.</p>
      <h2>Your part</h2><p>Give us true and complete information, including gaps, refusals and immigration problems in any country. Read every application before it is sent. We stop work if documents are false.</p>
      <h2>Our responsibility</h2><p>We work with reasonable care and skill. If we make a mistake that causes you a loss, tell us and we will first try to put it right free of charge. Limits on our liability are in the service agreement.</p>
      <h2>Law</h2><p>The laws of India apply, and courts at Ahmedabad, Gujarat have jurisdiction. Nothing here takes away your rights under the Consumer Protection Act, 2019, including the right to go to the Consumer Commission where you live.</p>
      <h2>Contact</h2><p><a href={`mailto:${site.email}`}>{site.email}</a>, {site.phone.show}</p>
    </div></section></>;
}
