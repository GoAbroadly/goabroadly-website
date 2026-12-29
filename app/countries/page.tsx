import { CountryGrid } from '@/components/CountryGrid';
import { Close, PageHead } from '@/components/ui';
import { countries } from '@/content/countries';
import { meta } from '@/lib/meta';
export const metadata = meta('/countries', 'Study Abroad Countries Compared for Indians', 'Compare 12 study destinations by funds, work hours and stay after study. Honest notes on who each country suits.');
const cmp: [string, string, string, string][] = [
  ['UK', '£10,827 to £14,130', '20 hours a week', '18 months'], ['Ireland', '€10,000', '20 hours a week', 'Up to 24 months'], ['Canada', 'CAD 23,448', 'Check your permit', 'Depends on the course'],
  ['Australia', 'AUD 29,710', '48 hours a fortnight', 'Depends on the degree'], ['Germany', '€11,904', '140 full days a year', 'Ask us'], ['New Zealand', 'NZD 20,000', '25 hours a week', 'Up to 3 years'],
];
export default function P() {
  return <>
    <PageHead crumbs={[['Countries']]} h1="Pick the country that fits you, not the one in fashion"><p className="lead">Every page tells you who the country suits and who should think twice.</p></PageHead>
    <section className="sec sec-t"><div className="wrap"><CountryGrid /></div></section>
    <section className="sec tint"><div className="wrap"><h2>Six popular choices side by side</h2>
      <div className="tscroll"><table className="tbl"><thead><tr><th scope="col">Country</th><th scope="col">Living funds to show, first year</th><th scope="col">Work in term, degree level</th><th scope="col">Stay after a master’s</th></tr></thead>
        <tbody>{cmp.map(r => <tr key={r[0]}><th scope="row">{r[0]}</th>{r.slice(1).map((c, i) => <td key={i} data-l={['Living funds', 'Work in term', 'Stay after'][i]}>{c}</td>)}</tr>)}</tbody></table></div>
      <p className="fine">Funds are for one person and do not include tuition. Checked on 29 December 2026. Rules change, so confirm before you apply.</p></div></section>
    <Close title="Torn between two countries?" text="Tell us your marks, budget and plan. We will compare them for you on one call." />
  </>;
}
