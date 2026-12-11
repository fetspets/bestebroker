import type { Metadata } from 'next'
import Link from 'next/link'
import { brokers, getBrokerById, transactiekost, aandelenKost } from '@/data/brokers'
import { BrokerCard } from '@/components/broker/BrokerCard'
import { LastUpdated } from '@/components/ui/LastUpdated'
import { BreadcrumbNav, breadcrumbJsonLd } from '@/components/layout/BreadcrumbNav'
import { RekeningOpenen } from '@/components/broker/RekeningOpenen'
import { Bronnen, articleJsonLd, type Bron } from '@/components/ui/Bronnen'

const saxo = getBrokerById('saxo')!
const bolero = getBrokerById('bolero')!
const medirect = getBrokerById('medirect')!
const degiro = getBrokerById('degiro')!
const tr = getBrokerById('trade-republic')!
const keytrade = getBrokerById('keytrade')!

const NAGEKEKEN = '2026-12-11'
const URL = 'https://www.bestebroker.be/goedkoopste-broker-belgie'
const TITLE = 'Goedkoopste broker België 2026: wie wint bij €100, €1.000 of €10.000?'
const DESCRIPTION =
  'Bij €100 per maand wint een andere broker dan bij €10.000 in één keer of bij een Amerikaans aandeel. 6 brokers nagerekend, met wisselkoers en overdracht.'
const H1 = 'Goedkoopste broker in België: de kosten per orderbedrag vergeleken'

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  openGraph: { title: TITLE, description: DESCRIPTION, url: URL, locale: 'nl_BE', type: 'article' },
  alternates: { canonical: URL },
}

const BRON = {
  saxoSchema: 'https://www.home.saxo/nl-be/rates-and-conditions/commissions-charges-and-margin-schedule',
  saxoAutoInvest: 'https://www.home.saxo/nl-be/products/autoinvest',
  boleroTarieven: 'https://www.bolero.be/uploads/media/667ecf0aabd9a/101-tarieven-nl.pdf',
  boleroTaksen: 'https://www.bolero.be/uploads/media/674f2a91307aa/beurstaksen-nl.pdf',
  medirect: 'https://www.medirect.be/wp-content/uploads/Tariffs-charges-EN.pdf',
  degiroKostenEtf: 'https://curvo.eu/nl/artikel/degiro-kosten-etf',
  degiroQr: 'https://quantroutine.com/brokers/degiro-fees-explained/',
  trKosten: 'https://curvo.eu/nl/artikel/trade-republic-kosten',
  trReview: 'https://curvo.eu/nl/artikel/trade-republic-review',
  ktTarieven: 'https://assets.ctfassets.net/pniyec9izm4q/5VbvGvZ0r8C2Pk8wKneOak/01f28d383295f7a2dc45e6dca9e9275c/Tariffs-2026-NL.pdf',
  ktWissel: 'https://www.keytradebank.be/files/documentcenter/docsPricesExchRate_en.pdf',
  testAankoop: 'https://www.test-aankoop.be/invest/beleggen/aandelen/news/makelaar-kosten-vergelijking',
  tob: 'https://curvo.eu/nl/artikel/hoe-je-de-beurstaks-van-een-etf-berekent',
}

const eur = (n: number) =>
  new Intl.NumberFormat('nl-BE', { style: 'currency', currency: 'EUR', minimumFractionDigits: Number.isInteger(Math.round(n * 100) / 100) ? 0 : 2, maximumFractionDigits: 2 }).format(n)
const usd = (n: number) => `$${n.toFixed(2).replace('.', ',')}`

