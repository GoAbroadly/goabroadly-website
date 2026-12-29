import { ImageResponse } from 'next/og';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
export const alt = 'GoAbroadly. Study in the UK. Our fee is zero.';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export default async function OG() {
  const logo = 'data:image/svg+xml;base64,' + (await readFile(join(process.cwd(), 'public/brand/logo-tagline-white.svg'))).toString('base64');
  const rose = 'data:image/svg+xml;base64,' + Buffer.from((await readFile(join(process.cwd(), 'public/brand/rosette.svg'), 'utf8')).replace('#0B214A', '#5E7DB8')).toString('base64');
  const font = await readFile(join(process.cwd(), 'assets/anek-latin-700.ttf'));
  return new ImageResponse(
    <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', background: '#0B214A', color: '#fff', padding: 72, position: 'relative' }}>
      <img src={rose} width={760} height={760} style={{ position: 'absolute', right: -180, top: -65, opacity: .55 }} alt="" />
      <img src={logo} width={400} height={98} alt="" />
      <div style={{ display: 'flex', flexDirection: 'column', fontSize: 92, lineHeight: 1.05, letterSpacing: -2, fontFamily: 'Anek' }}><span>Study in the UK.</span><span>Our fee is zero.</span></div>
      <div style={{ display: 'flex', fontSize: 32, color: '#C9D8F2' }}>Study abroad consultancy, Ahmedabad</div>
    </div>, { ...size, fonts: [{ name: 'Anek', data: font, weight: 700, style: 'normal' }] });
}
