import { NextResponse } from 'next/server';

/** Website enquiry -> CRM "lead_in" (Leads > New). The key stays on the server. */
export const runtime = 'nodejs';
const hits = new Map<string, number[]>();
const s = (v: unknown, n: number) => (typeof v === 'string' ? v.replace(/[\u0000-\u001f<>]/g, ' ').trim().slice(0, n) : '');

export async function POST(req: Request) {
  if (Number(req.headers.get('content-length') || 0) > 10_000) return NextResponse.json({ ok: false }, { status: 413 });
  const origin = req.headers.get('origin');
  if (origin) { try { if (new URL(origin).host !== req.headers.get('host')) return NextResponse.json({ ok: false }, { status: 403 }); } catch { return NextResponse.json({ ok: false }, { status: 403 }); } }
  let b: Record<string, unknown>;
  try { b = await req.json(); } catch { return NextResponse.json({ ok: false }, { status: 400 }); }
  if (!b || typeof b !== 'object') return NextResponse.json({ ok: false }, { status: 400 });

  // Bots fill the hidden field or answer in under two seconds. They get a polite yes and nothing is saved.
  if (s(b.company, 50) || Number(b.ms) < 2000) return NextResponse.json({ ok: true });

  const name = s(b.name, 80), phone = s(b.phone, 20);
  if (name.length < 2 || !/^\+\d{8,15}$/.test(phone) || b.consent !== true) return NextResponse.json({ ok: false }, { status: 422 });

  const ip = (req.headers.get('x-forwarded-for') || '').split(',')[0] || 'x', now = Date.now();
  const mine = (hits.get(ip) || []).filter(t => now - t < 600_000);
  if (mine.length >= 8) return NextResponse.json({ ok: false }, { status: 429 });
  hits.set(ip, [...mine, now]); if (hits.size > 5000) hits.clear();

  const url = process.env.CRM_LEAD_URL, key = process.env.CRM_LEAD_KEY;
  if (!url || !key) { console.error('lead: CRM_LEAD_URL or CRM_LEAD_KEY is not set'); return NextResponse.json({ ok: false }, { status: 503 }); }

  const utm = (b.utm && typeof b.utm === 'object' ? b.utm : {}) as Record<string, unknown>;
  const extra = (b.extra && typeof b.extra === 'object' ? b.extra : {}) as Record<string, unknown>;
  const country = s(b.country, 40), intake = s(b.intake, 30);
  const lead: Record<string, string> = {
    lead_id: s(b.id, 60), full_name: name, phone_number: phone,
    form_name: s(b.form, 80) || 'Website', campaign_name: s(utm.utm_campaign, 120) || 'Website', platform: 'Website',
    website_consent: 'Agreed to be called or messaged, ' + new Date().toISOString(),
  };
  if (country && country !== 'Not sure yet') lead.which_country = country;
  if (intake && intake !== 'Not sure yet') lead.intake = intake;
  if (s(b.note, 800)) lead.message = s(b.note, 800);
  if (s(utm.utm_source, 60)) lead.website_source = s(utm.utm_source, 60);
  for (const [k, v] of Object.entries(extra).slice(0, 10)) if (s(v, 200)) lead[s(k, 40)] = s(v, 200);

  try {
    const r = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json', 'X-Lead-Key': key }, body: JSON.stringify({ op: 'lead_in', lead }), signal: AbortSignal.timeout(9000), cache: 'no-store' });
    const t = await r.text();
    let j: { ok?: boolean; error?: unknown } | null = null; try { j = JSON.parse(t); } catch {}
    if (!r.ok || !j || j.error || j.ok === false) { console.error('lead: CRM refused', r.status); return NextResponse.json({ ok: false }, { status: 502 }); }
    return NextResponse.json({ ok: true });
  } catch (e) { console.error('lead: CRM not reachable', (e as Error).name); return NextResponse.json({ ok: false }, { status: 502 }); }
}
