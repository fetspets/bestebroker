import type { Metadata } from 'next'
import Link from 'next/link'
import { BreadcrumbNav, breadcrumbJsonLd } from '@/components/layout/BreadcrumbNav'
import { LastUpdated } from '@/components/ui/LastUpdated'
import { Bronnen, articleJsonLd, type Bron } from '@/components/ui/Bronnen'
import { BrokerSnelkeuze } from '@/components/broker/BrokerSnelkeuze'
import { brokers } from '@/data/brokers'

const URL = 'https://www.bestebroker.be/belgie/pensioensparen-vs-etf'
const NAGEKEKEN = '2026-12-29'
const TITLE = 'Pensioensparen of ETF beleggen? Wat is beter?'
const DESCRIPTION =
  'Pensioensparen geeft tot €337,50 belastingvoordeel per jaar, een ETF niet. Hoeveel moet een ETF dan meer opbrengen? Met rekenvoorbeeld en bronnen.'

/** Scorevolgorde (methodologie), nooit op commissie. */
const opScore = [...brokers].sort((a, b) => b.rating - a.rating)

const bronnen: Bron[] = [
  { staaft: 'Bedragen 2026: €1.050 aan 30%, €1.350 aan 25% op het hele bedrag; omslagpunt €1.260', label: 'Finlo, pensioensparen (10/10/2026, gelezen 29/12/2026)', href: 'https://finlo.be/nl/sparen/pensioensparen' },
  { staaft: 'Zelfde bedragen; hogere grens elk jaar bevestigen, anders wordt het deel boven €1.050 teruggestort', label: 'Crelan, €1.050 of €1.350 (gelezen 29/12/2026)', href: 'https://www.crelan.be/nl/particulieren/sparen-en-beleggen/fiscaal-sparen/artikel/pensioensparen-kiest-u-voor-1050-1350-euro' },
  { staaft: 'Vervroegd opnemen: 33% plus gemeentetaks; eindbelasting 8% op 60, of op de 10e verjaardag van het contract als je na je 55e begon; storten met voordeel tot 64', label: 'Test-Aankoop (24/07/2026, gelezen 29/12/2026)', href: 'https://www.test-aankoop.be/invest/sparen/pensioensparen/artikels/2026/07/opname-kapitaal' },
  { staaft: 'Eindbelasting op een fictief rendement van 4,75% per jaar bij fondsen', label: 'Test-Aankoop (12/06/2025, gelezen 29/12/2026)', href: 'https://www.test-aankoop.be/invest/sparen/pensioensparen/news/2025/06/belasting-meerwaarde' },
  { staaft: 'Geen meerwaardebelasting van 10% op pensioensparen; stortingen na 60 zonder nieuwe eindbelasting', label: 'Curvo, belastingen op pensioensparen (11/08/2026, gelezen 29/12/2026)', href: 'https://curvo.eu/nl/artikel/pensioensparen-belastingen' },
  { staaft: 'Nettorendement pensioenspaarfondsen: gemiddeld 4,64% per jaar over 15 jaar (2011–2025) en 3,72% over 10 jaar', label: 'FSMA, advies pensioensparen (29/06/2026), p. 38–39', href: 'https://www.fsma.be/sites/default/files/media/files/2026-06/2026-06_advies_pensioensparen.pdf' },
  { staaft: 'MSCI World in euro, netto: 12,14% per jaar over 10 jaar en 6,64% sinds 29/12/2000 (stand 30/11/2026)', label: 'MSCI, factsheet MSCI World (EUR)', href: 'https://www.msci.com/documents/10199/890dd84d-3750-4656-87f2-1229ed5a5d6e' },
]

