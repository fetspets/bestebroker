import type { Metadata } from 'next'
import Link from 'next/link'
import { getBrokerById, transactiekost } from '@/data/brokers'
import { LastUpdated } from '@/components/ui/LastUpdated'
import { BreadcrumbNav, breadcrumbJsonLd } from '@/components/layout/BreadcrumbNav'
import { RekeningOpenen } from '@/components/broker/RekeningOpenen'
import { Bronnen, articleJsonLd, type Bron } from '@/components/ui/Bronnen'

const saxo = getBrokerById('saxo')!
const medirect = getBrokerById('medirect')!
const bolero = getBrokerById('bolero')!
const tr = getBrokerById('trade-republic')!

const NAGEKEKEN = '2026-12-08'
const URL = 'https://www.bestebroker.be/vergelijking/curvo-vs-brokers'
const TITLE = 'Curvo vs Saxo, MeDirect of Bolero: wanneer kost 1% te veel?'
const DESCRIPTION =
  'Curvo belegt automatisch voor je, tegen een vast percentage per jaar. Zelf ETF’s kopen bij een broker kost anders. Wat het verschil is bij €10.000, €50.000 en €100.000.'
const H1 = 'Curvo of zelf beleggen bij een broker: kosten, taksen en gemak naast elkaar'

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  openGraph: { title: TITLE, description: DESCRIPTION, url: URL, locale: 'nl_BE', type: 'article' },
  alternates: { canonical: URL },
}

const BRON = {
  curvoPrijzen: 'https://curvo.eu/nl/prijzen',
  curvoReview: 'https://investingintheweb.com/reviews/curvo-review',
  saxoAutoInvest: 'https://www.home.saxo/nl-be/products/autoinvest',
  saxoAandelen: 'https://www.home.saxo/nl-be/rates-and-conditions/stocks/commissions',
  medirect: 'https://www.medirect.be/wp-content/uploads/Tariffs-charges-EN.pdf',
  bolero: 'https://www.bolero.be/uploads/media/667ecf0aabd9a/101-tarieven-nl.pdf',
  trKosten: 'https://curvo.eu/nl/artikel/trade-republic-kosten',
  tob: 'https://curvo.eu/nl/artikel/hoe-je-de-beurstaks-van-een-etf-berekent',
}

// Curvo: jaarlijkse beheerkost per schijf (curvo.eu/nl/prijzen, gelezen 8/12/2026)
const CURVO_SCHIJVEN = [
  { tot: 50000, pct: 0.01 },
  { tot: 100000, pct: 0.0085 },
  { tot: 250000, pct: 0.007 },
  { tot: Infinity, pct: 0.006 },
]
function curvoKost(waarde: number): number {
  let rest = waarde
  let vorige = 0
  let kost = 0
  for (const s of CURVO_SCHIJVEN) {
    const deel = Math.min(rest, s.tot - vorige)
    if (deel <= 0) break
    kost += deel * s.pct
    rest -= deel
    vorige = s.tot
  }
  return kost
}

// Zelf beleggen: €200 per maand in één ETF, jaarkost makelaarsloon + beurstaks (0,12% op de aankopen)
const MAAND = 200
const TOB = 0.0012
const tobJaar = MAAND * 12 * TOB
const zelf = [
  { naam: 'Saxo (AutoInvest)', jaar: (saxo.fees.autoinvestMonthly ?? 2) * 12 },
  { naam: 'MeDirect', jaar: transactiekost(medirect.fees, MAAND) * 12 },
  { naam: 'Trade Republic (spaarplan)', jaar: (tr.fees.spaarplanPerUitvoering ?? 0) * 12 },
  { naam: 'Bolero', jaar: transactiekost(bolero.fees, MAAND) * 12 },
]

const WAARDEN = [10000, 50000, 100000]
const eur = (n: number) =>
  new Intl.NumberFormat('nl-BE', { style: 'currency', currency: 'EUR', minimumFractionDigits: Number.isInteger(Math.round(n * 100) / 100) ? 0 : 2, maximumFractionDigits: 2 }).format(n)