// ETF-order op Euronext (Amsterdam/Brussel/Parijs), makelaarsloon zonder beurstaks.
// DEGIRO: €1 voor een ETF uit de kernselectie via Tradegate, €3 voor andere ETF's.
const BEDRAGEN = [250, 500, 1000, 2500, 5000, 10000]
const MOBIEL_VERBORGEN = [2500, 10000]
const verberg = (b: number) => (MOBIEL_VERBORGEN.includes(b) ? 'hidden sm:table-cell' : '')
const eurKort = (n: number) => `€${n.toFixed(Number.isInteger(n) ? 0 : 2).replace('.', ',')}`
const kortBedrag = (b: number) => (b >= 1000 ? `€${String(b / 1000).replace('.', ',')}k` : `€${b}`)
type Rij = { broker: typeof saxo; label: string; kost: (b: number) => number; noot?: string }
const etfRijen: Rij[] = [
  { broker: medirect, label: 'MeDirect', kost: b => transactiekost(medirect.fees, b) },
  { broker: tr, label: 'Trade Republic', kost: b => transactiekost(tr.fees, b), noot: '“Beste prijs”; met “Directe prijs” €2; spaarplan €0' },
  { broker: degiro, label: 'DEGIRO', kost: b => transactiekost(degiro.fees, b), noot: 'kernselectie via Tradegate; andere ETF’s €3' },
  { broker: saxo, label: 'Saxo', kost: b => transactiekost(saxo.fees, b) },
  { broker: bolero, label: 'Bolero', kost: b => transactiekost(bolero.fees, b) },
  { broker: keytrade, label: 'Keytrade', kost: b => transactiekost(keytrade.fees, b) },
]
const goedkoopstPer = BEDRAGEN.map(b => Math.min(...etfRijen.map(r => r.kost(b))))

// Jaarkost van drie profielen (makelaarsloon, zonder beurstaks: die is bij elke broker gelijk)
type Profiel = { titel: string; uitleg: string; kosten: { naam: string; jaar: number; noot?: string }[] }
const profielen: Profiel[] = [
  {
    titel: '€100 per maand in één ETF',
    uitleg: '12 aankopen per jaar',
    kosten: [
      { naam: 'Trade Republic (spaarplan)', jaar: (tr.fees.spaarplanPerUitvoering ?? 0) * 12, noot: 'fracties' },
      { naam: 'MeDirect', jaar: transactiekost(medirect.fees, 100) * 12, noot: 'hele stuks' },
      { naam: 'DEGIRO (kernselectie)', jaar: transactiekost(degiro.fees, 100) * 12 },
      { naam: 'Saxo (AutoInvest)', jaar: (saxo.fees.autoinvestMonthly ?? 2) * 12 },
      { naam: 'Keytrade', jaar: transactiekost(keytrade.fees, 100) * 12 },
      { naam: 'Bolero', jaar: transactiekost(bolero.fees, 100) * 12 },
    ],
  },
  {
    titel: '€500 per maand in één ETF',
    uitleg: '12 aankopen per jaar',
    kosten: [
      { naam: 'Trade Republic (spaarplan)', jaar: (tr.fees.spaarplanPerUitvoering ?? 0) * 12 },
      { naam: 'MeDirect', jaar: transactiekost(medirect.fees, 500) * 12 },
      { naam: 'DEGIRO (kernselectie)', jaar: transactiekost(degiro.fees, 500) * 12 },
      { naam: 'Saxo (AutoInvest)', jaar: (saxo.fees.autoinvestMonthly ?? 2) * 12 },
      { naam: 'Bolero', jaar: transactiekost(bolero.fees, 500) * 12 },
      { naam: 'Keytrade', jaar: transactiekost(keytrade.fees, 500) * 12 },
    ],
  },
  {
    titel: '€10.000 in één keer in een ETF',
    uitleg: '1 aankoop',
    kosten: [
      { naam: 'MeDirect', jaar: transactiekost(medirect.fees, 10000) },
      { naam: 'Trade Republic', jaar: transactiekost(tr.fees, 10000) },
      { naam: 'DEGIRO (kernselectie)', jaar: transactiekost(degiro.fees, 10000) },
      { naam: 'Saxo', jaar: transactiekost(saxo.fees, 10000) },
      { naam: 'Keytrade', jaar: transactiekost(keytrade.fees, 10000) },
      { naam: 'Bolero', jaar: transactiekost(bolero.fees, 10000) },
    ],
  },
]

