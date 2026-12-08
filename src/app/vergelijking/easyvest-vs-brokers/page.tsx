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
const keytrade = getBrokerById('keytrade')!

const NAGEKEKEN = '2026-12-08'
const URL = 'https://www.bestebroker.be/vergelijking/easyvest-vs-brokers'
const TITLE = 'Easyvest vs Saxo, Bolero of MeDirect: wat kost het gemak?'
const DESCRIPTION =
  'Easyvest belegt voor je in twee ETF’s, tegen een percentage per jaar. Zelf dezelfde ETF’s kopen bij een broker kost anders. Het verschil bij €10.000, €50.000 en €100.000.'
const H1 = 'Easyvest of zelf beleggen bij een broker: kosten, taksen en gemak'

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  openGraph: { title: TITLE, description: DESCRIPTION, url: URL, locale: 'nl_BE', type: 'article' },
  alternates: { canonical: URL },
}

const BRON = {
  easyvestKosten: 'https://www.easyvest.be/en/costs-fees-and-taxes-of-easyvest',
  easyvestPrijzen: 'https://www.easyvest.be/en/pricing',
  testAankoop: 'https://www.test-aankoop.be/invest/beleggen/etf/artikels/2026/07/robot-adviseurs-beste',
  saxoAutoInvest: 'https://www.home.saxo/nl-be/products/autoinvest',
  medirect: 'https://www.medirect.be/wp-content/uploads/Tariffs-charges-EN.pdf',
  bolero: 'https://www.bolero.be/uploads/media/667ecf0aabd9a/101-tarieven-nl.pdf',
  keytrade: 'https://assets.ctfassets.net/pniyec9izm4q/5VbvGvZ0r8C2Pk8wKneOak/01f28d383295f7a2dc45e6dca9e9275c/Tariffs-2026-NL.pdf',
}

// Easyvest: beheerkost per jaar volgens de totale waarde van de portefeuille (easyvest.be, gelezen 8/12/2026).
// Easyvest schrijft dat het percentage afhangt van de totale waarde; we rekenen dus met het percentage van de schijf
// waarin de hele portefeuille valt.
const EASYVEST_SCHIJVEN = [
  { vanaf: 0, pct: 0.01 },
  { vanaf: 25000, pct: 0.009 },
  { vanaf: 50000, pct: 0.0075 },
  { vanaf: 100000, pct: 0.006 },
  { vanaf: 250000, pct: 0.005 },
  { vanaf: 1000000, pct: 0.0045 },
  { vanaf: 2500000, pct: 0.004 },
]
function easyvestPct(waarde: number) {
  let pct = EASYVEST_SCHIJVEN[0].pct
  for (const s of EASYVEST_SCHIJVEN) if (waarde >= s.vanaf) pct = s.pct
  return pct
}
const easyvestKost = (w: number) => w * easyvestPct(w)

const MAAND = 200
const zelf = [
  { naam: 'Bolero', jaar: transactiekost(bolero.fees, MAAND) * 12 },
  { naam: 'Keytrade', jaar: transactiekost(keytrade.fees, MAAND) * 12 },
  { naam: 'MeDirect', jaar: transactiekost(medirect.fees, MAAND) * 12 },
  { naam: 'Saxo (AutoInvest)', jaar: (saxo.fees.autoinvestMonthly ?? 2) * 12 },
]

const WAARDEN = [10000, 50000, 100000]
const eur = (n: number) =>
  new Intl.NumberFormat('nl-BE', { style: 'currency', currency: 'EUR', minimumFractionDigits: Number.isInteger(Math.round(n * 100) / 100) ? 0 : 2, maximumFractionDigits: 2 }).format(n)
const pct = (n: number) => (n * 100).toLocaleString('nl-BE', { maximumFractionDigits: 2 }) + '%'

const rows: { label: string; ev: string; broker: string }[] = [
  { label: 'Wat is het?', ev: 'Beheer op maat: Easyvest belegt voor je in een portefeuille van twee ETF’s (wereldwijde aandelen en Europese staatsobligaties), in tien risicoprofielen', broker: 'Je kiest zelf je ETF’s en plaatst orders, of zet een spaarplan of AutoInvest op' },
  { label: 'Wie is het?', ev: 'Easyvest NV, Belgisch bedrijf onder toezicht van de FSMA (vermogensbeheer)', broker: 'Banken met een Belgische vestiging (Saxo, Bolero, MeDirect, Keytrade)' },
  { label: 'Kosten', ev: '1% per jaar tot €25.000, 0,90% tot €50.000, 0,75% tot €100.000, 0,60% tot €250.000, daarboven lager; maandelijks aangerekend', broker: 'Per order of per maand, los van hoeveel je al belegd hebt' },
  { label: 'Makelaarsloon en bewaarloon', ev: 'Inbegrepen (gratis volgens Easyvest)', broker: 'Makelaarsloon per order; geen bewaarloon bij deze vier' },
  { label: 'Kost van de ETF’s zelf', ev: 'Gemiddeld ±0,16% per jaar, bovenop de beheerkost', broker: 'Afhankelijk van de ETF, bv. ±0,20% voor een wereld-ETF' },
  { label: 'Beurstaks', ev: '0,12% bij aankoop en verkoop', broker: '0,12% tot 1,32% per transactie, afhankelijk van de ETF' },
  { label: 'Meerwaardebelasting (sinds 2026)', ev: 'Ingehouden door Easyvest', broker: 'Saxo, Bolero, MeDirect en Keytrade houden in (opt-out kan)' },
  { label: 'Melding bij de Nationale Bank', ev: 'Niet nodig (Belgisch)', broker: 'Niet nodig bij deze vier' },
  { label: 'Herbalanceren', ev: 'Gebeurt automatisch', broker: 'Doe je zelf' },
  { label: 'Extra', ev: 'Pensioenplanner, gratis portefeuille-audit, afspraken mogelijk', broker: 'Saxo: AutoInvest tot 10 ETF’s; MeDirect: beleggingsplannen' },
]

