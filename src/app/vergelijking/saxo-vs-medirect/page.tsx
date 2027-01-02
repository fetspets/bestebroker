import type { Metadata } from 'next'
import Link from 'next/link'
import { aandelenKost, getBrokerById, transactiekost } from '@/data/brokers'
import { LastUpdated } from '@/components/ui/LastUpdated'
import { BreadcrumbNav, breadcrumbJsonLd } from '@/components/layout/BreadcrumbNav'
import { goLink, knopNaam } from '@/lib/affiliateLinks'
import { AffiliateLabel } from '@/components/ui/AffiliateLabel'
import { RekeningOpenen } from '@/components/broker/RekeningOpenen'
import { Bronnen, articleJsonLd, type Bron } from '@/components/ui/Bronnen'
import { SaxoRekenhulp } from '@/components/tools/SaxoRekenhulp'

const saxo = getBrokerById('saxo')!
const medirect = getBrokerById('medirect')!

const NAGEKEKEN = '2027-01-02'
const URL = 'https://www.bestebroker.be/vergelijking/saxo-vs-medirect'
const TITLE = 'Saxo vs MeDirect (2027): wie is goedkoper? Reken het na'
const DESCRIPTION =
  'MeDirect rekent €0 op ETF’s, maar bij aandelen ligt het anders. Reken je eigen kosten na en zie wat overstappen kost. Nagekeken januari 2027.'

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  openGraph: { title: TITLE, description: DESCRIPTION, url: URL, locale: 'nl_BE', type: 'article' },
  alternates: { canonical: URL },
}

const BRON = {
  medirectTarieven: 'https://www.medirect.be/wp-content/uploads/Tariffs-charges-NL.pdf',
  medirectReview: 'https://curvo.eu/nl/artikel/medirect-review',
  medirectAandelen: 'https://www.test-aankoop.be/invest/beleggen/aandelen/artikels/2026/06/medirect-verlaagt-transactiekosten-aandelen',
  medirectVsSaxo: 'https://curvo.eu/nl/artikel/medirect-vs-saxo',
  saxoRekening: 'https://www.home.saxo/nl-be/accounts/individual',
  saxoAutoInvest: 'https://www.home.saxo/nl-be/products/autoinvest',
  saxoNiveaus: 'https://www.home.saxo/nl-be/accounts/account-levels',
  saxoAutoFaq: 'https://www.help.saxo/hc/nl-be/articles/28583816709917-Hoe-start-ik-met-Saxo-AutoInvest-Alle-vragen-en-antwoorden-uit-onze-laatste-webinar',
  saxoTegoed: 'https://www.help.saxo/hc/nl-be/articles/21344673644829-Uw-transactietegoed-nog-niet-ontvangen-U-leest-alle-vragen-en-antwoord-hier',
  saxoOverstap: 'https://www.home.saxo/nl-be/accounts/switch-to-saxo',
  saxoMarge: 'https://www.home.saxo/nl-be/rates-and-conditions/commissions-charges-and-margin-schedule',
  saxoReview: 'https://curvo.eu/nl/artikel/saxo-bank-review',
  saxoBoete: 'https://www.fintechfutures.com/regulatory-actions/saxo-bank-fined-by-danish-fsa',
}

