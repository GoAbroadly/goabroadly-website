import Link from 'next/link';
export default function NotFound() {
  return <section className="phead nf"><div className="wrap"><h1>This page missed its flight.</h1><p className="lead">The address may be old or mistyped. These still depart on time:</p>
    <div className="list"><Link href="/countries/uk"><h2>Study in the UK</h2></Link><Link href="/free-assessment"><h2>Check my chances</h2></Link><Link href="/fees"><h2>What you pay</h2></Link><Link href="/contact"><h2>Contact us</h2></Link></div></div></section>;
}
