import Link from 'next/link';
import { site } from '@/lib/site';

/** What a UK student pays, and to whom. */
export function Ledger() {
  const rows: [string, string, string, boolean?][] = [
    ['Our consultancy fee', 'GoAbroadly', '₹0', true],
    ['Flight to London, one way', 'We pay the airline', `₹0 to you, up to ${site.flightCap}`, true],
    ['Tuition and deposit', 'Your university', 'As on your offer letter'],
    ['Student visa fee', 'UK government', '£558'],
    ['Healthcare surcharge', 'UK government', '£776 a year'],
    ['English test, if you need one', 'Test centre', 'Their fee'],
    ['TB test', 'Approved clinic', 'Their fee'],
  ];
  return (
    <table className="ledger"><caption className="vh">What a UK student pays and to whom</caption>
      <thead><tr><th scope="col">What for</th><th scope="col">Who gets it</th><th scope="col">How much</th></tr></thead>
      <tbody>{rows.map(([a, b, c, us]) => <tr key={a} data-us={us}><th scope="row">{a}</th><td data-l="Paid to">{b}</td><td data-l="Amount">{c}</td></tr>)}</tbody>
    </table>
  );
}
export function FlightTicket() {
  return (
    <div className="fly">
      <div className="fly-a"><span>Ahmedabad to London</span><b>One way, economy</b></div>
      <div className="fly-b"><span>Up to</span><b>{site.flightCap}</b><span>paid by GoAbroadly</span></div>
      <Link href="/free-flight">Read the exact terms</Link>
    </div>
  );
}
