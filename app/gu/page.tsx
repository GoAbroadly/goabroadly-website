import Link from 'next/link';
import { meta } from '@/lib/meta';
import { office, site, wa } from '@/lib/site';
export const metadata = { ...meta('/gu', 'વાલીઓ માટે: UK માં અભ્યાસ', 'UK સ્ટુડન્ટ વિઝા માટે અમારી ફી ₹0. ખર્ચ, બેંક બેલેન્સ, ફ્રી ફ્લાઇટ અને જોખમ વિશે સાદી ગુજરાતીમાં માહિતી.') };
const faqs: [string, string][] = [
  ['તમારી ફી ₹0 કેમ છે?', 'વિદ્યાર્થી યુનિવર્સિટીમાં એડમિશન લે ત્યારે યુનિવર્સિટી અમને કમિશન આપે છે. એટલે UK સ્ટુડન્ટ એપ્લિકેશન માટે અમે તમારી પાસેથી કન્સલ્ટન્સી ફી લેતા નથી.'],
  ['શું તમે વિઝાની ગેરંટી આપો છો?', 'ના. વિઝાનો નિર્ણય ફક્ત વિઝા ઓફિસર લે છે. જે કોઈ ગેરંટી આપે, તેનાથી સાવધાન રહો. અમે ફાઇલ સાચી અને પૂરી તૈયાર કરીએ છીએ.'],
  ['બેંકમાં કેટલા પૈસા બતાવવા પડે?', 'પહેલા વર્ષની બાકી ટ્યુશન ફી અને રહેવાનો ખર્ચ. રહેવા માટે લંડનમાં £14,130 અને લંડનની બહાર £10,827. આ રકમ સતત 28 દિવસ ખાતામાં રહેવી જોઈએ.'],
  ['શું માતા-પિતાનું ખાતું ચાલે?', 'હા. સંબંધનો પુરાવો અને સહી કરેલો સંમતિ પત્ર જોઈએ. કાકા, મામા કે મિત્રનું ખાતું માતા-પિતાના ખાતા તરીકે ગણાતું નથી.'],
  ['અભ્યાસમાં ગેપ હોય તો?', 'ગેપ હોય તો પણ શક્ય છે, પણ એ સમયમાં શું કર્યું તેનો સાચો પુરાવો જોઈએ. ખોટા અનુભવ પત્ર ક્યારેય ન આપશો.'],
  ['ફ્રી ફ્લાઇટ ખરેખર ફ્રી છે?', 'હા. અમારા દ્વારા UK સ્ટુડન્ટ વિઝા મળે, યુનિવર્સિટીની ડિપોઝિટ ભરાય અને એ જ ઇન્ટેકમાં મુસાફરી થાય, તો ₹45,000 સુધીની એક તરફની ટિકિટ અમે આપીએ છીએ. વિદ્યાર્થી ન જાય, એડમિશન ન લે અથવા 60 દિવસમાં કોર્સ છોડી દે, તો ટિકિટનો ખર્ચ પાછો આપવાનો રહે છે.'],
];
export default function P() {
  const o = office();
  return <div lang="gu" className="gu">
    <section className="phead"><div className="wrap">
      <h1>તમારા સંતાનને UK મોકલતા પહેલાં, આ વાંચો</h1>
      <p className="lead">UK સ્ટુડન્ટ એપ્લિકેશન માટે અમારી કન્સલ્ટન્સી ફી ₹0 છે. પૈસા ક્યાં જાય છે, શું જોખમ છે અને શું પૂછવું જોઈએ, બધું અહીં સાદી ભાષામાં.</p>
      <div className="row"><a className="btn" href={wa('નમસ્તે GoAbroadly, મારે મારા સંતાનના અભ્યાસ વિશે વાત કરવી છે.')}>WhatsApp કરો</a><a className="btn btn-line" href={`tel:${site.phone.tel}`}>ફોન કરો</a></div>
    </div></section>
    <section className="sec sec-t"><div className="wrap split"><h2 className="stick">તમે કોને કેટલા પૈસા આપો છો</h2>
      <table className="ledger"><thead><tr><th scope="col">શેના માટે</th><th scope="col">કોને</th><th scope="col">કેટલા</th></tr></thead><tbody>
        {[['અમારી ફી', 'GoAbroadly', '₹0', 1], ['લંડનની ફ્લાઇટ, એક તરફ', 'ખર્ચ અમારો', '₹45,000 સુધી', 1], ['ટ્યુશન ફી', 'યુનિવર્સિટી', 'ઓફર લેટર મુજબ'], ['વિઝા ફી', 'UK સરકાર', '£558'], ['હેલ્થ સરચાર્જ', 'UK સરકાર', '£776 દર વર્ષે']].map(r => <tr key={r[0]} data-us={!!r[3]}><th scope="row">{r[0]}</th><td data-l="કોને">{r[1]}</td><td data-l="કેટલા">{r[2]}</td></tr>)}
      </tbody></table></div></section>
    <section className="sec tint"><div className="wrap split"><h2 className="stick">ત્રણ વાત યાદ રાખો</h2><ul className="yes big">
      <li>ફી હંમેશા યુનિવર્સિટી અને સરકારને સીધી ભરો.</li><li>કોઈ પણ કર્મચારીને રોકડા અથવા પર્સનલ ખાતામાં પૈસા ન આપો. કોઈ માંગે તો તરત અમને જણાવો: {site.email}</li><li>દરેક એપ્લિકેશન મોકલતા પહેલાં વાંચો. તમારી મંજૂરી વગર અમે કંઈ મોકલતા નથી.</li></ul></div></section>
    <section className="sec"><div className="wrap faq"><h2>વાલીઓના પ્રશ્નો</h2><div>{faqs.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div></div></section>
    <section className="sec tint"><div className="wrap split"><h2 className="stick">ઓફિસમાં મળવા આવો</h2><div><p>સોમવારથી શનિવાર, સવારે 10 થી સાંજે 7.</p><p lang="en">{o.line}</p>{o.next && <><p><b>10 જાન્યુઆરી 2027 થી નવી ઓફિસ:</b></p><p lang="en">{o.next.line}</p></>}<p><Link className="tlink" href="/" lang="en">Read this website in English</Link></p></div></div></section>
  </div>;
}
