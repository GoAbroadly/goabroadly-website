import Link from 'next/link';
import { Close, PageHead } from '@/components/ui';
import { Reviews } from '@/components/Reviews';
import { meta } from '@/lib/meta';
import { mapLink, office, site } from '@/lib/site';
export const metadata = meta('/about', 'About GoAbroadly, Ahmedabad', 'A small study abroad team in Ahmedabad, started in December 2025. UK specialists with a ₹0 fee for UK student applications.');
export default function P() {
  const o = office();
  return <>
    <PageHead crumbs={[['About']]} h1="A small team that tells you the hard part first">
      <p className="lead">GoAbroadly opened in Ahmedabad in December 2025. We are young as a company, and we would rather say so than print big numbers.</p>
    </PageHead>
    <section className="sec sec-t"><div className="wrap split">
      <h2 className="stick">What we can stand behind</h2>
      <dl className="mist">
        <div><dt>{site.record.visas} visas, {site.record.students} students</dt><dd>That is our founder {site.founder.name}’s own record across his career, including his years as a freelance counsellor.</dd></div>
        <div><dt>UK first</dt><dd>We help with many countries, but the UK is where we spend most of our time.</dd></div>
        <div><dt>₹0 for UK student applications</dt><dd>Universities pay us when you enrol. You may ask which ones do. <Link href="/fees">See what you pay</Link></dd></div>
        <div><dt>We work through partners</dt><dd>We are not the official office of any university. We apply through partner networks that cover many universities in most major destinations.</dd></div>
        <div><dt>Reviews in public</dt><dd>Our reviews are on Google, where we cannot edit them. <a href={site.googleMaps}>Read them there</a></dd></div>
      </dl>
    </div></section>
    <Reviews />
    <section className="sec tint"><div className="wrap split">
      <h2 className="stick">Promises we put in the agreement</h2>
      <ul className="yes big">
        <li>Nothing is sent to a university until you approve it.</li>
        <li>We never accept an offer, pay money or sign in your name without your written yes.</li>
        <li>You may leave at any time. We return your documents and do not hold them back.</li>
        <li>No staff member may promise a visa, or take money into a personal account.</li>
      </ul>
    </div></section>
    <section className="sec"><div className="wrap split">
      <h2 className="stick">Come and see us</h2>
      <div><p><b>{o.line}</b><br />{site.hours}</p>{o.next && <p><b>From 10 January 2027 we move to:</b><br />{o.next.line}</p>}
        <p className="row"><a className="btn btn-line" href={mapLink('GoAbroadly ' + o.line)}>Open in Maps</a></p>
        <p className="fine">{site.legalName}, a limited liability partnership registered in India.</p></div>
    </div></section>
    <Close />
  </>;
}