const rows: { label: string; curvo: string; broker: string }[] = [
  { label: 'Wat is het?', curvo: 'Automatisch beleggen in een kant-en-klare portefeuille van fondsen (vier profielen, 30% tot 100% aandelen)', broker: 'Je kiest zelf je ETF’s en plaatst orders (of zet een spaarplan of AutoInvest op)' },
  { label: 'Wie is het?', curvo: 'Handelsnaam van NNEK (Nederland), toezicht AFM; effecten bij de bewaarstichting NNBG', broker: 'Saxo, Bolero, MeDirect, Trade Republic: banken met een Belgische vestiging' },
  { label: 'Kosten', curvo: '1% per jaar tot €50.000, 0,85% tot €100.000, 0,70% tot €250.000, daarboven 0,60%', broker: 'Per order (bv. Saxo AutoInvest €2 per maand, MeDirect €0 voor ETF’s)' },
  { label: 'Kost van de fondsen zelf', curvo: '0,05% tot 0,25% per jaar', broker: 'Afhankelijk van de ETF, bv. ±0,20% voor een wereld-ETF' },
  { label: 'Beurstaks', curvo: 'Geen, volgens Curvo vallen de fondsen onder een vrijstelling', broker: '0,12% tot 1,32% per aankoop, afhankelijk van de ETF' },
  { label: 'Meerwaardebelasting (sinds 2026)', curvo: 'Geldt ook; hoe Curvo ze afhandelt, staat niet op de prijzenpagina', broker: 'Saxo, Bolero en MeDirect houden in (opt-out kan)' },
  { label: 'Melding bij de Nationale Bank', curvo: 'Ja: het is een buitenlandse rekening', broker: 'Niet nodig bij Saxo, Bolero en MeDirect' },
  { label: 'Reynderstaks (obligatiefondsen)', curvo: 'Niet ingehouden: zelf aangeven, Curvo bereidt de bedragen voor', broker: 'Ingehouden bij Saxo, Bolero en MeDirect' },
  { label: 'Herbalanceren en kiezen', curvo: 'Gebeurt automatisch', broker: 'Doe je zelf' },
  { label: 'Fracties', curvo: 'Ja, elke euro wordt belegd', broker: 'Trade Republic ja; Saxo, Bolero en MeDirect hele stuks' },
  { label: 'Minimum', curvo: '€50', broker: 'Geen, maar de kost van één stuk' },
  { label: 'Bescherming', curvo: '€20.000 (Europees beleggersbeschermingsstelsel)', broker: '€20.000 (Saxo, Trade Republic) tot €70.000 (Keytrade); cash €100.000' },
]

const faq = [
  {
    q: 'Is Curvo duurder dan zelf beleggen bij een broker?',
    a: `Bij een groter bedrag wel. Curvo rekent 1% per jaar op je portefeuille tot €50.000. Op €50.000 is dat ${eur(curvoKost(50000))} per jaar. Wie zelf elke maand €${MAAND} in één ETF koopt, betaalt bij Saxo met AutoInvest €24 per jaar en bij MeDirect €0, plus ongeveer ${eur(tobJaar)} beurstaks. Bij een kleine portefeuille is het verschil kleiner: op €2.000 kost Curvo €20 per jaar.`,
  },
  {
    q: 'Wat krijg je bij Curvo voor dat percentage?',
    a: 'Een kant-en-klare portefeuille die automatisch belegd en herbalanceerd wordt, met fracties zodat elke euro belegd is, en zonder beurstaks op de fondsen. Je hoeft zelf geen ETF’s te kiezen of orders te plaatsen.',
  },
  {
    q: 'Kan ik bij een broker ook automatisch beleggen?',
    a: 'Ja. Saxo heeft AutoInvest (€2 per maand voor de aankopen, tot 10 ETF’s), Trade Republic een gratis spaarplan met fracties, MeDirect beleggingsplannen. Herbalanceren doe je daar wel zelf.',
  },
  {
    q: 'Is Curvo veilig?',
    a: 'Curvo is een handelsnaam van het Nederlandse NNEK, onder toezicht van de AFM. De fondsen staan bij een aparte bewaarstichting (NNBG). Bij fraude of verduistering dekt een Europees stelsel tot €20.000. Geen enkele bescherming dekt koersverliezen.',
  },
]