const faq = [
  {
    q: 'Is Easyvest duurder dan zelf beleggen bij een broker?',
    a: `Bij de meeste bedragen wel. Easyvest rekent 1% per jaar tot €25.000; op €50.000 is dat ${pct(easyvestPct(50000))}, of ${eur(easyvestKost(50000))} per jaar. Wie zelf elke maand €${MAAND} in een ETF koopt, betaalt aan makelaarsloon €0 (MeDirect) tot ±€30 per jaar (Bolero, Keytrade), los van de grootte van de portefeuille.`,
  },
  {
    q: 'Waarin belegt Easyvest?',
    a: 'In twee ETF’s: één in wereldwijde aandelen en één in Europese staatsobligaties. Je risicoprofiel bepaalt de verhouding tussen beide, in tien profielen. Easyvest koopt, verkoopt en herbalanceert voor je.',
  },
  {
    q: 'Houdt Easyvest de Belgische taksen in?',
    a: 'Easyvest is een Belgisch bedrijf en houdt de meerwaardebelasting in. Op de ETF’s betaal je 0,12% beurstaks bij aankoop en verkoop. Je hoeft de rekening niet te melden bij de Nationale Bank.',
  },
  {
    q: 'Wat is het verschil met Curvo?',
    a: 'Beide beleggen automatisch voor je tegen een percentage per jaar (1% voor kleinere bedragen). Easyvest is Belgisch en belegt in ETF’s, met beurstaks. Curvo is Nederlands en belegt in indexfondsen zonder beurstaks, maar je meldt de rekening bij de Nationale Bank. Zie Curvo vs brokers.',
  },
]

const bronnen: Bron[] = [
  { staaft: 'Easyvest: beheerkost incl. btw 1% (< €25.000), 0,90%, 0,75%, 0,60%, 0,50%, 0,45%, 0,40%, maandelijks 1/12 op de waarde eind van de maand; makelaars- en bewaarloon gratis; ETF-kosten gemiddeld ±0,16%; TOB 0,12% bij aan- en verkoop; meerwaardebelasting ingehouden; Easyvest NV, toezicht FSMA', label: 'Easyvest, costs, fees and taxes (bijgewerkt 26/11/2026, gelezen 8/12/2026)', href: BRON.easyvestKosten },
  { staaft: 'Easyvest: het percentage hangt af van de totale waarde van de portefeuille', label: 'Easyvest, pricing (gelezen 8/12/2026)', href: BRON.easyvestPrijzen },
  { staaft: 'Easyvest: tien portefeuilles met twee ETF’s (wereldaandelen en Europese staatsobligaties), pensioenplanner, gratis audit, afspraken', label: 'Test-Aankoop Invest, robotadviseurs (6/07/2026)', href: BRON.testAankoop },
  { staaft: 'Saxo AutoInvest €2 per maand', label: 'Saxo België, AutoInvest (gelezen 8/12/2026)', href: BRON.saxoAutoInvest },
  { staaft: 'MeDirect: ETF’s €0', label: 'MeDirect, Tariffs & charges (geldig vanaf 01/07/2026, gelezen 7/12/2026)', href: BRON.medirect },
  { staaft: 'Bolero: €2,50 tot €250', label: 'Bolero, tarieflijst S101 (gelezen 8/12/2026)', href: BRON.bolero },
  { staaft: 'Keytrade: €2,45 tot €250', label: 'Keytrade Bank, tarieven FEN/05-2026 (gelezen 8/12/2026)', href: BRON.keytrade },
]

const crumbs = [{ label: 'Vergelijkingen', href: '/beste-broker-belgie' }, { label: 'Easyvest vs brokers' }]