// Rekenvoorbeeld: 30 jaar lang op het einde van elk jaar storten, alles opnemen op 60.
const JAREN = 30
const INLEG = 1050
const VOORDEEL = INLEG * 0.3
const NETTO = INLEG - VOORDEEL
/** Eindwaarde van 1 euro per jaar, gestort op het einde van elk jaar. */
const factor = (r: number) => (Math.pow(1 + r, JAREN) - 1) / r
/** Pensioenfonds: eindkapitaal min 8% op het fictieve kapitaal aan 4,75%. */
const pensioen = (r: number) => INLEG * factor(r) - 0.08 * INLEG * factor(0.0475)
/** ETF met hetzelfde nettobedrag: 0,12% TOB bij aankoop en verkoop, 10% op de meerwaarde boven €10.000 in één jaar. */
const etf = (r: number) => {
  const bruto = (NETTO * factor(r)) / 1.0012
  const meerwaarde = bruto - NETTO * JAREN
  return bruto - bruto * 0.0012 - Math.max(0, meerwaarde - 10000) * 0.1
}
const PF = 0.04
const doel = pensioen(PF)
/** Rendement waarbij de ETF evenveel oplevert als het pensioenfonds. */
const gelijk = (() => {
  let lo = 0.01
  let hi = 0.15
  for (let i = 0; i < 60; i++) {
    const m = (lo + hi) / 2
    if (etf(m) < doel) lo = m
    else hi = m
  }
  return lo
})()
const eur0 = (n: number) => `€${new Intl.NumberFormat('nl-BE').format(Math.round(n / 100) * 100)}`
const pct = (n: number) => `${(n * 100).toFixed(1).replace('.', ',')}%`

const faq = [
  {
    q: 'Is pensioensparen of ETF beleggen beter?',
    a: `Dat hangt af van je horizon, je risico en of je het geld vóór je 60e nodig hebt. Pensioensparen geeft 25 of 30% belastingvoordeel op je inleg, maar je zit vast tot 60. Een ETF kan je altijd verkopen, maar geeft geen belastingvoordeel. In ons rekenvoorbeeld over ${JAREN} jaar moet een ETF ongeveer ${pct(gelijk)} per jaar opbrengen om een pensioenspaarfonds aan ${pct(PF)} te evenaren.`,
  },
  {
    q: 'Hoeveel belastingvoordeel geeft pensioensparen in 2026?',
    a: 'Tot €1.050 krijg je 30% terug: maximaal €315. Kies je de hogere grens van €1.350, dan krijg je 25% op het hele bedrag: maximaal €337,50. De hogere grens brengt pas meer op als je meer dan €1.260 stort.',
  },
  {
    q: 'Kan ik pensioensparen combineren met ETF beleggen?',
    a: 'Ja. Pensioensparen is begrensd op €1.050 of €1.350 per jaar (2026). Wat je daarboven wil beleggen, kan via een gewone effectenrekening bij een broker.',
  },
  {
    q: 'Wat gebeurt er met mijn pensioensparen op 60 jaar?',
    a: 'Op je 60e betaal je één keer 8% eindbelasting. Bij een fonds rekent de fiscus met een fictief rendement van 4,75% per jaar. Begon je pas na je 55e, dan valt de belasting op de tiende verjaardag van je contract. Je mag daarna tot je 64e blijven storten met belastingvoordeel.',
  },
  {
    q: 'Betaal je meerwaardebelasting op pensioensparen?',
    a: 'Nee. De meerwaardebelasting van 10% geldt niet voor Belgisch pensioensparen. Bij een ETF betaal je ze wel, op de meerwaarde boven €10.000 per jaar.',
  },
]

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  openGraph: { title: TITLE, description: DESCRIPTION, url: URL, locale: 'nl_BE', type: 'article' },
  alternates: { canonical: URL },
}

const verschillen = [
  { label: 'Belastingvoordeel', pensioen: '30% tot €1.050 of 25% tot €1.350 per jaar', etf: 'Geen' },
  { label: 'Je geld opnemen', pensioen: 'Vanaf 60. Vroeger kost 33% plus gemeentetaks', etf: 'Altijd, aan de koers van dat moment' },
  { label: 'Belasting op het einde', pensioen: '8%, één keer', etf: '10% op meerwaarde boven €10.000 per jaar, plus beurstaks' },
  { label: 'Hoeveel per jaar', pensioen: 'Hoogstens €1.350', etf: 'Geen grens' },
  { label: 'Risico', pensioen: 'Fonds: aandelen en obligaties, kan dalen', etf: 'Wereld-ETF: enkel aandelen, schommelt sterker' },
  { label: 'Rendement in het verleden', pensioen: '3,7% per jaar over 10 jaar, 4,6% over 15 jaar', etf: 'MSCI World: 12,1% per jaar over 10 jaar, 6,6% sinds eind 2000' },
]