// Amerikaans aandeel van $2.000, betaald vanuit euro: makelaarsloon + wisselmarge (in dollar)
const VS = 2000
const vsRijen = [
  { naam: 'Saxo', loon: Math.max(VS * 0.0008, 1), wissel: VS * 0.0025, noot: '0,08% (min. $1) + 0,25%' },
  { naam: 'Keytrade', loon: 5.95, wissel: VS * 0.005, noot: '$5,95 + 0,50%' },
  { naam: 'MeDirect', loon: Math.max(VS * 0.0015, 2.5), wissel: VS * 0.008, noot: '0,15% (min. $2,50) + 0,8%' },
  { naam: 'Bolero', loon: 15, wissel: VS * 0.006, noot: '$15 + 0,60%' },
].sort((a, b) => a.loon + a.wissel - (b.loon + b.wissel))

const extraRijen = [
  { naam: 'Saxo', wissel: '0,25%', overdracht: '€75 per lijn', anders: 'AutoInvest €2 per maand' },
  { naam: 'Bolero', wissel: '0,60%', overdracht: '€50 per lijn (gratis naar KBC/CBC)', anders: '2% (max. €125) op buitenlandse dividenden' },
  { naam: 'MeDirect', wissel: '0,8%', overdracht: '€50 per effect', anders: '—' },
  { naam: 'DEGIRO', wissel: '0,25% (AutoFX)', overdracht: '€20 per lijn + externe kosten', anders: '€2,50 per jaar per buitenlandse beurs' },
  { naam: 'Trade Republic', wissel: 'ONBEKEND (zit in de koers)', overdracht: '€25 per lijn', anders: '“Directe prijs” €2 per order' },
  { naam: 'Keytrade', wissel: '0,50%', overdracht: '€50 per lijn excl. btw', anders: '—' },
]

const faq = [
  {
    q: 'Welke broker is de goedkoopste in België?',
    a: `Voor ETF’s op Euronext: MeDirect (€0 per ETF-order) en het gratis spaarplan van Trade Republic. Daarna volgen Trade Republic en DEGIRO met €1 per order. Saxo rekent 0,08% met minimum €2, Bolero en Keytrade werken met een staffel vanaf €2,50 en €2,45. Voor een Amerikaans aandeel van $2.000 vanuit euro is Saxo het goedkoopst van de vier die hun wisselkost publiceren (${usd(vsRijen[0].loon + vsRijen[0].wissel)}).`,
  },
  {
    q: 'Wat kost €100 per maand beleggen bij de goedkoopste broker?',
    a: `Bij het spaarplan van Trade Republic en bij MeDirect €0 makelaarsloon per jaar. Bij DEGIRO (kernselectie) ${eur(transactiekost(degiro.fees, 100) * 12)}, bij Saxo met AutoInvest €24, bij Bolero ${eur(transactiekost(bolero.fees, 100) * 12)}. Daarbovenop betaal je overal dezelfde beurstaks: 0,12% of 1,32%, afhankelijk van de ETF.`,
  },
  {
    q: 'Telt de beurstaks mee in de vergelijking?',
    a: 'Nee, want die is bij elke broker gelijk: het is een taks van de overheid, geen kost van de broker. Alle zes brokers op deze pagina houden de beurstaks voor je in. Welke ETF je kiest, maakt wel een groot verschil: 0,12% voor de meeste ETF’s, 1,32% voor een in België geregistreerde kapitaliserende ETF.',
  },
  {
    q: 'Welke kosten vergeten de meeste vergelijkingen?',
    a: 'De wisselkoers en de overdracht. Wie Amerikaanse aandelen koopt vanuit euro, betaalt 0,25% (Saxo, DEGIRO) tot 0,8% (MeDirect) bovenop het makelaarsloon. En wie later vertrekt, betaalt €20 (DEGIRO) tot €75 (Saxo) per lijn om zijn effecten over te zetten.',
  },
]

