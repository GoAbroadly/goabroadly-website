/** Business facts used all over the site. Change them here only. */
export const site = {
  name: 'GoAbroadly',
  legalName: 'GoAbroadly Visa Consultancy LLP',
  tagline: 'From Ambition to Admission',
  url: (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.goabroadly.in').replace(/\/$/, ''),
  email: 'info@goabroadly.in',
  phone: { show: '+91 99986 76710', tel: '+919998676710', wa: '919998676710' },
  phone2: { show: '+91 99986 76712', tel: '+919998676712' },
  hours: 'Monday to Saturday, 10 AM to 7 PM',
  studentApp: 'https://student.goabroadly.in',
  googleMaps: 'https://www.google.com/maps/search/?api=1&query=GoAbroadly%20Visa%20Consultancy%20Ahmedabad&query_place_id=ChIJjSBXbNmbXjkRlY-8OfRDNDg',
  founder: { name: 'Saurabh Dey', role: 'Founder', photo: '' /* e.g. '/people/saurabh.jpg' */ },
  /** Saurabh's own career record, before and at GoAbroadly. Never present it as company totals. */
  record: { visas: '100+', students: '300+' },
  flightCap: '₹45,000',
  factsChecked: '29 December 2026',
};

const oldOffice = {
  line: '304, Shilp Epitome, Sindhubhavan Road, Bodakdev, Ahmedabad 380059',
  street: '304, Shilp Epitome, Sindhubhavan Road, Bodakdev', zip: '380059',
};
const newOffice = {
  line: 'Shop No. 2, First Floor, Dream Rise, Near Hetarth Party Plot, Science City Road, Sola, Ahmedabad 380060',
  street: 'Shop No. 2, First Floor, Dream Rise, Near Hetarth Party Plot, Science City Road, Sola', zip: '380060',
};
/** The site changes address by itself on 10 January 2027 (India time). */
export const moveDate = new Date('2027-01-10T00:00:00+05:30');
export function office(now = new Date()) {
  const moved = now >= moveDate;
  return { ...(moved ? newOffice : oldOffice), moved, next: moved ? null : newOffice };
}
export const mapLink = (q: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
export const wa = (text: string) => `https://wa.me/${site.phone.wa}?text=${encodeURIComponent(text)}`;
export const waDefault = wa('Hi GoAbroadly, I would like to talk about studying abroad.');

export const intakes = ['May 2027', 'September 2027', 'January 2028', 'Not sure yet'];
export const indexable = process.env.ALLOW_INDEXING === '1';