const rows: { label: string; saxo: string; medirect: string }[] = [
  { label: 'Wie is het?', saxo: 'Belgisch bijkantoor van Saxo Bank A/S (Denemarken)', medirect: 'MeDirect Bank SA, Belgische bank (toezicht FSMA en NBB)' },
  { label: 'ETF-transactiekost (Euronext)', saxo: '0,08% met minimum €2', medirect: '€0 (alle ETF’s sinds augustus 2025)' },
  { label: 'Aandelen (Euronext)', saxo: '0,08% met minimum €2', medirect: '0,15% met minimum €2,50 (minimum sinds 1 juli 2026)' },
  { label: 'Lager tarief bij groot vermogen', saxo: '0,05% vanaf €200.000 en 0,03% vanaf €1.000.000 (minimum blijft €2)', medirect: 'Geen niveaus gevonden' },
  { label: 'Automatisch spaarplan', saxo: 'AutoInvest: €2 per maand voor de aankopen, keuze uit een 80-tal ETF’s', medirect: 'Niet in ETF’s; wel in fondsen: beleggingsplan vanaf €25 per maand of het beheerde MeManaged vanaf €5.000' },
  { label: 'Aandelen in de VS', saxo: '0,08% met minimum $1', medirect: '0,15% met minimum $2,50' },
  { label: 'Wisselkoerskost (euro naar dollar)', saxo: '0,25%', medirect: '0,8%' },
  { label: 'Opties', saxo: 'Ja: €0,75 per contract in euro, $2 in dollar', medirect: 'Geen tarief in de tarievenlijst' },
  { label: 'Bewaarloon', saxo: 'Geen', medirect: 'Geen' },
  { label: 'Belgische taksen (TOB, roerende voorheffing, Reynders, meerwaardebelasting)', saxo: 'Ingehouden; opt-out voor de meerwaardebelasting kan', medirect: 'Ingehouden; opt-out voor de meerwaardebelasting kan' },
  { label: 'Securities lending (effecten uitlenen)', saxo: 'Enkel als je er zelf voor kiest (opt-in)', medirect: 'Nee' },
  { label: 'Bescherming effecten / cash', saxo: '€20.000 / €100.000 (Deens garantiefonds)', medirect: '€20.000 / €100.000 (Belgisch stelsel)' },
  { label: 'Boete van een toezichthouder (laatste 5 jaar)', saxo: 'Ja: DKK 313 miljoen, Deense toezichthouder, januari 2026 (antiwitwascontroles)', medirect: 'Geen gevonden' },
  { label: 'Effecten overzetten naar een andere bank', saxo: '€75 per lijn', medirect: '€50 per lijn (plus eventuele externe kosten)' },
  { label: 'Kosten van je vorige bank terug als je hierheen overstapt', saxo: 'Tot €1.000, als transactietegoed', medirect: 'Tot €500 per klant, hoogstens €100 per lijn, voor lijnen vanaf €500' },
  { label: 'Rekening voor een vennootschap', saxo: 'Ja', medirect: 'Nee' },
]

// Aandelenorders: berekend uit brokers.ts.
const aandelenBedragen = [500, 1000, 2500, 5000, 10000]
const lijnenVoorbeeld = [1, 3, 5, 8]
const eur = (n: number) => `€${n.toFixed(2).replace('.', ',')}`