const bronnen: Bron[] = [
  { staaft: 'MeDirect: ETF’s €0; aandelen 0,15% met minimum €2,50 (ook VS in dollar); wisselkoersmarge 0,8%; overdracht €50 per effect', label: 'MeDirect, Tariffs & charges (geldig vanaf 01/07/2026, gelezen 7/12/2026)', href: BRON.medirect },
  { staaft: 'Saxo Bronze: 0,08% met minimum €2 (VS minimum $1); wisselkoers middenkoers ± 0,25%; overdracht €75 per lijn', label: 'Saxo België, commissies, kosten en margeschema (gelezen 3/12/2026)', href: BRON.saxoSchema },
  { staaft: 'Saxo AutoInvest €2 per maand voor de aankopen', label: 'Saxo België, AutoInvest (gelezen 8/12/2026)', href: BRON.saxoAutoInvest },
  { staaft: 'Bolero: staffel €2,50 tot €250, €5 tot €1.000, €7,50 tot €2.500, €15 per €10.000 (max. €50), VS $2,50/$5/$15; overdracht €50 per lijn; 2% (max. €125) op buitenlandse dividenden', label: 'Bolero, tarieflijst S101 (versie geldig vanaf 1/1/2026, gelezen 8/12/2026)', href: BRON.boleroTarieven },
  { staaft: 'Bolero: wisselkoersmarge 0,60%', label: 'Bolero, beurstaksen en wisselkoersmarge (versie 04-2026, gelezen 8/12/2026)', href: BRON.boleroTaksen },
  { staaft: 'DEGIRO: €1 enkel via Tradegate (kernselectie), anders €2 + €1 behandelingskosten', label: 'Curvo, DEGIRO-kosten voor ETF’s (22/10/2026)', href: BRON.degiroKostenEtf },
  { staaft: 'DEGIRO: overdracht €20 per positie plus externe kosten, AutoFX 0,25%', label: 'Quantroutine, DEGIRO fees explained (bijgewerkt augustus 2026, gelezen 8/12/2026)', href: BRON.degiroQr },
  { staaft: 'Trade Republic: €1 per order (“Beste prijs”), €2 (“Directe prijs”, sinds juli 2026), spaarplannen gratis, wisselkosten zonder bedrag; Belgische rekening houdt de taksen in', label: 'Curvo, Trade Republic kosten (18/09/2026, gelezen 11/12/2026)', href: BRON.trKosten },
  { staaft: 'Trade Republic: overdracht €25 per lijn', label: 'Curvo, Trade Republic review (3/11/2026)', href: BRON.trReview },
  { staaft: 'Keytrade: Euronext €2,45 / €5,95 / €14,95 + €7,50 per €10.000; VS $5,95 tot $2.500; overdracht €50 per lijn excl. btw', label: 'Keytrade Bank, tarieven FEN/05-2026 (geldig vanaf 18/05/2026, gelezen 8/12/2026)', href: BRON.ktTarieven },
  { staaft: 'Keytrade: wisselcommissie 0,50% (document geldig vanaf 10/11/2016; nieuwere versie niet gevonden)', label: 'Keytrade Bank, wisselkoersen (gelezen 8/12/2026)', href: BRON.ktWissel },
  { staaft: 'DEGIRO €2,50 per jaar per buitenlandse beurs; DEGIRO en Saxo wisselkoers 0,25%; vergelijking van 19 brokers (zonder wisselkosten in de simulaties)', label: 'Test-Aankoop Invest, kosten van 19 brokers (4/09/2026, gelezen 11/12/2026)', href: BRON.testAankoop },
  { staaft: 'Overstappen naar Saxo: kosten van de vorige bank vergoed tot €1.000 als transactietegoed', label: 'Saxo België, overstappen naar Saxo (gelezen 3/12/2026)', href: 'https://www.home.saxo/nl-be/accounts/switch-to-saxo' },
  { staaft: 'Keytrade vergoedt transferkosten tot €2.500 per kalenderjaar, in cash', label: 'Keytrade Bank, effectentransfer naar Keytrade (gelezen 8/12/2026)', href: 'https://www.keytradebank.be/nl/hulp/Effectentransfer-naar-Keytrade-Bank' },
  { staaft: 'Overstap naar Bolero: €20 gratis makelaarsloon per overgezette lijn van minstens €500 (max. €400)', label: 'Bolero, FAQ kosten transfereren naar Bolero (gelezen 8/12/2026)', href: 'https://www.bolero.be/nl/support/veelgestelde-vragen/betaal-ik-kosten-voor-het-transfereren-van-mijn-effecten-naar-bolero' },
  { staaft: 'Beurstaks op ETF’s 0,12% of 1,32%', label: 'Curvo, beurstaks van een ETF berekenen', href: BRON.tob },
]

