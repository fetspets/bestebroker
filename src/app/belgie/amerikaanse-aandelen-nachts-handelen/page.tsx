import type { Metadata } from 'next'
import Link from 'next/link'
import { getBrokerById } from '@/data/brokers'
import { LastUpdated } from '@/components/ui/LastUpdated'
import { BreadcrumbNav, breadcrumbJsonLd } from '@/components/layout/BreadcrumbNav'
import { Bronnen, articleJsonLd, type Bron } from '@/components/ui/Bronnen'
import { RekeningOpenen } from '@/components/broker/RekeningOpenen'

const saxo = getBrokerById('saxo')!

const GEPUBLICEERD = '2026-12-09'
const NAGEKEKEN = '2026-12-30'
const URL = 'https://www.bestebroker.be/belgie/amerikaanse-aandelen-nachts-handelen'
const TITLE = "Amerikaanse aandelen 's nachts handelen: wie kan het al?"
const DESCRIPTION =
  'Nasdaq is sinds 7/12 bijna 23 uur per dag open. Maar bij welke Belgische broker kan je om 3 uur ’s nachts al kopen, en wat kost dat? We checkten 9 brokers.'
const H1 = 'Amerikaanse aandelen ’s nachts handelen vanuit België'

const BRON = {
  testAankoop: 'https://www.test-aankoop.be/invest/beleggen/markten-en-wisselkoersen/artikels/amerikaanse-beurzen-nieuwe-handelsuren-23-uur-per-dag',
  morganLewis: 'https://www.morganlewis.com/pubs/2026/12/nyse-arca-and-nasdaq-to-launch-23-hour-trading-sessions',
  euronews: 'https://finance.yahoo.com/markets/stocks/articles/23-hour-trading-us-stocks-070128204.html',
  saxoBe: 'https://www.home.saxo/nl-be/products/stocks',
  saxoPers: 'https://www.home.saxo/en-sg/content/commentaries/pr/press-release/extended-trading-hours-07122026',
  saxoTarief: 'https://www.home.saxo/nl-be/rates-and-conditions/commissions-charges-and-margin-schedule',
  financeMagnates: 'https://www.financemagnates.com/forex/brokers/saxo-takes-us-stock-trading-to-23-hours-as-japans-biggest-online-brokers-wait/',
  lynx: 'https://www.lynx.be/beurs/beurs-koersen/beursinfo/beurs-nieuws-tips/overnight-trading-amerikaanse-aandelen/',
  revolut: 'https://help.revolut.com/en-DE/help/wealth/stocks/trading-stocks/when-can-i-trade/when-can-i-trade/',
  brokerView: 'https://www.brokerview.nl/beurs/amerikaanse-beurs-23-uur-handel',
  deBelegger: 'https://www.debelegger.nl/post/nasdaq-eerste-nachtsessie-23-5-nederlandse-beleggers',
  stockTitan: 'https://www.stocktitan.net/articles/nasdaq-23-hour-trading-night-session-december-2026',
  matchMyBroker: 'https://www.matchmybroker.com/articles/24-5-us-stock-trading',
  boleroUren: 'https://www.bolero.be/nl/support/veelgestelde-vragen/wat-zijn-de-handelstijden-voor-de-handel-in-trackers',
  feestdagen: 'https://www.stocktitan.net/articles/stock-market-open-christmas-eve-new-years-eve-2026',
  keytrade: 'https://www.keytradebank.be/en/transaction-rules-extended-hours-trading',
  euPersonalFinance: 'https://www.eupersonalfinance.eu/articles/us-stocks-23-hour-trading',
}

