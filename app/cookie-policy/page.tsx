import { PageHead } from '@/components/ui';
import { meta } from '@/lib/meta';
export const metadata = meta('/cookie-policy', 'Cookie Policy', 'Which cookies the GoAbroadly website uses, and how to refuse them.');
export default function P() {
  return <><PageHead crumbs={[['Cookies']]} h1="Cookies"><p className="lead">The site works fully without any tracking.</p></PageHead>
    <section className="sec sec-t"><div className="wrap-s prose">
      <h2>What we may use</h2><p>If advertising or visitor measurement is switched on, we ask first. Only if you press Allow do Meta or Google set cookies that tell us which advertisement brought you here.</p>
      <h2>What we store without asking</h2><p>Your cookie choice, saved in your own browser, so that we do not ask again.</p>
      <h2>Changing your mind</h2><p>Clear this site’s data in your browser settings and you will be asked again.</p>
    </div></section></>;
}