// Rekenvoorbeeld per beleggersprofiel: makelaarsloon voor één jaar, berekend uit brokers.ts (zonder beurstaks, zonder verkopen).
// Amerikaanse aandelen: Saxo 0,08% met minimum $1 (Saxo nl-be, rekeningniveaus, 02/01/2027); MeDirect minimum $2,50 (tarievenlijst 01/07/2026), 0,15% (Curvo).
// Wisselkoerskost bij omzetting van euro: Saxo 0,25% (gelezen 03/12/2026), MeDirect 0,8% (tarievenlijst 01/07/2026).
const saxoVs = (bedrag: number) => Math.max(1, bedrag * 0.0008)
const medirectVs = (bedrag: number) => Math.max(2.5, bedrag * 0.0015)
const FX = { saxo: 0.0025, medirect: 0.008 }
const vsBedragen = [500, 1000, 5000]
const usd = (n: number) => `$${n.toFixed(2).replace('.', ',')}`
type Profiel = { naam: string; wat: string; saxo: number; medirect: number; saxoUitleg: string; munt?: 'usd' }
const profielen: Profiel[] = [
  {
    naam: 'Maandelijks in één ETF',
    wat: '€100 per maand in 1 ETF op Euronext',
    saxo: 12 * Math.min(saxo.fees.autoinvestMonthly ?? Infinity, transactiekost(saxo.fees, 100)),
    medirect: 12 * transactiekost(medirect.fees, 100),
    saxoUitleg: 'AutoInvest of losse order',
  },
  {
    naam: 'Twee keer per jaar een grotere som',
    wat: '2 × per jaar €5.000 in ETF’s op Euronext',
    saxo: 2 * transactiekost(saxo.fees, 5000),
    medirect: 2 * transactiekost(medirect.fees, 5000),
    saxoUitleg: 'losse orders, 0,08% met minimum €2',
  },
  {
    naam: 'Losse aandelen op Euronext Brussel',
    wat: '6 aandelenorders per jaar van €2.000',
    saxo: 6 * aandelenKost(saxo.fees, 2000),
    medirect: 6 * aandelenKost(medirect.fees, 2000),
    saxoUitleg: '0,08% met minimum €2',
  },
  {
    naam: 'Amerikaanse aandelen',
    wat: '6 aankopen per jaar van $1.000, betaald met euro’s',
    saxo: 6 * (saxoVs(1000) + 1000 * FX.saxo),
    medirect: 6 * (medirectVs(1000) + 1000 * FX.medirect),
    saxoUitleg: 'order plus wisselkoerskost',
    munt: 'usd',
  },
  {
    naam: 'Eén grote aandelenorder',
    wat: '1 aandelenorder van €65.000 op Euronext',
    saxo: aandelenKost(saxo.fees, 65000),
    medirect: aandelenKost(medirect.fees, 65000),
    saxoUitleg: 'losse order, niveau Bronze',
  },
]
const SAXO_OVERSTAP_MAX = 1000 // Saxo België, overstappen naar Saxo (gelezen 02/01/2027): tot €1.000 als transactietegoed
// MeDirect, tarievenlijst geldig vanaf 01/07/2026 (gelezen 02/01/2027): tot €100 per lijn en €500 per klant, lijnen vanaf €500
const medirectTerug = (lijnen: number) => Math.min(500, lijnen * Math.min(100, saxo.transferOutFee ?? 0))

const faq = [
  {
    q: 'Is MeDirect of Saxo goedkoper voor ETF’s?',
    a: 'MeDirect rekent geen makelaarsloon op ETF’s. Bij Saxo betaal je €2 per maand met AutoInvest, of 0,08% met minimum €2 per losse order. Bij één aankoop per maand is MeDirect dus €24 per jaar goedkoper. De beurstaks is bij beide gelijk: voor €1.000 IWDA kom je met beurstaks op €1,20 bij MeDirect en €3,20 bij Saxo.',
  },
  {
    q: 'Is MeDirect of Saxo goedkoper voor aandelen?',
    a: 'Saxo. Op Euronext rekent Saxo 0,08% met minimum €2 en MeDirect 0,15% met minimum €2,50. Een order van €1.000 kost €2 bij Saxo en €2,50 bij MeDirect, een order van €5.000 €4 tegenover €7,50.',
  },
  {
    q: 'Houden MeDirect en Saxo de meerwaardebelasting in?',
    a: 'Ja. Beide houden sinds 2026 de meerwaardebelasting in bij elke verkoop, naast de beurstaks, de roerende voorheffing en de Reynderstaks. Blijft je meerwaarde onder de vrijstelling (€10.000 per persoon in 2026; het bedrag wordt elk jaar geïndexeerd), dan recupereer je de ingehouden taks via je belastingaangifte. Bij beide kan je de inhouding ook weigeren en de taks zelf aangeven.',
  },
  {
    q: 'Zijn MeDirect en Saxo veilig?',
    a: 'Beide staan onder toezicht (MeDirect: FSMA en NBB; Saxo: de Deense toezichthouder, met registratie bij de NBB). Cash is beschermd tot €100.000 en effecten tot €20.000 als de bank failliet gaat. Die bescherming dekt geen koersverliezen. MeDirect leent geen effecten uit; Saxo enkel als je zelf opt-in kiest. Saxo kreeg in januari 2026 een boete van DKK 313 miljoen van de Deense toezichthouder voor tekortkomingen in de antiwitwascontroles. Bij MeDirect vonden we geen boete.',
  },
]

const faqExtra = [
  {
    q: 'Kan ik bij MeDirect of Saxo beleggen met een vennootschap of voor mijn kind?',
    a: 'Met een vennootschap kan bij Saxo, niet bij MeDirect. Een rekening op naam van een kind heeft volgens Curvo geen van beide. Een gezamenlijke rekening kan bij allebei.',
  },
]