export default function EasyvestVsBrokersPage() {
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
            Easyvest is geen broker maar een Belgische vermogensbeheerder: je kiest een risicoprofiel en Easyvest belegt voor je in
            twee ETF&apos;s. Daarvoor betaal je een percentage per jaar van je portefeuille. Bij een broker zoals Saxo, Bolero, MeDirect
            of Keytrade koop je zelf ETF&apos;s en betaal je per order. Het verschil groeit met de grootte van je portefeuille.
          </p>
          <LastUpdated date={NAGEKEKEN} label="Laatst nagekeken" />
        </header>

        <section className="card mb-10 border-l-4 border-l-accent" aria-labelledby="kort">
          <h2 id="kort" className="font-display text-xl font-bold text-primary mb-3">In het kort</h2>
          <ul className="text-sm text-gray-700 space-y-2 list-disc pl-5">
            <li><strong>Easyvest:</strong> 1% per jaar tot €25.000, lager bij grotere bedragen; makelaars- en bewaarloon inbegrepen; alles automatisch.</li>
            <li><strong>Zelf bij een broker:</strong> €0 tot ±€30 per jaar makelaarsloon bij €{MAAND} per maand, ongeacht hoe groot je portefeuille is.</li>
            <li><strong>Taksen:</strong> beurstaks 0,12% bij beide; Easyvest en de vier brokers houden de meerwaardebelasting in.</li>
            <li><strong>Easyvest past bij</strong> wie geen enkele beslissing zelf wil nemen. Wie twee ETF&apos;s zelf kan kopen, betaalt bij een broker veel minder.</li>
          </ul>
        </section>

        <section className="card mb-10" aria-labelledby="jaarkost">
          <h2 id="jaarkost" className="font-display text-xl font-bold text-primary mb-2">Wat kost het per jaar?</h2>
          <p className="text-sm text-gray-600 mb-4">
            Easyvest: beheerkost per jaar op de waarde van je portefeuille, met het percentage van de schijf waarin je totale
            portefeuille valt (zo beschrijft Easyvest het). Zelf beleggen: €{MAAND} per maand in één ETF, makelaarsloon per jaar.
            De kost van de ETF&apos;s zelf en de beurstaks zijn bij beide gelijkaardig en hier niet meegerekend.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm table-fixed break-words">
              <thead className="border-b border-gray-100 text-gray-600">
                <tr>
                  <th scope="col" className="text-left py-2 font-semibold w-[40%]">Portefeuille</th>
                  <th scope="col" className="text-right py-2 font-semibold pl-2">Tarief</th>
                  <th scope="col" className="text-right py-2 font-semibold pl-2">Easyvest per jaar</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {WAARDEN.map(w => (
                  <tr key={w}>
                    <td className="py-2.5 font-medium">{eur(w)}</td>
                    <td className="py-2.5 pl-2 text-right">{pct(easyvestPct(w))}</td>
                    <td className="py-2.5 pl-2 text-right font-bold">{eur(easyvestKost(w))}</td>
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
            Wil je net als bij Easyvest in twee ETF&apos;s beleggen (aandelen en obligaties), dan betaal je bij een broker per order: bij
            Saxo blijft AutoInvest €2 per maand, bij MeDirect €0. Herbalanceren doe je dan zelf.
          </p>
          <RekeningOpenen brokers={[bolero, keytrade, medirect, saxo]} bron="easyvest-vs-brokers-jaarkost" />
        </section>

        <section className="card mb-10">
          <h2 className="font-display text-xl font-bold text-primary mb-4">Easyvest en een broker naast elkaar</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm table-fixed break-words hyphens-auto">
              <thead className="border-b border-gray-100">
                <tr>
                  <th scope="col" className="w-[30%] text-left py-3 pr-3 text-gray-600 font-semibold">Criterium</th>
                  <th scope="col" className="text-left py-3 px-2 font-semibold text-emerald-700">Easyvest</th>
                  <th scope="col" className="text-left py-3 pl-2 font-semibold text-blue-700">Zelf bij een broker</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {rows.map(({ label, ev, broker }) => (
                  <tr key={label}>
                    <th scope="row" className="py-2.5 pr-3 text-left font-medium text-gray-700 align-top">{label}</th>
                    <td className="py-2.5 px-2 text-gray-600 align-top">{ev}</td>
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
            <li><strong>Je wil geen enkele keuze zelf maken:</strong> Easyvest kiest de verhouding, belegt en herbalanceert, en je kan iemand spreken.</li>
            <li><strong>Je kan twee ETF&apos;s zelf kopen:</strong> bij een broker betaal je voor hetzelfde een fractie van de kost, zeker als je portefeuille groeit.</li>
            <li><strong>Je wil automatisch, maar goedkoper:</strong> Saxo AutoInvest (€2 per maand, tot 10 ETF&apos;s) of de beleggingsplannen van MeDirect.</li>
          </ul>
          <p>
            Ook Curvo werkt met een percentage per jaar: zie <Link href="/vergelijking/curvo-vs-brokers">Curvo vs brokers</Link>. Zelf beginnen?
            Lees <Link href="/beste-etf-broker-belgie">de beste ETF-broker in België</Link> of vergelijk{' '}
            <Link href="/vergelijking/saxo-vs-medirect">Saxo vs MeDirect</Link>. Dit is algemene informatie, geen persoonlijk advies.
          </p>
          <RekeningOpenen brokers={[bolero, keytrade, medirect, saxo]} bron="easyvest-vs-brokers-conclusie" className="my-6" />
        </div>

        <section className="mb-10">
          <h2 className="font-display text-2xl font-bold text-primary mb-5">Veelgestelde vragen over Easyvest en brokers</h2>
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
