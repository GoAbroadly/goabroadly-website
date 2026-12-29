import { Checker } from '@/components/Checker';
import { Crumbs } from '@/components/ui';
import { meta } from '@/lib/meta';
import { waDefault } from '@/lib/site';
export const metadata = meta('/free-assessment', 'Free UK Study Profile Check in 2 Minutes', 'Six quick questions on marks, gap, English, funds and refusals. An honest first answer before we ask for your number.');
export default function P() {
  return <section className="phead assess"><div className="wrap"><Crumbs items={[['Free profile check']]} />
    <h1 className="h1-s">Will the UK work for you? Six questions.</h1>
    <Checker />
    <p className="after">Going to another country, or in a hurry? <a href={waDefault}>WhatsApp us</a> and skip the questions.</p>
  </div></section>;
}
