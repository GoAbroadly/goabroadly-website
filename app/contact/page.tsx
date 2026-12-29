import { LeadForm } from '@/components/LeadForm';
import { PageHead } from '@/components/ui';
import { meta } from '@/lib/meta';
import { mapLink, office, site, waDefault } from '@/lib/site';
export const metadata = meta('/contact', 'Contact GoAbroadly, Ahmedabad', 'WhatsApp, call or visit GoAbroadly in Ahmedabad. Open Monday to Saturday, 10 AM to 7 PM.');
export default function P() {
  const o = office();
  return <PageHead crumbs={[['Contact']]} h1="Ask us anything" side={<div className="panel"><h2 className="form-h">Send a message</h2><LeadForm form="Website contact" askTopic button="Send my message" /></div>}>
    <p className="lead">WhatsApp is the fastest. Parents are welcome on the call, in English, Gujarati or Hindi.</p>
    <ul className="reach">
      <li><a href={waDefault}><b>WhatsApp</b><span>{site.phone.show}</span></a></li>
      <li><a href={`tel:${site.phone.tel}`}><b>Call</b><span>{site.phone.show}</span></a></li>
      <li><a href={`tel:${site.phone2.tel}`}><b>Second number</b><span>{site.phone2.show}</span></a></li>
      <li><a href={`mailto:${site.email}`}><b>Email</b><span>{site.email}</span></a></li>
      <li><a href={mapLink('GoAbroadly ' + o.line)}><b>Visit</b><span>{o.line}</span></a></li>
      {o.next && <li><a href={mapLink(o.next.line)}><b>From 10 January 2027</b><span>{o.next.line}</span></a></li>}
      <li><div><b>Hours</b><span>{site.hours}</span></div></li>
      <li><a href={site.studentApp}><b>Already our student?</b><span>Open the student app</span></a></li>
    </ul>
  </PageHead>;
}
