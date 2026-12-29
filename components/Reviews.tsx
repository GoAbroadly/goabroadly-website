import { reviews } from '@/content/reviews';
import { site } from '@/lib/site';

export function Reviews() {
  if (!reviews.length) return null;
  return (
    <section className="sec"><div className="wrap">
      <h2>Students who have already flown</h2>
      <div className="revs">{reviews.map(r => (
        <figure key={r.name} className="rev">
          {r.photo && <img src={r.photo} alt={r.name} width={72} height={90} loading="lazy" />}
          <blockquote>{r.quote}</blockquote>
          <figcaption><b>{r.name}</b><span>{r.course}, {r.university}, {r.intake}</span></figcaption>
        </figure>))}</div>
      <p><a className="tlink" href={site.googleMaps}>Read all our reviews on Google</a></p>
    </div></section>
  );
}