export default function PensioensparenVsEtfPage() {
  const crumbs = [{ label: 'België', href: '/belgie/tob-uitleg' }, { label: 'Pensioensparen vs ETF' }]
  const jsonLd = [
    articleJsonLd({ headline: TITLE, description: DESCRIPTION, url: URL, dateModified: NAGEKEKEN }),
    breadcrumbJsonLd(crumbs),
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faq.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    },
  ]

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <div className="section-container py-10">
        <BreadcrumbNav items={crumbs} />

        <header className="mb-8">
          <h1 className="font-display text-3xl md:text-4xl font-bold text-primary mb-3">
            Pensioensparen of ETF beleggen? Wat is beter voor Belgen? (2026)
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl mb-4">
            Pensioensparen geeft elk jaar belastingvoordeel, maar je geld zit vast tot je 60e. Een ETF kan je altijd verkopen,
            zonder voordeel vooraf. Hieronder staat hoeveel een ETF meer moet opbrengen om dat goed te maken.
          </p>
          <LastUpdated date={NAGEKEKEN} />
        </header>

        <section className="card mb-10 max-w-3xl" aria-labelledby="verschil">
          <h2 id="verschil" className="font-display text-xl font-bold text-primary mb-4">De verschillen naast elkaar</h2>
          <table className="w-full table-fixed break-words hyphens-auto text-sm">
            <thead className="border-b border-gray-100">
              <tr>
                <th scope="col" className="text-left py-3 text-gray-600 font-semibold">Verschil</th>
                <th scope="col" className="text-left py-3 px-2 font-semibold text-primary">Pensioensparen</th>
                <th scope="col" className="text-left py-3 px-2 font-semibold text-primary">ETF</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {verschillen.map(v => (
                <tr key={v.label}>
                  <th scope="row" className="py-2.5 pr-2 text-left font-medium text-gray-700 align-top">{v.label}</th>
                  <td className="py-2.5 px-2 text-gray-600 align-top">{v.pensioen}</td>
                  <td className="py-2.5 px-2 text-gray-600 align-top">{v.etf}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="text-xs text-gray-500 mt-3">
            De periodes verschillen en een index rekent geen fondskosten. Rendementen uit het verleden bieden geen garantie voor de
            toekomst.
          </p>
        </section>

        <section className="card mb-10 max-w-3xl" aria-labelledby="broker">
          <h2 id="broker" className="font-display text-xl font-bold text-primary mb-2">Kies je (ook) voor ETF’s? Dit kost een broker</h2>
          <p className="text-sm text-gray-600 mb-3">
            Pensioensparen doe je bij een bank of verzekeraar, een ETF koop je via een broker. De beurstaks komt er overal bij.
          </p>
          <BrokerSnelkeuze brokers={opScore} bron="pensioensparen-etf" reviewLink />
          <p className="text-xs text-gray-500 mt-3">Volgorde: onze score, niet of een broker ons betaalt.</p>
        </section>

        <div className="prose-custom max-w-3xl mb-10">
          <h2>Hoeveel moet een ETF meer opbrengen?</h2>
          <p>
            Stort je €1.050 in een pensioenspaarfonds, dan krijg je €315 terug. Je betaalt dus zelf <strong>€735</strong>. Een eerlijke
            vergelijking legt daar een ETF van €735 per jaar naast. Na {JAREN} jaar, op je 60e, na belastingen:
          </p>
          <ul>
            <li>Pensioenspaarfonds dat {pct(PF)} per jaar opbrengt: <strong>±{eur0(doel)}</strong></li>
            {[0.04, 0.06, 0.08].map(r => (
              <li key={r}>ETF die {pct(r)} per jaar opbrengt: <strong>±{eur0(etf(r))}</strong></li>
            ))}
          </ul>
          <p>
            Bij ongeveer <strong>{pct(gelijk)} per jaar</strong> komen ze gelijk uit. Brengt de ETF minder op, dan wint in dit
            voorbeeld het pensioensparen. Brengt ze meer op, dan wint de ETF. Niemand kent die rendementen vooraf, en een ETF met
            enkel aandelen kan net vóór je 60e fors lager staan.
          </p>
          <p className="text-sm text-gray-600">
            Aannames: storting op het einde van elk jaar, rendement na lopende kosten, geen instapkost bij het fonds en geen
            orderkost bij de broker, 8% eindbelasting op een fictief rendement van 4,75%, 0,12% beurstaks bij aankoop en verkoop,
            alles in één jaar verkocht met één vrijstelling van €10.000 (niet geïndexeerd). De rendementen zijn rekenvoorbeelden,
            geen voorspelling.
          </p>

          <h2>€1.050 of €1.350: welke grens in 2026?</h2>
          <ul>
            <li><strong>Tot €1.050:</strong> 30% terug, hoogstens <strong>€315</strong></li>
            <li><strong>Tot €1.350:</strong> 25% terug op het hele bedrag, hoogstens <strong>€337,50</strong></li>
          </ul>
          <p>
            Stort je tussen €1.050 en €1.260, dan krijg je met de hogere grens minder terug dan met €1.050. Bij €1.200 is dat €300 in
            plaats van €315. Pas <strong>boven €1.260</strong> brengt de hogere grens meer op. Je moet die keuze elk jaar bevestigen.
            Doe je dat niet, dan stort je bank het deel boven €1.050 terug (Crelan). De bedragen voor 2027 vonden we op 29 december
            2026 nog niet.
          </p>

          <h2>Vastzitten tot 60: wat kost vroeger opnemen?</h2>
          <p>
            Neem je je pensioenspaargeld vóór je 60e op, dan betaal je <strong>33% plus gemeentetaks</strong> op het opgenomen bedrag.
            Heb je het geld misschien eerder nodig, dan weegt dat zwaarder dan het jaarlijkse voordeel.
          </p>
          <p>
            Een ETF verkoop je wanneer je wil. Je krijgt dan de koers van dat moment, en die kan lager zijn dan wat je betaalde.
          </p>

          <h2>Welke belasting betaal je op het einde?</h2>
          <p>
            Pensioensparen: één keer <strong>8%</strong> op je 60e. Begon je na je 55e, dan valt die belasting op de tiende verjaardag
            van je contract. De meerwaardebelasting van 10% geldt niet voor pensioensparen.
          </p>
          <p>
            ETF: <strong>10%</strong> op je meerwaarde boven €10.000 per jaar, plus beurstaks bij elke aankoop en verkoop. Meer in{' '}
            <Link href="/belgie/meerwaardebelasting-2026-uitleg">meerwaardebelasting 2026 uitgelegd</Link> en{' '}
            <Link href="/belgie/tob-uitleg">TOB uitgelegd</Link>.
          </p>

          <h2>Wanneer past welke keuze?</h2>
          <ul>
            <li><strong>Pensioensparen</strong> past eerder als je het geld zeker niet vóór je 60e nodig hebt, genoeg belastingen betaalt om het voordeel te krijgen en minder schommelingen wil.</li>
            <li><strong>Een ETF</strong> past eerder als je aan je geld moet kunnen, meer dan €1.350 per jaar wil beleggen en grote koersdalingen kan uitzitten.</li>
            <li><strong>Allebei</strong> kan ook: het ene sluit het andere niet uit.</li>
          </ul>
          <p>Dit is algemene informatie, geen persoonlijk advies.</p>

          <h2>Veelgestelde vragen</h2>
          {faq.map(f => (
            <div key={f.q}>
              <h3>{f.q}</h3>
              <p>{f.a}</p>
            </div>
          ))}
        </div>

        <Bronnen bronnen={bronnen} nagekeken={NAGEKEKEN} datumPerBron />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            { href: '/belgie/etf-kopen-beginners', label: 'Hoe koop je een ETF in België?' },
            { href: '/beste-etf-broker-belgie', label: 'ETF-brokers in België vergeleken' },
            { href: '/belgie/meerwaardebelasting-2026-uitleg', label: 'Meerwaardebelasting 2026' },
            { href: '/belgie/vwce-vs-iwda', label: 'VWCE vs IWDA: welke ETF?' },
          ].map(({ href, label }) => (
            <Link key={href} href={href} className="card hover:shadow-md transition-shadow group">
              <p className="font-semibold text-primary group-hover:text-accent transition-colors">{label} →</p>
            </Link>
          ))}
        </div>
      </div>
    </>
  )
}