const bronnen: Bron[] = [
  { staaft: 'MeDirect: ETF’s €0, aandelen min. €2,50 (Euronext Brussel 0,15%) en min. $2,50 in de VS, wisselkoerskost 0,8%, obligaties 0,20% (min. €15), overdracht €50 per effect, terugbetaling bij overstap tot €500 (max. €100 per lijn, lijnen vanaf €500)', label: 'MeDirect, tarievenlijst geldig vanaf 01/07/2026 (gelezen 02/01/2027)', href: BRON.medirectTarieven },
  { staaft: '0,15% op aandelen, beleggen in fondsen, taksen, opt-out meerwaardebelasting en bescherming MeDirect', label: 'Curvo, MeDirect review (03/11/2026)', href: BRON.medirectReview },
  { staaft: 'Minimum €2,50 op aandelen sinds 1 juli 2026', label: 'Test Aankoop Invest (29/06/2026)', href: BRON.medirectAandelen },
  { staaft: 'Voorbeeld €1.000 IWDA met beurstaks, fracties, securities lending, bescherming, gezamenlijke rekening, kinderrekening en vennootschap bij beide', label: 'Curvo, MeDirect vs Saxo (24/11/2026)', href: BRON.medirectVsSaxo },
  { staaft: 'Saxo: 0,08% (min. €2, VS min. $1), niveaus Silver en Gold, opties, rente op cash enkel vermeld bij Gold', label: 'Saxo België, rekeningniveaus (gelezen 02/01/2027)', href: BRON.saxoNiveaus },
  { staaft: 'AutoInvest: €2 per maand voor de aankopen, verkopen min. €2 per ETF', label: 'Saxo België, AutoInvest (gelezen 02/01/2027)', href: BRON.saxoAutoInvest },
  { staaft: 'AutoInvest: een 80-tal ETF’s, aankoop op de 5de van de maand, enkel hele stuks', label: 'Saxo België, helppagina AutoInvest (bijgewerkt 15/06/2026, gelezen 02/01/2027)', href: BRON.saxoAutoFaq },
  { staaft: 'Overstappen naar Saxo: kosten van de vorige bank vergoed tot €1.000 als transactietegoed, 1 tot 2 maanden (buitenland 3 tot 6), effecten onderweg niet verkopen', label: 'Saxo België, overstappen naar Saxo (gelezen 02/01/2027)', href: BRON.saxoOverstap },
  { staaft: 'Transactietegoed na een overstap blijft 6 maanden geldig', label: 'Saxo België, helppagina transactietegoed (bijgewerkt 03/01/2025, gelezen 02/01/2027)', href: BRON.saxoTegoed },
  { staaft: 'Wisselkoerskost Saxo: middenkoers plus of min 0,25%; overdracht €75 per lijn', label: 'Saxo België, commissies, kosten en margeschema (gelezen 03/12/2026)', href: BRON.saxoMarge },
  { staaft: 'Bewaarloon en toezicht Saxo', label: 'Saxo België, individuele rekening (gelezen 03/12/2026)', href: BRON.saxoRekening },
  { staaft: 'Opt-out meerwaardebelasting Saxo', label: 'Curvo, Saxo Bank review (24/11/2026)', href: BRON.saxoReview },
  { staaft: 'Boete Saxo', label: 'FinTech Futures, Saxo Bank fined by Danish FSA', href: BRON.saxoBoete },
]