const bronnen: Bron[] = [
  { staaft: 'Curvo: beheerkost 1% tot €50.000, 0,85% tot €100.000, 0,70% tot €250.000, 0,60% daarboven, per schijf, per kwartaal vooraf; fondsen 0,06–0,25%; geen transactie- of opnamekosten; geen beurstaks volgens Curvo; Reynderstaks bij obligatiefondsen; fracties; handelsnaam van NNEK, AFM 14001587; €20.000 beleggersbescherming', label: 'Curvo, prijzen (gelezen 8/12/2026)', href: BRON.curvoPrijzen },
  { staaft: 'Curvo: bewaring bij NNBG, minimum €50, vier portefeuilles (30–100% aandelen), fondsen van Vanguard, Amundi en iShares', label: 'Investing in the Web, Curvo review (bijgewerkt 24/11/2026)', href: BRON.curvoReview },
  { staaft: 'Curvo: buitenlandse rekening, melden bij de Nationale Bank; 30% op meerwaarden van obligatiefondsen niet ingehouden, zelf aangeven (Curvo bereidt voor); start vanaf €50', label: 'Test-Aankoop Invest, robotadviseurs (6/07/2026)', href: 'https://www.test-aankoop.be/invest/beleggen/etf/artikels/2026/07/robot-adviseurs-beste' },
  { staaft: 'Saxo AutoInvest €2 per maand voor de aankopen', label: 'Saxo België, AutoInvest (gelezen 8/12/2026)', href: BRON.saxoAutoInvest },
  { staaft: 'Saxo 0,08% met minimum €2', label: 'Saxo België, tarieven aandelen (gelezen 8/12/2026)', href: BRON.saxoAandelen },
  { staaft: 'MeDirect: ETF’s €0', label: 'MeDirect, Tariffs & charges (geldig vanaf 01/07/2026, gelezen 7/12/2026)', href: BRON.medirect },
  { staaft: 'Bolero: €2,50 tot €250', label: 'Bolero, tarieflijst S101 (gelezen 8/12/2026)', href: BRON.bolero },
  { staaft: 'Trade Republic: spaarplannen zonder kosten', label: 'Curvo, Trade Republic kosten (18/09/2026)', href: BRON.trKosten },
  { staaft: 'Beurstaks op ETF’s 0,12% of 1,32%', label: 'Curvo, beurstaks van een ETF berekenen', href: BRON.tob },
]

const crumbs = [{ label: 'Vergelijkingen', href: '/beste-broker-belgie' }, { label: 'Curvo vs brokers' }]