const bronnen: Bron[] = [
  { staaft: 'Nasdaq en NYSE Arca handelen sinds zondag 6/12/2026 21:00 ET (ma 7/12 03:00 Belgische tijd) bijna 23 uur per dag; uren in Belgische tijd (nacht 3u tot 9.55u bij Nasdaq, tot 10u bij NYSE Arca; voorbeurs 10–15.30u; regulier 15.30–22u; nabeurs 22–2u; pauze 2–3u); de klassieke NYSE houdt zijn uren; minder liquiditeit en grotere spreads buiten de gewone uren', label: 'Test-Aankoop Invest, "Amerikaanse beurzen 23 uur per dag open" (4/12/2026)', href: BRON.testAankoop },
  { staaft: 'Week van zondag 21:00 ET tot vrijdag 20:00 ET; enkel orders met limietprijs; orders meer dan 20% van de referentieprijs geweigerd; trades tussen 21:00 en middernacht ET krijgen de handelsdatum van de volgende kalenderdag; particulieren enkel via een broker die lid is', label: 'Morgan Lewis, "NYSE Arca and Nasdaq to launch 23-hour trading sessions" (4/12/2026)', href: BRON.morganLewis },
  { staaft: 'Marktorders worden ’s nachts niet aanvaard op Nasdaq en NYSE Arca; particulieren kunnen de nieuwe sessies enkel gebruiken als hun broker ze aanbiedt', label: 'Euronews via Yahoo Finance, "What 23-hour trading of US stocks means for European investors" (1/12/2026)', href: BRON.euronews },
  { staaft: 'Saxo België: "Handel 23 uur per dag, 5 dagen per week in Amerikaanse aandelen" van zondag 21.00 uur tot vrijdag 17.00 uur; Amerikaanse aandelen vanaf $1 (0,08%), wisselkoerskost 0,25%', label: 'Saxo België, productpagina Aandelen (opnieuw gelezen 16/12/2026, kopie van 15/12/2026)', href: BRON.saxoBe },
  { staaft: 'Saxo: vanaf 7/12/2026 voor klanten wereldwijd; nachtsessie 21:00–04:00 ET; enkel een deel van de meest liquide Amerikaanse aandelen en ETF’s (lijst in het platform); vrijdag en 31/12 sluit de handel om 17:00 ET', label: 'Saxo, persbericht "Saxo extends U.S. trading hours as markets move towards 23/5 access" (6/12/2026)', href: BRON.saxoPers },
  { staaft: 'Saxo-tarief Bronze: 0,08% met minimum $1 op Amerikaanse aandelen; wisselkoerskost 0,25%', label: 'Saxo België, commissies, kosten en margeschema (gelezen 3/12/2026)', href: BRON.saxoTarief },
  { staaft: 'Saxo-strateeg: "Better access does not necessarily mean better prices"; onderzoek van Citadel Securities: ’s nachts waren de spreads 2,5 tot 3,1 keer zo breed als tijdens de gewone uren (vóór de beurzen meededen)', label: 'Finance Magnates, "Saxo takes US stock trading to 23 hours" (7/12/2026)', href: BRON.financeMagnates },
  { staaft: 'SEC-memo (augustus 2026): tussen 20:00 en 04:00 ET gebeurde gemiddeld 0,9% van het volume; de 10 drukste aandelen namen 43,4% van het nachtvolume voor hun rekening', label: 'StockTitan, "When Nasdaq’s 23-hour trading starts" (6/12/2026)', href: BRON.stockTitan },
  { staaft: 'LYNX: 24 uur per dag handelen tijdens de handelsweek via de EARLY-sessie, die de vroegere OVERNIGHT-instelling vervangt', label: 'LYNX België, "Overnight trading: 23/5 handelen in Amerikaanse aandelen" (7/12/2026)', href: BRON.lynx },
  { staaft: 'Revolut: voorbeurs 10:00–15:30 en nabeurs 22:00–02:00 (Belgische wintertijd), enkel met limietorders; geen nachtsessie voor aandelen vermeld', label: 'Revolut Help, "Trading hours" (gelezen 9/12/2026)', href: BRON.revolut },
  { staaft: 'DEGIRO: gepubliceerde uren Nasdaq/NYSE 15.30–22.00 uur, Tradegate 07.30–22.00 uur; geen nachtsessie. Trade Republic: niet te bevestigen', label: 'BrokerView, "Amerikaanse beurs 23 uur open" (bijgewerkt 30/11/2026)', href: BRON.brokerView },
  { staaft: 'Trade Republic verhandelt Amerikaanse aandelen op een Duitse beursplaats van 07.30 tot 23.00 uur op weekdagen', label: 'MatchMyBroker, "24/5 US stock trading 2026" (brokerpagina’s nagekeken 2/12/2026)', href: BRON.matchMyBroker },
  { staaft: 'Geen nachtsessie bij Trade Republic (7.30–23 uur), DEGIRO (Tradegate tot 22 uur), Lightyear en Revolut. Saxo opende een nachtsessie op 7/12/2026 (21:00–04:00 ET), enkel limietorders', label: 'EU Personal Finance, "23-hour US stock trading" (brokers nagekeken 15/12/2026)', href: BRON.euPersonalFinance },
  { staaft: 'Feestdagen: 24/12 gewone handel tot 13:00 ET en nabeurs tot 17:00 ET, geen nachtsessie na 24/12 en na 31/12, gesloten op 25/12 en 1/1, nachtsessie hervat op zondag 27/12 en 3/1 om 21:00 ET', label: 'StockTitan, "Is the stock market open on Christmas Eve 2026?" (bijgewerkt 21/12/2026)', href: BRON.feestdagen },
  { staaft: 'Bolero: trackers op de Amerikaanse beurzen doorlopend van 15.30 tot 22 uur; geen voorbeurs, nabeurs of nachtsessie vermeld', label: 'Bolero, handelstijden trackers (gelezen 30/12/2026)', href: BRON.boleroUren },
  { staaft: 'Keytrade: voorbeurs 14.00–15.15 uur en nabeurs 22.15–00.30 uur voor Amerikaanse markten, enkel limiet- en dagorders; geen nachtsessie vermeld, pagina zonder datum of tijdzone', label: 'Keytrade Bank, extended hours trading (gelezen 23/12/2026)', href: BRON.keytrade },
  { staaft: 'Open orders worden om 9.55 uur geannuleerd; Amerikaanse feestdagen kunnen het rooster inkorten; rond de omschakeling naar zomertijd kan het startuur een uur verschuiven', label: 'De Belegger, "Nasdaq opent de nachthandel" (7/12/2026)', href: BRON.deBelegger },
]