export default function SaxoVsMeDirectPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd([{ label: 'Vergelijkingen', href: '/beste-broker-belgie' }, { label: 'Saxo vs MeDirect' }])) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd({ headline: 'Saxo vs MeDirect: wie is goedkoper voor jouw manier van beleggen?', description: DESCRIPTION, url: URL, datePublished: '2026-04-18', dateModified: NAGEKEKEN })) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: [...faq, ...faqExtra].map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
      }) }} />

      <div className="section-container py-10">
        <BreadcrumbNav items={[{ label: 'Vergelijkingen', href: '/beste-broker-belgie' }, { label: 'Saxo vs MeDirect' }]} />

        <header className="mb-8">
          <h1 className="font-display text-3xl md:text-4xl font-bold text-primary mb-3">
            Saxo vs MeDirect: wie is goedkoper voor jouw manier van beleggen?
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl mb-4">
            MeDirect is goedkoper voor ETF’s, Saxo voor aandelen. De Belgische taksen houden ze allebei in.
          </p>
          <LastUpdated date={NAGEKEKEN} label="Laatst nagekeken" />
        </header>

        <section className="card mb-10 border-l-4 border-l-accent" aria-labelledby="kort">
          <h2 id="kort" className="font-display text-xl font-bold text-primary mb-3">In het kort</h2>
          <ul className="text-sm text-gray-700 space-y-2 list-disc pl-5">
            <li><strong>ETF’s:</strong> MeDirect €0 per order; Saxo €2 per maand (AutoInvest) of 0,08% met minimum €2.</li>
            <li><strong>Aandelen:</strong> Saxo 0,08% met minimum €2; MeDirect 0,15% met minimum €2,50.</li>
            <li><strong>Automatisch beleggen in ETF’s:</strong> enkel bij Saxo.</li>
            <li><strong>Overstappen:</strong> MeDirect betaalt kosten terug, Saxo geeft tegoed. <a href="#overstappen" className="text-accent hover:underline">Rekenvoorbeeld</a>.</li>
          </ul>
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[saxo, medirect].map(broker => (
              broker.affiliateUrl && (
                <div key={broker.id}>
                  <a
                    href={goLink(broker.id, 'saxo-vs-medirect-top')}
                    target="_blank"
                    rel="sponsored nofollow noopener"
                    className="btn-outline w-full justify-center text-center py-3"
                  >
                    Rekening openen bij {knopNaam(broker)} →
                  </a>
                  <AffiliateLabel broker={broker} />
                </div>
              )
            ))}
          </div>
        </section>

        <section className="card mb-10" aria-labelledby="rekenhulp">
          <h2 id="rekenhulp" className="font-display text-xl font-bold text-primary mb-2">Reken je eigen kosten na</h2>
          <p className="text-sm text-gray-600 mb-4">De uitkomst is een berekening met de tarieven op deze pagina, geen advies. Je ingevulde cijfers blijven in je browser.</p>
          <SaxoRekenhulp saxo={saxo} ander={medirect} anderKleur="text-green-700" bron="saxo-vs-medirect-reken" />
        </section>

        <section className="card mb-10">
          <h2 className="font-display text-xl font-bold text-primary mb-4">Vergelijkingstabel Saxo en MeDirect</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm table-fixed break-words hyphens-auto">
              <thead className="border-b border-gray-100">
                <tr>
                  <th scope="col" className="w-1/2 text-left py-3 pr-2 font-semibold text-blue-700">Saxo</th>
                  <th scope="col" className="w-1/2 text-left py-3 pl-2 font-semibold text-green-700">MeDirect</th>
                </tr>
              </thead>
              {rows.map(({ label, saxo: vs, medirect: vm }) => (
                <tbody key={label} className="border-b border-gray-50">
                  <tr>
                    <th scope="rowgroup" colSpan={2} className="pt-3 pb-1 text-left font-medium text-gray-700">{label}</th>
                  </tr>
                  <tr>
                    <td className="pb-3 pr-2 text-gray-600 align-top">{vs}</td>
                    <td className="pb-3 pl-2 text-gray-600 align-top">{vm}</td>
                  </tr>
                </tbody>
              ))}
            </table>
          </div>
          <p className="text-xs text-gray-400 mt-3">Tarieven exclusief beurstaks. Bronnen onderaan deze pagina, elk met de datum waarop we ze lazen.</p>
          <RekeningOpenen brokers={[saxo, medirect]} bron="saxo-vs-medirect-tabel" className="mt-5" />
        </section>

        <section className="card mb-10">
          <h2 className="font-display text-xl font-bold text-primary mb-2">Wat kost een aandelenorder bij Saxo en MeDirect?</h2>
          <p className="text-sm text-gray-600 mb-4">Makelaarsloon voor één order op Euronext, zonder beurstaks. De gratis ETF’s van MeDirect gelden niet voor aandelen.</p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="border-b border-gray-100">
                <tr>
                  <th scope="col" className="text-left py-3 text-gray-600 font-semibold">Orderbedrag</th>
                  <th scope="col" className="text-center py-3 font-semibold text-blue-700">Saxo</th>
                  <th scope="col" className="text-center py-3 font-semibold text-green-700">MeDirect</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {aandelenBedragen.map(b => (
                  <tr key={b}>
                    <th scope="row" className="py-2.5 text-left font-medium text-gray-700">€{b.toLocaleString('nl-BE')}</th>
                    <td className="py-2.5 text-center text-gray-600">{eur(aandelenKost(saxo.fees, b))}</td>
                    <td className="py-2.5 text-center text-gray-600">{eur(aandelenKost(medirect.fees, b))}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-gray-400 mt-3">
            Berekend uit het tarief: Saxo op niveau Bronze, MeDirect volgens de tarievenlijst die geldt sinds 1 juli 2026.
          </p>

          <h3 id="amerikaanse-aandelen" className="font-semibold text-primary mt-6 mb-2">Amerikaanse aandelen: de wisselkoers weegt zwaarder dan de order</h3>
          <p className="text-sm text-gray-600 mb-3">
            Betaal je met euro’s, dan komt er een wisselkoerskost bij: 0,25% bij Saxo en 0,8% bij MeDirect. Totaal per aankoop, order en omwisseling samen:
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="border-b border-gray-100">
                <tr>
                  <th scope="col" className="text-left py-3 text-gray-600 font-semibold">Aankoop</th>
                  <th scope="col" className="text-center py-3 font-semibold text-blue-700">Saxo</th>
                  <th scope="col" className="text-center py-3 font-semibold text-green-700">MeDirect</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {vsBedragen.map(b => (
                  <tr key={b}>
                    <th scope="row" className="py-2.5 text-left font-medium text-gray-700">${b.toLocaleString('nl-BE')}</th>
                    <td className="py-2.5 text-center text-gray-600">{usd(saxoVs(b) + b * FX.saxo)}</td>
                    <td className="py-2.5 text-center text-gray-600">{usd(medirectVs(b) + b * FX.medirect)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-gray-400 mt-3">
            Zonder beurstaks. Zet je de opbrengst van een verkoop weer om naar euro’s, dan betaal je de wisselkoerskost opnieuw.
          </p>
        </section>

        <section className="card mb-10" aria-labelledby="profielen">
          <h2 id="profielen" className="font-display text-xl font-bold text-primary mb-2">Rekenvoorbeeld: welk beleggersprofiel ben jij?</h2>
          <p className="text-sm text-gray-600 mb-4">
            Vijf voorbeelden, berekend met de tarieven uit de vergelijkingstabel.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm table-fixed break-words hyphens-auto">
              <thead className="border-b border-gray-100">
                <tr>
                  <th scope="col" className="w-[46%] text-left py-3 pr-2 text-gray-600 font-semibold">Profiel</th>
                  <th scope="col" className="text-center py-3 font-semibold text-blue-700">Saxo per jaar</th>
                  <th scope="col" className="text-center py-3 font-semibold text-green-700">MeDirect per jaar</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {profielen.map(p => (
                  <tr key={p.naam}>
                    <th scope="row" className="py-2.5 pr-2 text-left align-top">
                      <span className="block font-medium text-gray-700">{p.naam}</span>
                      <span className="block text-xs font-normal text-gray-500">{p.wat}</span>
                    </th>
                    <td className={`py-2.5 text-center align-top ${p.saxo < p.medirect ? 'font-semibold text-gray-800' : 'text-gray-600'}`}>
                      {p.munt === 'usd' ? usd(p.saxo) : eur(p.saxo)}
                      <span className="block text-xs font-normal text-gray-500">{p.saxoUitleg}</span>
                    </td>
                    <td className={`py-2.5 text-center align-top ${p.medirect < p.saxo ? 'font-semibold text-gray-800' : 'text-gray-600'}`}>{p.munt === 'usd' ? usd(p.medirect) : eur(p.medirect)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-gray-400 mt-3">
            Makelaarsloon per jaar voor aankopen, zonder beurstaks (bij beide gelijk) en zonder verkopen. Saxo op niveau Bronze.
            Amerikaanse aandelen in dollar, met de wisselkoerskost erbij. Een grote ETF-order blijft bij MeDirect €0. Rekenvoorbeeld, geen advies.
          </p>
          <RekeningOpenen brokers={[saxo, medirect]} bron="saxo-vs-medirect-profielen" className="mt-5" />
        </section>

        <section className="card mb-10" id="overstappen">
          <h2 className="font-display text-xl font-bold text-primary mb-2">Wat kost overstappen?</h2>
          <p className="text-sm text-gray-600 mb-4">
            Je huidige bank rekent een kost per lijn. Eén lijn is één soort ETF of aandeel, ongeacht hoeveel stuks je hebt.
            Je nieuwe bank vergoedt die kost, maar niet op dezelfde manier.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm table-fixed break-words hyphens-auto">
              <thead className="border-b border-gray-100">
                <tr>
                  <th scope="col" className="w-[20%] text-left py-3 pr-2 text-gray-600 font-semibold">Lijnen</th>
                  <th scope="col" className="text-left py-3 px-2 font-semibold text-green-700">Van Saxo naar MeDirect</th>
                  <th scope="col" className="text-left py-3 pl-2 font-semibold text-blue-700">Van MeDirect naar Saxo*</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {lijnenVoorbeeld.map(n => {
                  const naarMedirect = n * (saxo.transferOutFee ?? 0)
                  const naarSaxo = n * (medirect.transferOutFee ?? 0)
                  return (
                    <tr key={n}>
                      <th scope="row" className="py-2.5 pr-2 text-left align-top font-medium text-gray-700">{n}</th>
                      <td className="py-2.5 px-2 align-top text-gray-600">
                        Je betaalt €{naarMedirect}
                        <span className="block text-xs text-gray-500">€{medirectTerug(n)} terug, blijft €{naarMedirect - medirectTerug(n)}</span>
                      </td>
                      <td className="py-2.5 pl-2 align-top text-gray-600">
                        Je betaalt €{naarSaxo}
                        <span className="block text-xs text-gray-500">€{Math.min(SAXO_OVERSTAP_MAX, naarSaxo)} als tegoed, niet in cash</span>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-gray-400 mt-3">* Plus eventuele externe kosten. MeDirect vergoedt enkel lijnen van minstens €500, hoogstens €100 per lijn en €500 per klant.</p>
          <ul className="text-sm text-gray-600 mt-4 space-y-2 list-disc pl-5">
            <li>
              <strong>Het tegoed van Saxo</strong> dient enkel voor transactiekosten en blijft volgens een helppagina van Saxo 6 maanden geldig.
              Plaats je in die tijd 6 orders van €2, dan gebruik je €12 van bijvoorbeeld €150. Wie weinig orders plaatst, heeft er dus weinig aan.
            </li>
            <li>
              <strong>De terugbetaling van MeDirect:</strong> hoe en tegen wanneer je ze aanvraagt, staat niet in de tarievenlijst. Vraag dat na voor je de overdracht start.
            </li>
            <li>
              <strong>Duur:</strong> reken bij Saxo op 1 tot 2 maanden. In die tijd kan je de effecten niet verkopen.
              Zo verloopt het: <Link href="/belgie/saxo-rekening-openen#overstappen" className="text-accent hover:underline">je beleggingen meenemen naar Saxo</Link>.
            </li>
            <li>
              <strong>Niets overzetten kan ook:</strong> laat alles staan en doe enkel nieuwe aankopen bij de andere broker. Verkopen en opnieuw kopen kost beurstaks en mogelijk meerwaardebelasting.
            </li>
          </ul>
        </section>

        <div className="prose-custom max-w-3xl mb-10">
          <h2 id="spaarplan">ETF’s kopen: automatisch voor €2 of zelf voor €0</h2>
          <p>
            Met Saxo AutoInvest kies je uit een 80-tal ETF’s. Saxo koopt op de 5de van de maand, als er genoeg geld op je rekening staat.
            Dat kost €2 per maand; verkopen kost minstens €2 per ETF. Bij MeDirect betaal je geen makelaarsloon op aankoop of verkoop, maar plaats je elke order zelf.
            De <Link href="/belgie/tob-uitleg">beurstaks (TOB)</Link> is bij beide gelijk. Geen van beide verkoopt fracties:
            is je maandbedrag lager dan de koers van één stuk, dan spaar je eerst op.
            Alle Saxo-tarieven staan op <Link href="/belgie/saxo-kosten">kosten van Saxo</Link>.
          </p>

          <h2 id="aanbod">Wat kan bij de ene wel en bij de andere niet?</h2>
          <ul>
            <li><strong>Opties:</strong> bij Saxo €0,75 per contract in euro. In de tarievenlijst van MeDirect staan geen opties.</li>
            <li><strong>Vennootschap:</strong> enkel bij Saxo. Een gezamenlijke rekening kan bij beide.</li>
            <li><strong>Obligaties:</strong> MeDirect rekent 0,20% met minimum €15. Saxo heeft ze ook; dat tarief keken we niet na.</li>
            <li><strong>Sparen bij dezelfde bank:</strong> MeDirect heeft spaarrekeningen. Saxo vermeldt enkel rente op cash voor Gold-klanten (vanaf €1.000.000).</li>
          </ul>

          <h2 id="belastingen">Belastingen</h2>
          <p>
            Beide houden de beurstaks, de roerende voorheffing, de Reynderstaks en de meerwaardebelasting in. Je hoeft je rekening niet bij de
            Nationale Bank te melden. Meer uitleg: <Link href="/broker-meerwaardebelasting-2026">meerwaardebelasting bij brokers</Link>.
          </p>

          <h2>Voor wie is welk verschil belangrijk?</h2>
          <ul>
            <li><strong>Je koopt zelf af en toe ETF’s:</strong> bij MeDirect betaal je geen makelaarsloon.</li>
            <li><strong>Je wil dat aankopen elke maand vanzelf gebeuren:</strong> dat kan bij Saxo met AutoInvest (€2 per maand).</li>
            <li><strong>Je koopt aandelen, zeker Amerikaanse:</strong> Saxo is goedkoper, op de order en op de wisselkoers.</li>
            <li><strong>Je belegt met een vennootschap of in opties:</strong> dan kom je bij Saxo uit.</li>
          </ul>
          <RekeningOpenen brokers={[saxo, medirect]} bron="saxo-vs-medirect-conclusie" className="my-6" />
          <p>
            Nog twijfels over de broker zelf? Op onze <Link href="/methodologie">methodologiepagina</Link> staat hoe we toezicht en boetes wegen.
            Meer details: <Link href="/reviews/medirect">review van MeDirect</Link>, <Link href="/reviews/saxo-bank-belgie">review van Saxo</Link>{' '}
            en <Link href="/vergelijking/bolero-vs-saxo">Bolero vs Saxo</Link>.
          </p>
          <p>
            Kies je voor Saxo? Op <Link href="/belgie/saxo-rekening-openen">Saxo-rekening openen, stap voor stap</Link> lees je
            wat je nodig hebt, hoe lang het duurt en wat je eerste aankoop kost.
          </p>
        </div>

        <section className="mb-10">
          <h2 className="font-display text-2xl font-bold text-primary mb-5">Veelgestelde vragen over Saxo en MeDirect</h2>
          <div className="space-y-4">
            {[...faq, ...faqExtra].map(({ q, a }) => (
              <div key={q} className="card">
                <h3 className="font-semibold text-primary mb-2">{q}</h3>
                <p className="text-sm text-gray-600">{a}</p>
              </div>
            ))}
          </div>
        </section>

        <RekeningOpenen brokers={[saxo, medirect]} bron="saxo-vs-medirect-onder" className="mb-10" />

        <Bronnen bronnen={bronnen} nagekeken={NAGEKEKEN} datumPerBron />

      </div>
    </>
  )
}
