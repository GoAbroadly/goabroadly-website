'use client';
import { useEffect, useRef, useState } from 'react';
import { intakes } from '@/lib/site';
import { LeadForm } from './LeadForm';

type Q = { key: string; q: string; help?: string; o: string[] };
const qs: Q[] = [
  { key: 'done', q: 'What have you finished?', o: ['12th', 'Diploma', 'Bachelor’s', 'Master’s'] },
  { key: 'marks', q: 'Your average in the last degree or 12th?', o: ['65% or more', '50 to 64%', 'Below 50%'] },
  { key: 'gap', q: 'How long since you last studied?', o: ['Up to 2 years', '3 to 5 years', '6 years or more'] },
  { key: 'english', q: 'English test?', o: ['Test done', 'Test planned', 'Without a test'] },
  { key: 'funds', q: 'How will you pay?', help: 'Tuition plus living costs, kept in the bank for 28 days.', o: ['Savings are ready', 'Education loan', 'Not sure yet'] },
  { key: 'refusal', q: 'Any visa refusal, for any country?', o: ['No', 'Yes'] },
];
type A = Record<string, string>;

/** Honest first reading. Never says yes to everyone, never promises a visa. */
export function assess(a: A) {
  const work: string[] = [], good: string[] = [];
  let hard = 0;
  if (a.marks === '65% or more') good.push('Your marks keep most universities open.');
  if (a.marks === '50 to 64%') good.push('Your marks fit many modern universities. The top-ranked ones will be harder.');
  if (a.marks === 'Below 50%') { work.push('Marks below 50% close many doors. Work experience or a pre-master’s course can help.'); hard++; }
  if (a.gap === 'Up to 2 years') good.push('Your gap needs little explanation.');
  if (a.gap === '3 to 5 years') work.push('Your gap is workable with proof: salary slips, bank credits, business papers or receipts.');
  if (a.gap === '6 years or more') { work.push('A long gap needs strong work proof, and fewer universities will accept it.'); hard++; }
  if (a.english === 'Test done') good.push('Your English test saves time. Check that the score is still valid.');
  if (a.english === 'Test planned') work.push('Book the test early. A late score can cost you an intake.');
  if (a.english === 'Without a test') work.push('Going without a test depends on your 12th English marks or college letter. The university must confirm it in writing.');
  if (a.funds === 'Savings are ready') good.push('Savings in place make the visa file simpler. The money must stay put for 28 days in a row.');
  if (a.funds === 'Education loan') work.push('A loan is fine if the lender type and the letter wording are accepted. Show us the letter before you rely on it.');
  if (a.funds === 'Not sure yet') { work.push('Settle the money first. This is where many plans stop.'); hard++; }
  if (a.refusal === 'Yes') { work.unshift('A past refusal must be declared and explained. Bring the letter to your first call.'); hard += 2; }
  const level = hard >= 2 ? 2 : work.length >= 3 || hard ? 1 : 0;
  return { level, good, work };
}
const heads = [
  ['A strong start', 'Nothing in your answers worries us. The next step is choosing the right universities.'],
  ['Possible, with some work', 'This can work, but a few things need fixing before you apply.'],
  ['Talk to us before you spend money', 'Your case needs a careful look. Please do not pay any deposit or test fee yet.'],
];

export function Checker() {
  const [a, setA] = useState<A>({});
  const [i, setI] = useState(0);
  const [intake, setIntake] = useState('');
  const top = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);
  useEffect(() => {
    const p = new URLSearchParams(location.search), pre: A = {};
    for (const q of qs) { const v = p.get(q.key); if (v && q.o.includes(v)) pre[q.key] = v; }
    const it = p.get('intake'); if (it && intakes.includes(it)) setIntake(it);
    if (Object.keys(pre).length) { setA(pre); setI(Math.max(0, qs.findIndex(q => !pre[q.key]))); }
  }, []);
  useEffect(() => { if (moved.current) top.current?.focus({ preventScroll: false }); }, [i]);
  const pick = (v: string) => {
    moved.current = true;
    const next = { ...a, [qs[i].key]: v }; setA(next);
    let n = i + 1; while (n < qs.length && next[qs[n].key]) n++;
    setI(n);
  };
  if (i >= qs.length) {
    const r = assess(a);
    const extra = Object.fromEntries([['Highest qualification', a.done], ['Marks', a.marks], ['Study gap', a.gap], ['English test', a.english], ['How they will fund it', a.funds], ['Past visa refusal', a.refusal], ['Website result', heads[r.level][0]]]);
    return (
      <div className="check result" data-level={r.level}>
        <div>
          <p className="kick">Your first reading, for the UK</p>
          <h2 ref={top} tabIndex={-1}>{heads[r.level][0]}</h2>
          <p className="lead">{heads[r.level][1]}</p>
          {r.good.length > 0 && <><h3>In your favour</h3><ul className="yes">{r.good.map(x => <li key={x}>{x}</li>)}</ul></>}
          {r.work.length > 0 && <><h3>To work on</h3><ul className="todo">{r.work.map(x => <li key={x}>{x}</li>)}</ul></>}
          <p className="fine">This is a first indication from six answers, not a visa decision.</p>
          <button className="tlink" onClick={() => { setA({}); setI(0); }}>Start again</button>
        </div>
        <div><h3 className="form-h">Get a counsellor’s view, free</h3><p>We will have your answers in front of us, so you will not repeat yourself.</p><LeadForm form="Website profile check" intake={intake} extra={extra} /></div>
      </div>
    );
  }
  const q = qs[i];
  return (
    <div className="check ask">
      <div className="prog" role="progressbar" aria-valuemin={0} aria-valuemax={qs.length} aria-valuenow={i} aria-label="Questions answered"><i style={{ width: `${(i / qs.length) * 100}%` }} /></div>
      <p className="kick">Question {i + 1} of {qs.length}</p>
      <h2 ref={top} tabIndex={-1}>{q.q}</h2>
      {q.help && <p>{q.help}</p>}
      <div className="opts">{q.o.map(o => <button key={o} type="button" aria-pressed={a[q.key] === o} onClick={() => pick(o)}>{o}</button>)}</div>
      {i > 0 && <button className="tlink" onClick={() => { moved.current = true; setI(i - 1); }}>Back</button>}
    </div>
  );
}
