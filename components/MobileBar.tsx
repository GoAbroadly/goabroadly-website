'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { site, waDefault } from '@/lib/site';

/** Phone action bar. It steps aside on the booking pages and while someone is typing. */
export function MobileBar() {
  const path = usePathname();
  const [typing, setTyping] = useState(false);
  useEffect(() => {
    const f = (e: FocusEvent) => setTyping(/INPUT|SELECT|TEXTAREA/.test((e.target as HTMLElement)?.tagName || ''));
    const b = () => setTyping(false);
    addEventListener('focusin', f); addEventListener('focusout', b);
    return () => { removeEventListener('focusin', f); removeEventListener('focusout', b); };
  }, []);
  if (path === '/free-assessment' || path === '/contact') return null;
  return (
    <div className="mbar" data-hide={typing || undefined}>
      <a href={`tel:${site.phone.tel}`}>Call</a>
      <a href={waDefault}>WhatsApp</a>
      <Link href="/free-assessment" className="mbar-main">Book free call</Link>
    </div>
  );
}