const crumbs = [{ label: 'Beste broker België', href: '/beste-broker-belgie' }, { label: 'Goedkoopste broker' }]

// Kaarten onderaan: van goedkoopst naar duurst voor één ETF-order van €1.000 (objectief, niet op partnerschap)
const sortedByFee = [...brokers].sort((a, b) => transactiekost(a.fees, 1000) - transactiekost(b.fees, 1000))

const th = 'py-2 font-semibold'

export default function GoedkoopsteBrokerPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd(crumbs)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd({ headline: H1, description: DESCRIPTION, url: URL, datePublished: '2026-04-01', dateModified: NAGEKEKEN })) }} />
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
            &quot;De goedkoopste broker&quot; bestaat niet los van wat je koopt. Wie elke maand €100 in een ETF stopt, betaalt het
            minst bij een andere broker dan wie €10.000 in één keer belegt of Amerikaanse aandelen koopt. Hieronder staan zes
            brokers die de Belgische taksen voor je inhouden, met hun kosten per orderbedrag, de wisselkoers en wat vertrekken kost.
          </p>
          <LastUpdated date={NAGEKEKEN} label="Laatst nagekeken" />
        </header>

        <section className="card mb-10 border-l-4 border-l-accent" aria-labelledby="kort">
          <h2 id="kort" className="font-display text-xl font-bold text-primary mb-3">In het kort</h2>
          <ul className="text-sm text-gray-700 space-y-2 list-disc pl-5">
            <li><strong>ETF’s, elk bedrag:</strong> MeDirect rekent €0 per ETF-order; Trade Republic heeft een gratis spaarplan (met fracties).</li>
            <li><strong>€1 per order:</strong> Trade Republic en DEGIRO (DEGIRO enkel voor ETF’s uit de kernselectie via Tradegate, anders €3).</li>
            <li><strong>Grote orders:</strong> Saxo rekent 0,08% met minimum €2, dus {eur(transactiekost(saxo.fees, 10000))} op €10.000; Bolero en Keytrade rond €15.</li>
            <li><strong>Amerikaanse aandelen vanuit euro:</strong> {vsRijen[0].naam} is het goedkoopst van de brokers die hun wisselkost publiceren: {usd(vsRijen[0].loon + vsRijen[0].wissel)} op een aandeel van $2.000, tegenover {usd(vsRijen[vsRijen.length - 1].loon + vsRijen[vsRijen.length - 1].wissel)} bij {vsRijen[vsRijen.length - 1].naam}.</li>
            <li><strong>Gelijk overal:</strong> de beurstaks (0,12% of 1,32% op ETF’s). Geen van de zes rekent bewaarloon.</li>
          </ul>
          <RekeningOpenen brokers={[medirect, tr, degiro, saxo]} bron="goedkoopste-kort" className="mt-5" />
        </section>

        <section className="card mb-10" aria-labelledby="per-bedrag">
          <h2 id="per-bedrag" className="font-display text-xl font-bold text-primary mb-2">Wat kost één ETF-order? Per bedrag</h2>
          <p className="text-sm text-gray-600 mb-4">
            Makelaarsloon voor een ETF op Euronext (Amsterdam, Brussel, Parijs), zonder beurstaks, per orderbedrag (€1k = €1.000; op gsm zonder €2,5k en €10k). Het laagste bedrag per kolom is vet.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm table-fixed break-words hyphens-auto">
              <thead className="border-b border-gray-100 text-gray-600">
                <tr>
                  <th scope="col" className={`${th} text-left w-[26%]`}>Broker</th>
                  {BEDRAGEN.map(b => (
                    <th key={b} scope="col" className={`${th} text-right pl-1 text-xs sm:text-sm whitespace-nowrap ${verberg(b)}`}><abbr title={eur(b)} className="no-underline">{kortBedrag(b)}</abbr></th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {etfRijen.map(r => (
                  <tr key={r.label}>
                    <th scope="row" className="py-2.5 text-left font-medium text-gray-700 align-top">
                      {r.label}
                      {r.noot && <span className="block text-xs font-normal text-gray-500">{r.noot}</span>}
                    </th>
                    {BEDRAGEN.map((b, i) => {
                      const k = r.kost(b)
                      return (
                        <td key={b} className={`py-2.5 pl-1 text-right align-top text-xs sm:text-sm ${verberg(b)} ${k === goedkoopstPer[i] ? 'font-bold text-success' : 'text-gray-700'}`}>
                          {eurKort(k)}
                        </td>
                      )
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-gray-500 mt-3">
            Op Xetra (Duitsland) en in de VS gelden andere tarieven; zie de pagina’s per broker. Aandelen op Euronext: MeDirect 0,15%
            met minimum €2,50 ({eur(aandelenKost(medirect.fees, 1000))} op €1.000), Saxo 0,08% met minimum €2, Bolero en Keytrade
            dezelfde staffel als voor ETF’s, Trade Republic €1. Het aandelentarief van DEGIRO voor Belgen geven de bronnen niet
            eenduidig; daarom staat het hier niet.
          </p>
        </section>

        <section className="mb-10" aria-labelledby="profielen">
          <h2 id="profielen" className="font-display text-2xl font-bold text-primary mb-2">Wat kost het per jaar? Drie profielen</h2>
          <p className="text-sm text-gray-600 mb-5 max-w-3xl">
            Makelaarsloon per jaar, van goedkoop naar duur. De beurstaks komt er overal bij en is overal gelijk: bij 0,12% is dat
            €1,44 op €1.200 per jaar.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {profielen.map(p => {
              const gesorteerd = [...p.kosten].sort((a, b) => a.jaar - b.jaar)
              return (
                <div key={p.titel} className="card">
                  <h3 className="font-semibold text-primary mb-1">{p.titel}</h3>
                  <p className="text-xs text-gray-500 mb-3">{p.uitleg}</p>
                  <table className="w-full text-sm table-fixed break-words">
                    <tbody className="divide-y divide-gray-50">
                      {gesorteerd.map(k => (
                        <tr key={k.naam}>
                          <th scope="row" className="py-2 text-left font-medium text-gray-700">{k.naam}</th>
                          <td className="py-2 pl-2 text-right font-bold w-[30%]">{eur(k.jaar)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )
            })}
          </div>
          <p className="text-xs text-gray-500 mt-3 max-w-3xl">
            Bij een spaarplan of AutoInvest koop je automatisch. MeDirect, DEGIRO, Bolero en Keytrade rekenen een gewone order;
            daar koop je hele stuks, dus met €100 lukt dat enkel bij een ETF die minder kost dan €100. Trade Republic koopt fracties.
          </p>
        </section>

        <section className="card mb-10" aria-labelledby="vs">
          <h2 id="vs" className="font-display text-xl font-bold text-primary mb-2">Amerikaanse aandelen: de wisselkoers weegt het zwaarst</h2>
          <p className="text-sm text-gray-600 mb-4">
            Een Amerikaans aandeel van ${VS.toLocaleString('nl-BE')}, betaald vanuit euro. Makelaarsloon plus de marge op de wisselkoers, in dollar.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm table-fixed break-words hyphens-auto">
              <thead className="border-b border-gray-100 text-gray-600">
                <tr>
                  <th scope="col" className={`${th} text-left w-[24%]`}>Broker</th>
                  <th scope="col" className={`${th} text-right pl-1`}>Loon</th>
                  <th scope="col" className={`${th} text-right pl-1`}>Wissel</th>
                  <th scope="col" className={`${th} text-right pl-1`}>Samen</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {vsRijen.map((r, i) => (
                  <tr key={r.naam}>
                    <th scope="row" className="py-2.5 text-left font-medium text-gray-700 align-top">
                      {r.naam}
                      <span className="block text-xs font-normal text-gray-500">{r.noot}</span>
                    </th>
                    <td className="py-2.5 pl-1 text-right align-top">{usd(r.loon)}</td>
                    <td className="py-2.5 pl-1 text-right align-top">{usd(r.wissel)}</td>
                    <td className={`py-2.5 pl-1 text-right align-top font-bold ${i === 0 ? 'text-success' : ''}`}>{usd(r.loon + r.wissel)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-gray-500 mt-3 mb-5">
            DEGIRO rekent 0,25% wisselkost (AutoFX), maar het aandelentarief voor Belgen is niet eenduidig gepubliceerd. Trade Republic
            rekent €1 per order; de wisselkost zit in de koers en wordt niet als percentage vermeld (ONBEKEND). Verkoop je later en wissel
            je terug naar euro, dan betaal je de marge opnieuw. Meer uitleg: <Link href="/belgie/amerikaanse-aandelen-nachts-handelen" className="text-accent hover:underline">Amerikaanse aandelen ’s nachts handelen</Link>.
          </p>
          <RekeningOpenen brokers={[saxo, keytrade]} bron="goedkoopste-vs-aandelen" />
        </section>

        <section className="card mb-10" aria-labelledby="extra">
          <h2 id="extra" className="font-display text-xl font-bold text-primary mb-2">De kosten die je pas later ziet</h2>
          <p className="text-sm text-gray-600 mb-4">Wisselkoers, vertrekken naar een andere broker en andere vaste kosten.</p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm table-fixed break-words hyphens-auto">
              <thead className="border-b border-gray-100 text-gray-600">
                <tr>
                  <th scope="col" className={`${th} text-left w-[22%]`}>Broker</th>
                  <th scope="col" className={`${th} text-left pl-2`}>Wissel&shy;koers</th>
                  <th scope="col" className={`${th} text-left pl-2`}>Overdracht naar elders</th>
                  <th scope="col" className={`${th} text-left pl-2`}>Andere</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {extraRijen.map(r => (
                  <tr key={r.naam}>
                    <th scope="row" className="py-2.5 text-left font-medium text-gray-700 align-top">{r.naam}</th>
                    <td className="py-2.5 pl-2 text-gray-600 align-top">{r.wissel}</td>
                    <td className="py-2.5 pl-2 text-gray-600 align-top">{r.overdracht}</td>
                    <td className="py-2.5 pl-2 text-gray-600 align-top">{r.anders}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-gray-500 mt-3">
            Geen van de zes rekent bewaarloon. Overstappen kan ook voordeel opleveren: Saxo vergoedt de kosten van je vorige bank tot
            €1.000 als transactietegoed, Keytrade tot €2.500 per jaar in cash, Bolero €20 per lijn als gratis makelaarsloon.
          </p>
        </section>

        <div className="prose-custom max-w-3xl mb-10">
          <h2 id="kiezen">Welke goedkope broker past bij jou?</h2>
          <ul>
            <li><strong>Je belegt elke maand een vast bedrag in ETF’s:</strong> het spaarplan van Trade Republic of MeDirect (€0). Saxo AutoInvest kost €24 per jaar, maar koopt automatisch in tot 10 ETF’s.</li>
            <li><strong>Je koopt een paar keer per jaar een groter bedrag:</strong> bij €5.000 of meer is het verschil tussen MeDirect, Trade Republic, DEGIRO en Saxo hooguit {eur(transactiekost(saxo.fees, 5000))} per order.</li>
            <li><strong>Je koopt Amerikaanse aandelen:</strong> kijk eerst naar de wisselkoers. Bij MeDirect kost die op $2.000 vijf keer zoveel als het makelaarsloon.</li>
            <li><strong>Je wil een Belgische bank:</strong> Bolero (KBC) is duurder per order, maar effecten uitlenen gebeurt er niet en overdracht naar KBC of CBC is gratis.</li>
          </ul>
          <p>
            Goedkoop is niet het enige criterium: ook toezicht, bescherming en of je broker effecten uitleent tellen. Die weging staat
            in <Link href="/beste-broker-belgie">de beste broker in België</Link> en, voor ETF’s, in{' '}
            <Link href="/beste-etf-broker-belgie">de beste ETF-broker</Link>. Per paar uitgerekend:{' '}
            <Link href="/vergelijking/saxo-vs-medirect">Saxo vs MeDirect</Link>,{' '}
            <Link href="/vergelijking/saxo-vs-trade-republic">Saxo vs Trade Republic</Link>,{' '}
            <Link href="/vergelijking/saxo-vs-degiro">Saxo vs DEGIRO</Link>,{' '}
            <Link href="/vergelijking/degiro-vs-bolero">DEGIRO vs Bolero</Link> en{' '}
            <Link href="/vergelijking/bolero-vs-saxo">Bolero vs Saxo</Link>. Alle tarieven per broker:{' '}
            <Link href="/belgie/bolero-kosten">Bolero kosten</Link> en <Link href="/belgie/saxo-kosten">Saxo kosten</Link>. Wat 1%
            beheerkost per jaar kost: <Link href="/vergelijking/curvo-vs-brokers">Curvo vs brokers</Link>. Je eigen bedrag over 20 jaar:{' '}
            <Link href="/tools/brokerkosten-calculator">de kostencalculator</Link>. Dit is algemene informatie, geen persoonlijk advies.
          </p>
          <RekeningOpenen brokers={[medirect, tr, degiro, saxo, bolero, keytrade]} bron="goedkoopste-conclusie" className="my-6" />
        </div>

        <section className="mb-10">
          <h2 className="font-display text-2xl font-bold text-primary mb-5">Veelgestelde vragen over de goedkoopste broker</h2>
          <div className="space-y-4">
            {faq.map(({ q, a }) => (
              <div key={q} className="card">
                <h3 className="font-semibold text-primary mb-2">{q}</h3>
                <p className="text-sm text-gray-600">{a}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-10">
          <h2 className="font-display text-2xl font-bold text-primary mb-2">Alle brokers, van goedkoop naar duur</h2>
          <p className="text-sm text-gray-600 mb-6">Volgorde volgens het makelaarsloon voor één ETF-order van €1.000.</p>
          <div className="space-y-6">
            {sortedByFee.map((broker, i) => (
              <BrokerCard key={broker.id} broker={broker} rank={i + 1} source="goedkoopste-page" />
            ))}
          </div>
        </section>

        <Bronnen bronnen={bronnen} nagekeken={NAGEKEKEN} datumPerBron />
      </div>
    </>
  )
}
