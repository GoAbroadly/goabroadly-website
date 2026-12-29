'use client';
import Link from 'next/link';
import Script from 'next/script';
import { useEffect, useState } from 'react';

const pixel = process.env.NEXT_PUBLIC_META_PIXEL_ID, ga = process.env.NEXT_PUBLIC_GA_ID;

/** Tracking loads only after a clear yes. Without any id set, nothing shows and nothing loads. */
export function Consent() {
  const [c, setC] = useState<string | null>('wait');
  useEffect(() => { let v: string | null = null; try { v = localStorage.getItem('ga-consent'); } catch {} setC(v); }, []);
  if (!pixel && !ga) return null;
  const set = (v: string) => { try { localStorage.setItem('ga-consent', v); } catch {} setC(v); };
  return <>
    {c === null && <div className="consent" role="region" aria-label="Cookies"><p>May we use cookies to see which ads bring students here? The site works the same either way. <Link href="/cookie-policy">Details</Link></p><div className="row"><button className="btn btn-s" onClick={() => set('yes')}>Allow</button><button className="btn btn-s btn-line" onClick={() => set('no')}>No thanks</button></div></div>}
    {c === 'yes' && pixel && <Script id="px">{`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${pixel}');fbq('track','PageView');`}</Script>}
    {c === 'yes' && ga && <><Script src={`https://www.googletagmanager.com/gtag/js?id=${ga}`} /><Script id="ga">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${ga}');`}</Script></>}
  </>;
}