const sessies = [
  { naam: 'Nachtsessie (nieuw)', be: '03.00 – 10.00 uur', et: '21.00 – 04.00', noot: 'Nasdaq stopt om 9.55 uur, NYSE Arca om 10 uur. Enkel limietorders.' },
  { naam: 'Voorbeurs', be: '10.00 – 15.30 uur', et: '04.00 – 09.30', noot: 'Bestond al, maar niet elke broker biedt ze aan.' },
  { naam: 'Gewone beursuren', be: '15.30 – 22.00 uur', et: '09.30 – 16.00', noot: 'Meeste volume, kleinste spreads. Openings- en slotkoers.' },
  { naam: 'Nabeurs', be: '22.00 – 02.00 uur', et: '16.00 – 20.00', noot: 'Bestond al, vaak met limietorders.' },
  { naam: 'Pauze', be: '02.00 – 03.00 uur', et: '20.00 – 21.00', noot: 'Geen handel op de beurzen (onderhoud en verwerking).' },
]

type Stand = 'ja' | 'deels' | 'nee' | 'onbekend'
const brokersNacht: { naam: string; stand: Stand; nacht: string; detail: string; bron: string }[] = [
  { naam: 'Saxo', stand: 'ja', nacht: 'Ja, sinds 7/12/2026', detail: 'Van zondag 21 uur tot vrijdag 17 uur New Yorkse tijd (ma 3 uur tot vr 23 uur bij ons). Enkel een selectie liquide aandelen en ETF’s. Geen aparte nachtkost vermeld: gewoon 0,08% (min. $1) + 0,25% wissel.', bron: 'Saxo België, persbericht 6/12' },
  { naam: 'LYNX', stand: 'ja', nacht: 'Ja (EARLY-sessie)', detail: 'Via Interactive Brokers, limietorders. Tarief niet vermeld in de aankondiging.', bron: 'LYNX 7/12' },
  { naam: 'Revolut', stand: 'deels', nacht: 'Nee', detail: 'Wel voorbeurs (10–15.30 uur) en nabeurs (22–2 uur), met limietorders.', bron: 'Revolut Help' },
  { naam: 'Trade Republic', stand: 'nee', nacht: 'Nee', detail: 'Handelt Amerikaanse aandelen op een Duitse beursplaats, 7.30 tot 23 uur. Geen nachtsessie.', bron: 'EU Personal Finance 15/12, MatchMyBroker' },
  { naam: 'DEGIRO', stand: 'nee', nacht: 'Niet aangekondigd', detail: 'Gepubliceerde uren VS: 15.30–22 uur; Tradegate 7.30–22 uur.', bron: 'BrokerView 30/11, EU Personal Finance 15/12' },
  { naam: 'Bolero', stand: 'nee', nacht: 'Niet aangekondigd', detail: 'Gepubliceerde uren voor Amerikaanse trackers: 15.30–22 uur. Voor- en nabeurs of nachtsessie staan er niet bij.', bron: 'Bolero, gelezen 30/12' },
  { naam: 'Keytrade Bank', stand: 'deels', nacht: 'Niet aangekondigd', detail: 'Wel voorbeurs (14–15.15 uur) en nabeurs (22.15–0.30 uur), met limietorders. De pagina vermeldt geen nachtsessie.', bron: 'Keytrade Bank, gelezen 23/12' },
  { naam: 'MeDirect', stand: 'onbekend', nacht: 'ONBEKEND / niet aangekondigd', detail: 'Geen aankondiging gevonden.', bron: 'gezocht 30/12' },
  { naam: 'Lightyear', stand: 'nee', nacht: 'Nee', detail: 'Ruimere uren enkel voor een selectie Europese effecten op Tradegate.', bron: 'EU Personal Finance 15/12' },
]

