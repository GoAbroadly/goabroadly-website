import Link from 'next/link';
import { office, site, mapLink, waDefault } from '@/lib/site';
import { services } from '@/content/services';

export function Footer() {
  const o = office();
  return (
    <footer className="foot">
      <div className="wrap foot-in">
        <div className="foot-brand">
          <img src="/brand/logo-tagline-white.svg" alt="GoAbroadly. From Ambition to Admission." width={250} height={61} loading="lazy" />
          <p>{site.legalName}. An education consultancy in Ahmedabad for students and their families.</p>
          <p><a href={`tel:${site.phone.tel}`}>{site.phone.show}</a><br /><a href={`tel:${site.phone2.tel}`}>{site.phone2.show}</a><br /><a href={`mailto:${site.email}`}>{site.email}</a><br /><a href={waDefault}>WhatsApp us</a></p>
          <p><a href={mapLink('GoAbroadly ' + o.line)}>{o.line}</a><br />{site.hours}</p>
          {o.next && <p className="foot-move"><b>From 10 January 2027:</b> {o.next.line}</p>}
        </div>
        <nav aria-label="Study"><h2>Study</h2>
          <Link href="/countries/uk">Study in the UK</Link><Link href="/uk-may-2027-intake">UK May 2027 intake</Link><Link href="/countries">All countries</Link><Link href="/visa-types/student-visa">Student visa</Link><Link href="/visa-types/visitor-visa">Visitor visa</Link><Link href="/visa-types/dependant-visa">Dependant visa</Link>
        </nav>
        <nav aria-label="Services"><h2>Services</h2>{services.map(s => <Link key={s.slug} href={`/services/${s.slug}`}>{s.name}</Link>)}</nav>
        <nav aria-label="GoAbroadly"><h2>GoAbroadly</h2>
          <Link href="/about">About us</Link><Link href="/fees">What you pay</Link><Link href="/free-flight">Free flight terms</Link><Link href="/blog">Guides</Link><Link href="/contact">Contact</Link><Link href="/gu" lang="gu">ગુજરાતી</Link><a href={site.studentApp}>Student app login</a>
        </nav>
      </div>
      <div className="wrap foot-legal">
        <span>© {new Date().getFullYear()} {site.legalName}</span>
        <Link href="/privacy-policy">Privacy</Link><Link href="/terms-and-conditions">Terms</Link><Link href="/refund-policy">Refunds</Link><Link href="/cookie-policy">Cookies</Link>
      </div>
      <div className="mrz" aria-hidden="true">P&lt;INDGOABROADLY&lt;&lt;FROM&lt;AMBITION&lt;TO&lt;ADMISSION&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;</div>
    </footer>
  );
}
