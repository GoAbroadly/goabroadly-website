'use client';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { intakes, site } from '@/lib/site';

const levels: [string, string][] = [['12th', 'Bachelor’s'], ['Bachelor’s', 'Master’s'], ['Master’s', 'Second master’s or PhD']];
const english = ['Test done', 'Test planned', 'Without a test'];

/** Text that turns over like an airport board when it changes. */
const Flip = ({ children }: { children: string }) => <span key={children} className="flip">{children}</span>;

export function BoardingPass() {
  const router = useRouter();
  const [lv, setLv] = useState(1), [en, setEn] = useState(2), [it, setIt] = useState(0);
  const go = (e: React.FormEvent) => {
    e.preventDefault();
    router.push(`/free-assessment?${new URLSearchParams({ done: levels[lv][0], english: english[en], intake: intakes[it] })}`);
  };
  return (
    <form className="pass" onSubmit={go} aria-label="Plan your UK trip">
      <div className="pass-top"><span>Boarding pass</span></div>
      <div className="pass-main">
        <div className="pass-route">
          <div><b>AMD</b><span>Ahmedabad</span></div>
          <svg viewBox="0 0 120 24" aria-hidden="true"><path d="M2 18Q60-10 118 18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 4" /><path d="M54 1l14 4-14 5 3-5z" fill="#F24142" /></svg>
          <div><b>LGW</b><span>London Gatwick</span></div>
        </div>
        <div className="pass-fields">
          <label>I have finished<select value={lv} onChange={e => setLv(+e.target.value)}>{levels.map((l, i) => <option key={l[0]} value={i}>{l[0]}</option>)}</select></label>
          <label>English test<select value={en} onChange={e => setEn(+e.target.value)}>{english.map((l, i) => <option key={l} value={i}>{l}</option>)}</select></label>
          <label>I want to start<select value={it} onChange={e => setIt(+e.target.value)}>{intakes.map((l, i) => <option key={l} value={i}>{l.replace('September', 'Sept')}</option>)}</select></label>
        </div>
        <dl className="pass-out" aria-live="polite">
          <div><dt>Next degree</dt><dd><Flip>{levels[lv][1]}</Flip></dd></div>
          <div><dt>Departs</dt><dd><Flip>{intakes[it] === 'Not sure yet' ? 'We will plan it' : intakes[it]}</Flip></dd></div>
          <div><dt>Flight ticket</dt><dd>Paid by us, up to {site.flightCap}*</dd></div>
        </dl>
      </div>
      <div className="pass-stub">
        <div className="pass-fee"><span>Our fee</span><b>₹0</b></div>
        <button className="btn" type="submit">Check my chances</button>
        <small>2 minutes. You see the result before we ask for your number.</small>
      </div>
      <span className="stamp" aria-hidden="true"><svg viewBox="0 0 120 120"><defs><path id="arc" d="M60 60m-43 0a43 43 0 1 1 86 0a43 43 0 1 1-86 0" /></defs><circle cx="60" cy="60" r="57" /><circle cx="60" cy="60" r="33" /><text><textPath href="#arc" textLength="262">UNIVERSITIES PAY US · YOU DO NOT ·</textPath></text><text x="60" y="71" className="stamp-0">₹0</text></svg></span>
    </form>
  );
}