const kleur: Record<Stand, string> = {
  ja: 'text-green-700',
  deels: 'text-amber-700',
  nee: 'text-gray-600',
  onbekend: 'text-gray-600',
}

const usd = (n: number) =>
  new Intl.NumberFormat('nl-BE', { style: 'currency', currency: 'USD', currencyDisplay: 'narrowSymbol', minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(n)

// Rekenvoorbeeld Saxo: aankoop van $2.000 aan Amerikaanse aandelen, betaald vanuit euro (tarief overdag = tarief 's nachts volgens Saxo België)
const ORDER = 2000
const saxoOrder = Math.max(1, ORDER * 0.0008)
const saxoFx = ORDER * 0.0025
const tob = ORDER * 0.0035
// Spreadvoorbeeld: 20 aandelen van ±$100
const AANTAL = 20
const spreadDag = 0.02
const spreadNacht = 0.5

const faq = [
  {
    q: 'Kan je Amerikaanse aandelen ’s nachts kopen vanuit België?',
    a: 'Ja, als je broker het aanbiedt. Nasdaq en NYSE Arca handelen sinds maandag 7 december 2026 ook van 3 tot 10 uur ’s ochtends Belgische tijd. Saxo en LYNX bieden die nachtsessie aan; Trade Republic, DEGIRO, Lightyear en Revolut niet. Bij Bolero, Keytrade en MeDirect vonden we op 30/12 geen aankondiging; Keytrade heeft wel voor- en nabeurs.',
  },
  {
    q: 'Hoe laat is de Amerikaanse nachtsessie in Belgische tijd?',
    a: 'Van 3 uur tot 10 uur ’s ochtends (Nasdaq tot 9.55 uur). Daarna volgen de voorbeurs (10–15.30 uur), de gewone beursuren (15.30–22 uur) en de nabeurs (22–2 uur). Tussen 2 en 3 uur ligt de handel stil. De week loopt van maandag 3 uur tot zaterdag 2 uur.',
  },
  {
    q: 'Kost ’s nachts handelen meer?',
    a: 'Bij Saxo is er geen aparte nachtkost vermeld: je betaalt het gewone tarief en de wisselkoerskost. De verborgen kost zit in de spread: ’s nachts zijn er minder kopers en verkopers, waardoor het verschil tussen bied- en laatprijs groter is. Studies vóór de start vonden spreads die meerdere keren breder waren dan overdag.',
  },
  {
    q: 'Welk ordertype gebruik je ’s nachts?',
    a: 'Een limietorder. Nasdaq en NYSE Arca aanvaarden ’s nachts geen marktorders. Met een limietorder bepaal je zelf de hoogste prijs die je betaalt (of de laagste die je ontvangt). Een order die om 9.55 uur nog openstaat, wordt bij Nasdaq geannuleerd.',
  },
  {
    q: 'Handelt de NYSE ook 23 uur per dag?',
    a: 'Nee. De klassieke New York Stock Exchange houdt zijn gewone uren. Aandelen die op de NYSE noteren, kan je ’s nachts wel verhandelen via NYSE Arca of Nasdaq, als je broker die route aanbiedt.',
  },
]

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  openGraph: { title: TITLE, description: DESCRIPTION, url: URL, locale: 'nl_BE', type: 'article' },
  alternates: { canonical: URL },
}

const crumbs = [{ label: 'Brokers vergelijken', href: '/beste-broker-belgie' }, { label: 'Amerikaanse aandelen ’s nachts handelen' }]

const jsonLd = [
  articleJsonLd({ headline: H1, description: DESCRIPTION, url: URL, dateModified: NAGEKEKEN, datePublished: GEPUBLICEERD }),
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faq.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
  },
  breadcrumbJsonLd(crumbs),
]