export default function CurvoVsBrokersPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd(crumbs)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd({ headline: H1, description: DESCRIPTION, url: URL, datePublished: NAGEKEKEN, dateModified: NAGEKEKEN })) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faq.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
      }) }} />

      <div className="section-container py-10">
        <BreadcrumbNav items={crumbs} />

        <header className="mb-8">
          <h1 className="font-display text-3xl md:text-4xl font-bold text-primary mb-3">{H1}</h1>
          <p className="text-lg text-gray-600 max-w-3xl mb-4">
            Curvo is geen broker maar een beleggingsapp: je kiest een profiel en Curvo belegt automatisch voor je in een
            portefeuille van fondsen. Daarvoor betaal je een percentage per jaar van wat je belegd hebt. Bij een broker zoals Saxo,
            MeDirect, Bolero of Trade Republic kies je zelf je ETF&apos;s en betaal je per order. Welke goedkoper is, hangt vooral af
            van hoe groot je portefeuille wordt.
          </p>
          <LastUpdated date={NAGEKEKEN} label="Laatst nagekeken" />
        </header>

        <section className="card mb-10 border-l-4 border-l-accent" aria-labelledby="kort">
          <h2 id="kort" className="font-display text-xl font-bold text-primary mb-3">In het kort</h2>
          <ul className="text-sm text-gray-700 space-y-2 list-disc pl-5">
            <li><strong>Curvo:</strong> 1% per jaar tot €50.000 (daarboven lager), alles automatisch, geen beurstaks, fracties.</li>
            <li><strong>Zelf bij een broker:</strong> een vaste kost per order of per maand, los van hoeveel je al belegd hebt; je kiest en herbalanceert zelf.</li>
            <li><strong>Op €50.000:</strong> Curvo {eur(curvoKost(50000))} per jaar; zelf €{MAAND} per maand inleggen kost €0 tot ±€30 per jaar plus ±{eur(tobJaar)} beurstaks.</li>
            <li><strong>Curvo past bij</strong> wie niets zelf wil doen en een kleiner bedrag belegt. Hoe groter de portefeuille, hoe meer het percentage weegt.</li>
          </ul>
        </section>

        <section className="card mb-10" aria-labelledby="jaarkost">
          <h2 id="jaarkost" className="font-display text-xl font-bold text-primary mb-2">Wat kost het per jaar?</h2>
          <p className="text-sm text-gray-600 mb-4">
            Curvo: beheerkost per jaar op de waarde van je portefeuille, per schijf. Zelf beleggen: €{MAAND} per maand in één ETF,
            makelaarsloon per jaar. De kost van de fondsen of ETF&apos;s zelf (0,05% tot 0,25%) zit bij beide in de koers en is hier niet meegerekend.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm table-fixed break-words">
              <thead className="border-b border-gray-100 text-gray-600">
                <tr>
                  <th scope="col" className="text-left py-2 font-semibold w-[40%]">Portefeuille</th>
                  <th scope="col" className="text-right py-2 font-semibold pl-2">Curvo per jaar</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {WAARDEN.map(w => (
                  <tr key={w}>
                    <td className="py-2.5 font-medium">{eur(w)}</td>
                    <td className="py-2.5 pl-2 text-right font-bold">{eur(curvoKost(w))}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="overflow-x-auto mt-6">
            <table className="w-full text-sm table-fixed break-words">
              <thead className="border-b border-gray-100 text-gray-600">
                <tr>
                  <th scope="col" className="text-left py-2 font-semibold w-[55%]">Zelf, €{MAAND} per maand in één ETF</th>
                  <th scope="col" className="text-right py-2 font-semibold pl-2">Per jaar</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {zelf.map(z => (
                  <tr key={z.naam}>
                    <td className="py-2.5 font-medium">{z.naam}</td>
                    <td className="py-2.5 pl-2 text-right font-bold">{eur(z.jaar)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-gray-500 mt-3 mb-5">
            Bij zelf beleggen komt er beurstaks bij op elke aankoop: bij 0,12% is dat {eur(tobJaar)} op €{MAAND * 12} per jaar. Bij Curvo
            valt die weg. De kost bij een broker blijft gelijk als je portefeuille groeit; die van Curvo stijgt mee.
          </p>
          <RekeningOpenen brokers={[bolero, medirect, saxo, tr]} bron="curvo-vs-brokers-jaarkost" />
        </section>

        <section className="card mb-10">
          <h2 className="font-display text-xl font-bold text-primary mb-4">Curvo en een broker naast elkaar</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm table-fixed break-words hyphens-auto">
              <thead className="border-b border-gray-100">
                <tr>
                  <th scope="col" className="w-[30%] text-left py-3 pr-3 text-gray-600 font-semibold">Criterium</th>
                  <th scope="col" className="text-left py-3 px-2 font-semibold text-emerald-700">Curvo</th>
                  <th scope="col" className="text-left py-3 pl-2 font-semibold text-blue-700">Zelf bij een broker</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {rows.map(({ label, curvo, broker }) => (
                  <tr key={label}>
                    <th scope="row" className="py-2.5 pr-3 text-left font-medium text-gray-700 align-top">{label}</th>
                    <td className="py-2.5 px-2 text-gray-600 align-top">{curvo}</td>
                    <td className="py-2.5 pl-2 text-gray-600 align-top">{broker}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <div className="prose-custom max-w-3xl mb-10">
          <h2 id="voor-wie">Voor wie past wat?</h2>
          <ul>
            <li><strong>Je wil er helemaal niets zelf voor doen:</strong> Curvo kiest, belegt en herbalanceert. Dat gemak heeft een prijs die meegroeit met je portefeuille.</li>
            <li><strong>Je belegt een klein bedrag:</strong> op €2.000 kost Curvo €20 per jaar; het verschil met een broker is dan klein.</li>
            <li><strong>Je bouwt een groter vermogen op:</strong> bij €50.000 of meer betaal je bij Curvo honderden euro per jaar, bij een broker meestal minder dan €50.</li>
            <li><strong>Je wil automatisch beleggen, maar goedkoper:</strong> Saxo AutoInvest (€2 per maand) of het gratis spaarplan van Trade Republic. Herbalanceren doe je dan zelf, bv. door je maandelijkse inleg te verschuiven.</li>
          </ul>
          <p>
            Een Belgische variant met hetzelfde model is Easyvest: zie <Link href="/vergelijking/easyvest-vs-brokers">Easyvest vs brokers</Link>.
            Wil je zelf beginnen? Lees eerst <Link href="/beste-etf-broker-belgie">de beste ETF-broker in België</Link> of vergelijk
            twee brokers in <Link href="/vergelijking/saxo-vs-medirect">Saxo vs MeDirect</Link> en{' '}
            <Link href="/vergelijking/bolero-vs-saxo">Bolero vs Saxo</Link>. Alle tarieven van Saxo staan op{' '}
            <Link href="/belgie/saxo-kosten">Saxo kosten</Link>. Dit is algemene informatie, geen persoonlijk advies.
          </p>
          <RekeningOpenen brokers={[bolero, medirect, saxo, tr]} bron="curvo-vs-brokers-conclusie" className="my-6" />
        </div>

        <section className="mb-10">
          <h2 className="font-display text-2xl font-bold text-primary mb-5">Veelgestelde vragen over Curvo en brokers</h2>
          <div className="space-y-4">
            {faq.map(({ q, a }) => (
              <div key={q} className="card">
                <h3 className="font-semibold text-primary mb-2">{q}</h3>
                <p className="text-sm text-gray-600">{a}</p>
              </div>
            ))}
          </div>
        </section>

        <Bronnen bronnen={bronnen} nagekeken={NAGEKEKEN} datumPerBron />
      </div>
    </>
  )
}
