'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { site, waDefault } from '@/lib/site';

const nav: [string, string][] = [['/countries/uk', 'Study in UK'], ['/countries', 'Countries'], ['/services', 'Services'], ['/fees', 'Fees'], ['/blog', 'Guides'], ['/about', 'About']];

export function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const btn = useRef<HTMLButtonElement>(null);
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    document.documentElement.classList.toggle('menu-open', open);
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape' && open) { setOpen(false); btn.current?.focus(); } };
    addEventListener('keydown', esc);
    return () => removeEventListener('keydown', esc);
  }, [open]);
  const on = (h: string) => h === '/countries' ? path.startsWith('/countries') && path !== '/countries/uk' : path === h || path.startsWith(h + '/');
  return (
    <header className="head">
      <div className="wrap head-in">
        <Link href="/" className="logo" aria-label="GoAbroadly home"><img src="/brand/logo-navy.svg" alt="GoAbroadly" width={148} height={31} /></Link>
        <nav className="nav" aria-label="Main">
          {nav.map(([h, t]) => <Link key={h} href={h} aria-current={on(h) ? 'page' : undefined}>{t}</Link>)}
        </nav>
        <Link href="/gu" className="lang" lang="gu">ગુજરાતી</Link>
        <Link href="/free-assessment" className="btn btn-s">Book free call</Link>
        <button ref={btn} className="burger" aria-expanded={open} aria-controls="menu" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}><i /><i /></button>
      </div>
      <div id="menu" className="menu" hidden={!open}>
        <div className="wrap">
          {nav.map(([h, t]) => <Link key={h} href={h} aria-current={on(h) ? 'page' : undefined}>{t}</Link>)}
          <Link href="/contact">Contact</Link>
          <Link href="/gu" lang="gu">ગુજરાતી, વાલીઓ માટે</Link>
          <div className="menu-cta">
            <Link className="btn" href="/free-assessment">Book free call</Link>
            <a className="btn btn-line" href={waDefault}>WhatsApp</a>
            <a className="tlink" href={`tel:${site.phone.tel}`}>Call {site.phone.show}</a>
          </div>
        </div>
      </div>
    </header>
  );
}