export default function AmerikaanseAandelenNachtsPage() {
  return (
    <>
      {jsonLd.map((d, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(d) }} />
      ))}

      <div className="section-container py-10">
        <BreadcrumbNav items={crumbs} />

        <header className="mb-8">
          <h1 className="font-display text-3xl md:text-4xl font-bold text-primary mb-3">{H1}</h1>
          <p className="text-lg text-gray-600 max-w-3xl mb-4">
            Sinds maandag 7 december 2026 kan je op Nasdaq en NYSE Arca bijna 23 uur per dag handelen, ook terwijl België
            slaapt. Maar de beurs openen is iets anders dan je broker: niet elke Belgische broker laat je al om 3 uur ’s nachts
            kopen. Hier lees je wie het aanbiedt, hoe laat alles is in Belgische tijd, en waar je op let.
          </p>
          <LastUpdated date={NAGEKEKEN} label="Laatst nagekeken" />
        </header>

        <section className="card mb-8 border-l-4 border-l-accent" aria-labelledby="kort">
          <h2 id="kort" className="font-display text-xl font-bold text-primary mb-3">In het kort</h2>
          <ul className="text-sm text-gray-700 space-y-2 list-disc pl-5">
            <li><strong>Nieuwe nachtsessie:</strong> van 3 tot 10 uur Belgische tijd, maandag tot vrijdag. <a href="#uren" className="text-accent hover:underline">Alle uren</a>.</li>
            <li><strong>Brokers:</strong> Saxo en LYNX bieden het aan; Revolut en Keytrade enkel voor- en nabeurs; Trade Republic, DEGIRO en Lightyear niet. Bij Bolero en MeDirect vonden we nog geen aankondiging. <a href="#brokers" className="text-accent hover:underline">Overzicht per broker</a>.</li>
            <li><strong>Kost:</strong> bij Saxo geen aparte nachtkost vermeld. De echte kost is de grotere spread ’s nachts. <a href="#spread" className="text-accent hover:underline">Rekenvoorbeeld</a>.</li>
            <li><strong>Enkel limietorders:</strong> de beurzen aanvaarden ’s nachts geen marktorders.</li>
            <li><strong>Taksen:</strong> beurstaks en meerwaardebelasting gelden ’s nachts net zo goed.</li>
          </ul>
          <RekeningOpenen brokers={[saxo]} bron="amerikaanse-aandelen-nachts-kort" onder="Saxo: nachtsessie voor een selectie Amerikaanse aandelen en ETF’s, zelfde tarief als overdag." className="mt-4" />
        </section>

        <div className="prose-custom max-w-3xl mb-6">
          <h2 id="uren">Hoe laat is de Amerikaanse beurs open in Belgische tijd?</h2>
          <p>
            De nachtsessie begint op zondag om 21 uur New Yorkse tijd. Bij ons is het dan maandag 3 uur ’s nachts. De handelsweek
            eindigt op vrijdag om 20 uur in New York, dus zaterdag om 2 uur bij ons. Zo ziet een handelsdag eruit:
          </p>
        </div>
        <div className="max-w-3xl mb-6">
          <table className="w-full text-sm table-fixed break-words hyphens-auto border border-gray-200 rounded-lg">
            <thead className="bg-gray-50">
              <tr>
                <th scope="col" className="text-left p-2 w-[30%]">Sessie</th>
                <th scope="col" className="text-left p-2 w-[27%]">Belgische tijd</th>
                <th scope="col" className="text-left p-2">Wat je moet weten</th>
              </tr>
            </thead>
            <tbody>
              {sessies.map(s => (
                <tr key={s.naam} className="border-t border-gray-100">
                  <td className="p-2 font-medium">{s.naam}<span className="block text-xs text-gray-500 font-normal">New York {s.et}</span></td>
                  <td className="p-2">{s.be}</td>
                  <td className="p-2 text-gray-600">{s.noot}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="text-xs text-gray-500 mt-2">
            Uren in Belgische wintertijd (december). Van 14 tot 28 maart 2027 staan de VS al op zomertijd en Europa nog niet:
            dan begint alles een uur vroeger bij ons. In het najaar gebeurt hetzelfde een week lang. Amerikaanse feestdagen
            kunnen het rooster inkorten.
          </p>
        </div>
        <div className="prose-custom max-w-3xl mb-10">
          <h3>Nieuwjaar: wanneer is er geen nachthandel?</h3>
          <ul>
            <li><strong>Vr 1 januari:</strong> gesloten, ook de nachtsessie.</li>
            <li><strong>Do 31 december:</strong> gewone uren tot 22 uur. Bij Saxo stopt de handel om 23 uur.</li>
            <li><strong>Ma 4 januari:</strong> de nachtsessie start opnieuw om 3 uur.</li>
          </ul>
          <p>
            Belangrijk: enkel <strong>Nasdaq en NYSE Arca</strong> handelen ’s nachts. De klassieke New York Stock Exchange houdt
            zijn gewone uren. Een aandeel dat op de NYSE noteert, kan je ’s nachts toch kopen, omdat Nasdaq en NYSE Arca alle
            Amerikaanse aandelen mogen verhandelen. Opties en futures volgen de nieuwe uren niet.
          </p>
          <p>
            Een trade tussen 3 en 6 uur Belgische tijd (21 uur tot middernacht in New York) krijgt de handelsdatum van de
            volgende Amerikaanse dag. In de praktijk valt die zo op dezelfde kalenderdag als bij ons.
          </p>
        </div>

        <section className="card mb-10 max-w-3xl" aria-labelledby="brokers">
          <h2 id="brokers" className="font-display text-xl font-bold text-primary mb-2">Welke broker laat je ’s nachts handelen?</h2>
          <p className="text-sm text-gray-600 mb-4">
            De beurzen zijn open, maar je kan er enkel bij via een broker die de nachtsessie aanbiedt. We zochten op 30/12/2026
            per broker naar een officiële pagina of aankondiging. Niets gevonden = &quot;ONBEKEND / niet aangekondigd&quot;.
          </p>
          <div className="space-y-3">
            {brokersNacht.map(b => (
              <div key={b.naam} className="border-t border-gray-100 pt-3 first:border-t-0 first:pt-0">
                <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                  <p className="font-semibold text-primary">{b.naam}</p>
                  <p className={`text-sm font-semibold ${kleur[b.stand]}`}>{b.nacht}</p>
                </div>
                <p className="text-sm text-gray-600 mt-1">{b.detail}</p>
                <p className="text-xs text-gray-400 mt-0.5">Bron: {b.bron}</p>
              </div>
            ))}
          </div>
          <p className="text-xs text-gray-500 mt-4 mb-5">
            Saxo meldt niet op zijn Belgische pagina welke ordertypes ’s nachts mogen; de beurzen zelf aanvaarden enkel
            limietorders. Saxo sluit op vrijdag en op 31 december om 17 uur New Yorkse tijd (23 uur bij ons), drie uur vóór de
            beurzen. Meer over de tarieven: <Link href="/belgie/saxo-kosten" className="text-accent underline">Saxo kosten</Link>.
            Brokers voegen de nachtsessie de komende weken mogelijk toe; we werken dit overzicht bij.
          </p>
          <RekeningOpenen brokers={[saxo]} bron="amerikaanse-aandelen-nachts-tabel" />
        </section>

        <div className="prose-custom max-w-3xl mb-6">
          <h2 id="kosten">Wat kost een nachtorder?</h2>
          <p>
            Saxo vermeldt geen aparte kost voor de verlengde uren: je betaalt hetzelfde als overdag. Een aankoop van{' '}
            {usd(ORDER)} aan Amerikaanse aandelen, betaald vanuit euro, kost op het standaardniveau Bronze:
          </p>
          <ul>
            <li>makelaarsloon 0,08% (min. $1): <strong>{usd(saxoOrder)}</strong></li>
            <li>wisselkoerskost 0,25% bij de omzetting van euro naar dollar: <strong>{usd(saxoFx)}</strong></li>
            <li>beurstaks (TOB) 0,35%, bij elke broker gelijk: <strong>{usd(tob)}</strong></li>
          </ul>
          <p>
            Samen {usd(saxoOrder + saxoFx + tob)}. Die kosten zie je op je afrekening. De grootste kost ’s nachts zie je niet:
            de spread.
          </p>

          <h2 id="spread">De verborgen kost: een bredere spread</h2>
          <p>
            De spread is het verschil tussen de hoogste biedprijs en de laagste laatprijs. Overdag is die bij grote aandelen
            vaak een paar cent. ’s Nachts zijn er veel minder kopers en verkopers. Volgens een SEC-memo van augustus 2026
            gebeurde tussen 20 en 4 uur New Yorkse tijd gemiddeld maar 0,9% van het volume, en bijna de helft daarvan in tien
            aandelen. Onderzoek van Citadel Securities vond, nog vóór de beurzen meededen, spreads die 2,5 tot 3,1 keer zo
            breed waren als overdag.
          </p>
          <p>
            Een voorbeeld met gekozen bedragen (geen gemeten spread): je koopt {AANTAL} aandelen van ±$100. Is de spread overdag{' '}
            {usd(spreadDag)} en ’s nachts {usd(spreadNacht)}, dan betaal je bij een onmiddellijke aankoop en verkoop{' '}
            {usd(AANTAL * spreadDag)} overdag tegenover {usd(AANTAL * spreadNacht)} ’s nachts. Bij minder bekende aandelen kan
            het verschil veel groter zijn.
          </p>

          <h2 id="limiet">Waarom een limietorder verplicht is</h2>
          <p>
            Nasdaq en NYSE Arca aanvaarden ’s nachts <strong>geen marktorders</strong>. Je geeft een limietorder: de hoogste
            prijs die je wil betalen of de laagste die je wil ontvangen. Wordt die prijs niet gehaald, dan wordt je order niet
            uitgevoerd. Orders die meer dan 20% van de referentieprijs afwijken, weigert de beurs. Bij Nasdaq vervalt een
            order die om 9.55 uur nog openstaat; je plaatst hem dan opnieuw voor de voorbeurs.
          </p>
          <p>
            Een stopverlies werkt niet altijd buiten de gewone uren. Kijk bij je broker welke ordertypes per sessie mogen.
          </p>

          <h2 id="wanneer">Voor wie is ’s nachts handelen nuttig?</h2>
          <p>
            Vooral voor wie wil reageren op nieuws dat buiten de gewone uren valt: kwartaalcijfers na de Amerikaanse
            beurssluiting, of nieuws uit Azië. Een ETF-belegger die elke maand een vast bedrag inlegt, heeft er weinig aan: de
            gewone beursuren (15.30 tot 22 uur) hebben het meeste volume en de kleinste spreads. Wie ’s nachts handelt, ruilt
            gemak in voor een minder goede prijs. Dit is algemene informatie, geen persoonlijk advies.
          </p>

          <h2 id="taksen">Taksen: geen verschil met overdag</h2>
          <p>
            Een nachtorder is een gewone beursorder. De <Link href="/belgie/tob-uitleg" className="text-accent underline">beurstaks (TOB)</Link> van
            0,35% op aandelen geldt dus ook ’s nachts. Bij verkoop met winst geldt de{' '}
            <Link href="/belgie/meerwaardebelasting-2026-uitleg" className="text-accent underline">meerwaardebelasting</Link>. Saxo
            houdt als Belgisch bijkantoor de beurstaks voor je in, en standaard ook 10% meerwaardebelasting, tenzij je voor de
            opt-out kiest.
          </p>
        </div>

        <section className="mb-10">
          <h2 className="font-display text-2xl font-bold text-primary mb-5">Veelgestelde vragen over ’s nachts handelen</h2>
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

        <section className="mt-8 mb-8">
          <h2 className="font-display text-xl font-bold text-primary mb-4">Verder lezen</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { href: '/belgie/saxo-kosten', label: 'Saxo kosten', sub: 'Tarieven en wisselkoerskost met rekenvoorbeelden' },
              { href: '/reviews/saxo-bank-belgie', label: 'Saxo review', sub: 'Taksen, veiligheid en platform' },
              { href: '/belgie/bolero-kosten', label: 'Bolero kosten', sub: 'Wat een Amerikaans aandeel bij Bolero kost' },
              { href: '/goedkoopste-broker-belgie', label: 'Goedkoopste broker in België', sub: 'Alle brokers per orderbedrag' },
            ].map(({ href, label, sub }) => (
              <Link key={href} href={href} className="card hover:shadow-md transition-shadow group">
                <p className="font-semibold text-primary group-hover:text-accent transition-colors">{label}</p>
                <p className="text-sm text-gray-500 mt-0.5">{sub}</p>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </>
  )
}
