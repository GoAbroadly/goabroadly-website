import Link from 'next/link';
import { BoardingPass } from '@/components/BoardingPass';
import { FlightTicket, Ledger } from '@/components/Money';
import { CountryGrid } from '@/components/CountryGrid';
import { AppPreview } from '@/components/AppPreview';
import { Reviews } from '@/components/Reviews';
import { Close, Faqs } from '@/components/ui';
import { countries } from '@/content/countries';
import { homeFaqs } from '@/content/faqs';
import { meta } from '@/lib/meta';
import { office, site } from '@/lib/site';

export const metadata = { ...meta('/', 'UK Student Visa Consultant in Ahmedabad, ₹0 Fee | GoAbroadly', 'Study in the UK from Ahmedabad with a ₹0 consultancy fee and a free flight ticket after your visa. Honest advice on study gaps, IELTS, funds and refusals.'), title: { absolute: 'UK Student Visa Consultant in Ahmedabad, ₹0 Fee | GoAbroadly' } };

const worries: [string, string, string][] = [
  ['“I have a study gap.”', 'Gaps do not cause refusals. Unexplained gaps do. See what counts as proof.', '/blog/uk-study-gap'],
  ['“I do not have IELTS.”', 'Many UK universities accept 12th English marks or a college letter instead.', '/blog/uk-without-ielts'],
  ['“My visa was refused.”', 'Read the reason before you reapply. It is all in the letter.', '/blog/uk-visa-refusal-reapply'],
  ['“How much money must we show?”', 'Unpaid tuition plus £10,827 to £14,130, for 28 days in a row. See a worked example.', '/blog/uk-visa-bank-balance-28-days'],
];
const steps: [string, string][] = [
  ['Talk', 'You bring marks, gap and budget. We tell you what is realistic.'],
  ['Shortlist', 'A few universities with total cost and risk for each. You choose.'],
  ['Apply', 'Nothing is sent until you have read and approved it.'],
  ['Offer and CAS', 'We explain every condition before you pay a deposit.'],
  ['Visa file', 'Funds checked day by day. Interview practised until it is calm.'],
  ['Fly', 'We book your ticket and guide you from Gatwick to your room.'],
];

export default function Home() {
  const o = office();
  return <>
    <section className="hero"><div className="wrap hero-in">
      <div className="hero-t">
        <h1>Study in the UK.<br />Our fee is <em>₹0.</em></h1>
        <p className="lead">We are a study abroad consultancy in Ahmedabad. Universities pay us when you enrol, so you do not. When your visa comes through, we buy your flight too.</p>
        <p className="hero-alt">Going somewhere else? <Link href="/countries">See all {countries.length} countries</Link></p>
      </div>
      <BoardingPass />
      <p className="hero-note">*After a UK student visa through us, deposit paid and travel for that intake. <Link href="/free-flight">Flight terms</Link></p>
    </div></section>

    <section className="proof" aria-label="Our record"><div className="wrap">
      <p><b>{site.record.visas} visas</b> and <b>{site.record.students} students</b> guided by our founder in his career.</p>
      <p><a href={site.googleMaps}>Read our Google reviews</a>, written by students themselves.</p>
      <p>{o.next ? <>New office at <b>Dream Rise, Science City Road</b> from 10 January.</> : <>Meet us at <b>Dream Rise, Science City Road</b>.</>}</p>
    </div></section>

    <section className="sec"><div className="wrap split">
      <div className="stick">
        <h2>What you pay, and who gets it</h2>
        <p>Most families ask this last. We would rather you ask it first.</p>
        <p>You pay the university and the government directly, never a person. If you ask us to pay a fee for you, we write down the full rupee amount first and show any handling charge separately.</p>
        <p><Link className="tlink" href="/blog/how-study-abroad-consultants-earn">How consultants earn, us included</Link></p>
      </div>
      <Ledger />
    </div></section>

    <section className="sec navy trail"><div className="wrap flysec">
      <div><h2>Visa granted? Your ticket is on us.</h2>
        <p>A one-way economy ticket to London for every UK student who gets the visa through us, has paid the university deposit and travels for that intake.</p></div>
      <FlightTicket />
    </div></section>

    <section className="sec"><div className="wrap">
      <h2>What students are afraid to ask</h2>
      <div className="worry">{worries.map(([q, a, h]) => <Link key={h} href={h}><h3>{q}</h3><p>{a}</p><span className="tlink">Read the answer</span></Link>)}</div>
    </div></section>

    <section className="sec tint"><div className="wrap split split-r">
      <div><h2>Six steps, and you can see every one</h2>
        <ol className="steps">{steps.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}</ol></div>
      <AppPreview />
    </div></section>

    <Reviews />

    <section className="sec"><div className="wrap">
      <div className="hrow"><h2>The UK is our main work. It is not our only one.</h2><Link className="tlink" href="/countries">All countries</Link></div>
      <CountryGrid list={countries.slice(0, 9)} />
    </div></section>

    <section className="sec tint"><div className="wrap note">
      {site.founder.photo ? <img src={site.founder.photo} alt={site.founder.name} width={280} height={350} loading="lazy" /> :
      <img className="home-art" src="/countries/ahmedabad.svg" alt="Line drawing of Teen Darwaza, Ahmedabad" width={640} height={480} loading="lazy" />}
      <div>
        <h2>A note from our founder</h2>
        <p>I worked as a freelance counsellor before I started GoAbroadly, and I have sat with more than 300 students. Sending a child abroad is one of the biggest decisions a family makes, so we keep three rules.</p>
        <p>You hear the risks on the first call. You see the cost in writing before you pay anyone. And if the UK is wrong for you, we say so.</p>
        <p className="sign"><b>{site.founder.name}</b><span>{site.founder.role}, GoAbroadly</span></p>
      </div>
    </div></section>

    <Faqs items={homeFaqs} />
    <Close />
  </>;
}
