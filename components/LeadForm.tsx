'use client';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { intakes, site, wa } from '@/lib/site';

type Extra = Record<string, string>;
const places = ['UK', 'USA', 'Canada', 'Australia', 'New Zealand', 'Ireland', 'Germany', 'France', 'Europe, other', 'Dubai', 'Singapore', 'Not sure yet'];

/** Indian numbers in any style ("+91 98765 43210", "098765-43210"), or a foreign number with its country code. */
export function cleanPhone(raw: string): string | null {
  const plus = raw.trim().startsWith('+');
  let d = raw.replace(/\D/g, '');
  if (d.startsWith('0091')) d = d.slice(2);
  if (d.length === 12 && d.startsWith('91')) d = d.slice(2);
  else if (d.length === 11 && d.startsWith('0')) d = d.slice(1);
  if (/^[6-9]\d{9}$/.test(d)) return '+91' + d;
  if (plus && d.length >= 8 && d.length <= 15 && !d.startsWith('91')) return '+' + d;
  return null;
}

export function LeadForm({ form, country = 'UK', intake = '', extra = {}, button = 'Request my free call', askTopic = false }: { form: string; country?: string; intake?: string; extra?: Extra; button?: string; askTopic?: boolean }) {
  const [state, setState] = useState<'idle' | 'busy' | 'done' | 'fail'>('idle');
  const [err, setErr] = useState<{ name?: string; phone?: string; consent?: string }>({});
  const [msg, setMsg] = useState('');
  const started = useRef(0);
  const done = useRef<HTMLDivElement>(null);
  const id = useRef('');
  useEffect(() => { started.current = Date.now(); id.current = 'web-' + (crypto.randomUUID?.() ?? Date.now().toString(36) + Math.random().toString(36).slice(2)); }, []);
  useEffect(() => { if (state === 'done' || state === 'fail') done.current?.focus(); }, [state]);

  async function send(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = e.currentTarget, d = Object.fromEntries(new FormData(f)) as Extra;
    const phone = cleanPhone(d.phone || '');
    const bad = {
      name: (d.name || '').trim().length < 2 ? 'Please write your name.' : undefined,
      phone: phone ? undefined : 'Please check the number. For a number outside India, start with + and the country code.',
      consent: d.consent ? undefined : 'Please tick this so we are allowed to contact you.',
    };
    setErr(bad);
    const first = (['name', 'phone', 'consent'] as const).find(k => bad[k]);
    if (first) { (f.elements.namedItem(first) as HTMLElement)?.focus(); return; }
    const q = new URLSearchParams(location.search);
    const utm = Object.fromEntries(['utm_source', 'utm_campaign', 'utm_content'].map(k => [k, q.get(k) || '']).filter(x => x[1]));
    const text = [`Hi GoAbroadly, I am ${d.name}.`, `Country: ${d.country}. Start: ${d.intake}.`, d.note, ...Object.entries(extra).map(([k, v]) => `${k}: ${v}`)].filter(Boolean).join('\n');
    setMsg(text); setState('busy');
    try {
      const r = await fetch('/api/lead', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id: id.current, form, name: d.name, phone, country: d.country, intake: d.intake, note: d.note || '', company: d.company || '', ms: Date.now() - started.current, consent: true, extra, utm }) });
      if (!r.ok) throw new Error();
      setState('done');
      const w = window as unknown as { fbq?: (...a: unknown[]) => void; gtag?: (...a: unknown[]) => void };
      w.fbq?.('track', 'Lead'); w.gtag?.('event', 'generate_lead');
    } catch { setState('fail'); }
  }

  if (state === 'done') return (
    <div className="form form-done" ref={done} tabIndex={-1} role="status">
      <h3>We have your request.</h3>
      <p>A counsellor will call or WhatsApp you during office hours: {site.hours}. Your call is not fixed until they confirm the time with you.</p>
      <p><b>Keep ready if you can:</b> marksheets, passport, and dates of any gap or past refusal.</p>
      <p><a className="btn btn-line" href={wa(msg)}>Send it on WhatsApp too</a></p>
    </div>
  );
  if (state === 'fail') return (
    <div className="form form-done" ref={done} tabIndex={-1} role="alert">
      <h3>Your request did not reach us.</h3>
      <p>Something went wrong on our side. Your answers are ready to send on WhatsApp, or you can call {site.phone.show}.</p>
      <p className="row"><a className="btn" href={wa(msg)}>Send on WhatsApp</a><button type="button" className="btn btn-line" onClick={() => setState('idle')}>Try again</button></p>
    </div>
  );
  return (
    <form className="form" onSubmit={send} noValidate>
      <label className="f">Your name<input name="name" autoComplete="name" maxLength={80} aria-invalid={!!err.name} aria-describedby={err.name ? 'e-name' : undefined} />{err.name && <span className="err" id="e-name">{err.name}</span>}</label>
      <label className="f">Mobile number, WhatsApp if possible<input name="phone" type="tel" inputMode="tel" autoComplete="tel" maxLength={24} aria-invalid={!!err.phone} aria-describedby={err.phone ? 'e-phone' : undefined} />{err.phone && <span className="err" id="e-phone">{err.phone}</span>}</label>
      <div className="f2">
        <label className="f">Country<select name="country" defaultValue={country}>{places.map(p => <option key={p}>{p}</option>)}</select></label>
        <label className="f">Start<select name="intake" defaultValue={intakes.includes(intake) ? intake : 'Not sure yet'}>{intakes.map(p => <option key={p}>{p}</option>)}</select></label>
      </div>
      {askTopic && <label className="f">Your question (optional)<textarea name="note" rows={3} maxLength={800} /></label>}
      <div className="hp" aria-hidden="true"><label>Company<input name="company" tabIndex={-1} autoComplete="off" /></label></div>
      <label className="tick"><input type="checkbox" name="consent" value="1" aria-invalid={!!err.consent} aria-describedby={err.consent ? 'e-consent' : undefined} /><span>GoAbroadly may call or WhatsApp me about this request. See the <Link href="/privacy-policy">privacy policy</Link>.{err.consent && <span className="err" id="e-consent">{err.consent}</span>}</span></label>
      <button className="btn btn-full" disabled={state === 'busy'}>{state === 'busy' ? 'Sending…' : button}</button>
      <p className="fine">Free, and no obligation. We do not sell your data.</p>
    </form>
  );
}
