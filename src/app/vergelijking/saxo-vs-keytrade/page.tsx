import type { Metadata } from 'next'
import Link from 'next/link'
import { getBrokerById, transactiekost } from '@/data/brokers'
import { LastUpdated } from '@/components/ui/LastUpdated'
import { BreadcrumbNav, breadcrumbJsonLd } from '@/components/layout/BreadcrumbNav'
import { RekeningOpenen } from '@/components/broker/RekeningOpenen'
import { Bronnen, articleJsonLd, type Bron } from '@/components/ui/Bronnen'

const saxo = getBrokerById('saxo')!
const keytrade = getBrokerById('keytrade')!

const NAGEKEKEN = '2026-12-08'
const URL = 'https://www.bestebroker.be/vergelijking/saxo-vs-keytrade'
const TITLE = 'Saxo vs Keytrade (2026): wie is goedkoper, en waar wint Keytrade?'
const DESCRIPTION =
  'Saxo en Keytrade houden allebei de Belgische taksen in. Vijf rekenvoorbeelden, de wisselkoerskost en 3 punten waarop Keytrade sterker staat. December 2026.'
const H1 = 'Saxo vs Keytrade: kosten, taksen en bescherming voor Belgische beleggers'

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  openGraph: { title: TITLE, description: DESCRIPTION, url: URL, locale: 'nl_BE', type: 'article' },
  alternates: { canonical: URL },
}

const BRON = {
  ktTarieven: 'https://assets.ctfassets.net/pniyec9izm4q/5VbvGvZ0r8C2Pk8wKneOak/01f28d383295f7a2dc45e6dca9e9275c/Tariffs-2026-NL.pdf',
  ktWissel: 'https://www.keytradebank.be/files/documentcenter/docsPricesExchRate_en.pdf',
  ktTransfer: 'https://www.keytradebank.be/nl/hulp/Effectentransfer-naar-Keytrade-Bank',
  ktReview: 'https://curvo.eu/nl/artikel/keytrade-review',
  ktFsma: 'https://www.vfb.be/Media/Default/pdf/20260422%20Persbericht%20Minnelijke%20schikking%20Keytrade.pdf',
  saxoAandelen: 'https://www.home.saxo/nl-be/rates-and-conditions/stocks/commissions',
  saxoSchema: 'https://www.home.saxo/nl-be/rates-and-conditions/commissions-charges-and-margin-schedule',
  saxoNiveaus: 'https://www.home.saxo/nl-be/accounts/account-levels',
  saxoAutoInvest: 'https://www.home.saxo/nl-be/products/autoinvest',
  saxoOverstap: 'https://www.home.saxo/nl-be/accounts/switch-to-saxo',
  saxoReview: 'https://curvo.eu/nl/artikel/saxo-bank-review',
  saxoBoete: 'https://www.fintechfutures.com/regulatory-actions/saxo-bank-fined-by-danish-fsa',
}

const rows: { label: string; saxo: string; kt: string }[] = [
  { label: 'Wie is het?', saxo: 'Belgisch bijkantoor van Saxo Bank A/S (Denemarken)', kt: 'Belgisch bijkantoor van Arkéa Direct Bank (Frankrijk), actief in België sinds 1998' },
  { label: 'Order op Euronext (aandelen en ETF’s)', saxo: '0,08% met minimum €2 (Bronze)', kt: '€2,45 tot €250 · €5,95 tot €2.500 · €14,95 tot €10.000 · +€7,50 per extra €10.000' },
  { label: 'Order in de VS (NYSE, Nasdaq)', saxo: '0,08% met minimum $1', kt: '$2,45 tot $250 · $5,95 tot $2.500 · $14,95 tot $10.000 · $27,45 tot $20.000' },
  { label: 'Order in Duitsland (Xetra)', saxo: '0,08% met minimum €3', kt: '€24,95 per order (tot €50.000)' },
  { label: 'Wisselkoerskost', saxo: 'Middenkoers ± 0,25%', kt: '0,50% (tarief van Keytrade, document uit 2016)' },
  { label: 'Automatisch beleggen in ETF’s', saxo: 'AutoInvest: €2 per maand voor de aankopen', kt: 'Geen spaarplan op het brokerplatform (wel Keyplan, in fondsen)' },
  { label: 'Bewaarloon', saxo: 'Geen', kt: 'Geen (particulieren)' },
  { label: 'Beurstaks, roerende voorheffing, Reynderstaks', saxo: 'Ingehouden', kt: 'Ingehouden' },
  { label: 'Meerwaardebelasting (sinds 2026)', saxo: 'Ingehouden; opt-out mogelijk', kt: 'Ingehouden; opt-out mogelijk' },
  { label: 'Effecten uitlenen', saxo: 'Opt-in (staat uit tenzij je het aanzet)', kt: 'Nooit' },
  { label: 'Bescherming effecten / cash', saxo: '€20.000 / €100.000 (Deens garantiefonds)', kt: '€70.000 / €100.000 (Frans garantiefonds)' },
  { label: 'Overstap naar deze broker', saxo: 'Kosten vorige bank vergoed tot €1.000, als transactietegoed', kt: 'Kosten vorige bank vergoed tot €2.500 per jaar, in cash (lijnen vanaf €500)' },
  { label: 'Effecten overzetten naar een andere bank', saxo: '€75 per lijn', kt: '€50 per lijn, excl. btw' },
  { label: 'Rekening openen met itsme', saxo: 'Ja', kt: 'Ja' },
  { label: 'Sanctie toezichthouder (2026)', saxo: 'Boete DKK 313 miljoen (Deense toezichthouder, antiwitwascontroles 2021–2023)', kt: 'Minnelijke schikking €250.000 met de FSMA (passendheidstoets eind 2023–begin 2024)' },
]

// Rekenvoorbeelden uit brokers.ts (makelaarsloon op Euronext, zonder beurstaks: die is bij beide gelijk)
const fmt = (n: number) => '€' + n.toLocaleString('nl-BE', { minimumFractionDigits: n % 1 === 0 ? 0 : 2, maximumFractionDigits: 2 })
const saxoAuto = saxo.fees.autoinvestMonthly ?? 2
const k = (b: number) => transactiekost(keytrade.fees, b)
const s = (b: number) => transactiekost(saxo.fees, b)
const voorbeelden: { situatie: string; saxo: string; kt: string }[] = [
  { situatie: '€100 per maand in 1 ETF', saxo: `${fmt(saxoAuto * 12)} per jaar (AutoInvest of losse orders)`, kt: `${fmt(k(100) * 12)} per jaar (losse orders)` },
  { situatie: '€300 per maand in 3 ETF’s', saxo: `${fmt(saxoAuto * 12)} per jaar (AutoInvest)`, kt: `${fmt(k(100) * 36)} per jaar (3 orders van €100)` },
  { situatie: '2 × per jaar €5.000 in 1 ETF', saxo: `${fmt(s(5000) * 2)} per jaar`, kt: `${fmt(k(5000) * 2)} per jaar` },
  { situatie: 'Eenmalig €25.000 in 1 ETF', saxo: fmt(s(25000)), kt: fmt(k(25000)) },
  { situatie: 'Eenmalig €60.000 in 1 ETF', saxo: fmt(s(60000)), kt: fmt(k(60000)) },
]

const faq = [
  {
    q: 'Is Saxo goedkoper dan Keytrade?',
    a: `Op Euronext wel, bij elk orderbedrag: Saxo rekent 0,08% met minimum €2, Keytrade een staffel vanaf €2,45. Een order van €5.000 kost bij Saxo ${fmt(s(5000))}, bij Keytrade ${fmt(k(5000))}. Ook in de VS, in Duitsland en bij het wisselen van munt is Saxo goedkoper. De beurstaks is bij beide gelijk.`,
  },
  {
    q: 'Waar is Keytrade beter dan Saxo?',
    a: 'Op drie punten: je effecten zijn beschermd tot €70.000 (Saxo €20.000), Keytrade leent je effecten nooit uit (Saxo enkel als je het zelf aanzet), en wie overstapt, krijgt de kosten van zijn vorige bank tot €2.500 per jaar terug in cash (Saxo tot €1.000 als transactietegoed). Weggaan kost bij Keytrade ook minder: €50 per lijn excl. btw, tegenover €75.',
  },
  {
    q: 'Houden Saxo en Keytrade de Belgische taksen in?',
    a: 'Ja, allebei: beurstaks, roerende voorheffing, Reynderstaks en de meerwaardebelasting. Voor de meerwaardebelasting kan je bij beide kiezen voor opt-out en ze zelf aangeven.',
  },
  {
    q: 'Kan ik bij Keytrade automatisch maandelijks in ETF’s beleggen?',
    a: 'Niet op het brokerplatform: je plaatst elke aankoop zelf. Keytrade heeft wel Keyplan, een plan in beleggingsfondsen. Saxo heeft AutoInvest: €2 per maand voor de aankopen in één of meer ETF’s.',
  },
  {
    q: 'Is mijn geld veilig bij Saxo en Keytrade?',
    a: 'Beide bewaren je effecten apart van hun eigen vermogen. Gaat de bank failliet, dan is cash beschermd tot €100.000. Effecten zijn gedekt tot €70.000 bij Keytrade (Frans stelsel) en €20.000 bij Saxo (Deens stelsel). Geen enkele bescherming dekt koersverliezen.',
  },
]

const bronnen: Bron[] = [
  { staaft: 'Keytrade online: Euronext €2,45 / €5,95 / €14,95 + €7,50 per €10.000; VS $2,45 / $5,95 / $14,95 / $27,45 + $7,50; Xetra €24,95; geen bewaarloon voor particulieren; overdracht €50 per lijn excl. btw', label: 'Keytrade Bank, tarieven FEN/05-2026 (geldig vanaf 18/05/2026, gelezen 8/12/2026)', href: BRON.ktTarieven },
  { staaft: 'Keytrade wisselcommissie 0,50% bij effectentransacties met omzetting (document geldig vanaf 10/11/2016; nieuwere versie niet gevonden)', label: 'Keytrade Bank, wisselkoersen (gelezen 8/12/2026)', href: BRON.ktWissel },
  { staaft: 'Keytrade vergoedt transferkosten tot €2.500 per kalenderjaar per woonplaats, lijnen vanaf €500, terugvragen binnen 6 maanden; in cash (pagina trading)', label: 'Keytrade Bank, effectentransfer naar Keytrade (gelezen 8/12/2026)', href: BRON.ktTransfer },
  { staaft: 'Keytrade: inhouding taksen, opt-out meerwaardebelasting, geen uitlenen, bescherming €70.000/€100.000, itsme, geen spaarplan op het brokerplatform', label: 'Curvo, Keytrade review (03/09/2026)', href: BRON.ktReview },
  { staaft: 'Minnelijke schikking Keytrade €250.000', label: 'FSMA-persbericht (22/04/2026)', href: BRON.ktFsma },
  { staaft: 'Saxo Bronze: Euronext 0,08% min. €2, VS 0,08% min. $1, Xetra 0,08% min. €3', label: 'Saxo België, tarieven aandelen (gelezen 8/12/2026)', href: BRON.saxoAandelen },
  { staaft: 'Saxo: wisselkoers middenkoers ± 0,25%, overdracht €75 per lijn', label: 'Saxo België, commissies, kosten en margeschema (gelezen 8/12/2026)', href: BRON.saxoSchema },
  { staaft: 'Saxo: geen bewaarloon, geen inactiviteitskost', label: 'Saxo België, rekeningniveaus (gelezen 8/12/2026)', href: BRON.saxoNiveaus },
  { staaft: 'Saxo AutoInvest €2 per maand', label: 'Saxo België, AutoInvest (gelezen 8/12/2026)', href: BRON.saxoAutoInvest },
  { staaft: 'Saxo vergoedt kosten vorige bank tot €1.000 als transactietegoed', label: 'Saxo België, overstappen naar Saxo (gelezen 3/12/2026)', href: BRON.saxoOverstap },
  { staaft: 'Saxo: inhouding taksen, opt-out meerwaardebelasting, uitlenen opt-in, bescherming €20.000/€100.000, itsme', label: 'Curvo, Saxo Bank review (24/11/2026)', href: BRON.saxoReview },
  { staaft: 'Boete Saxo DKK 313 miljoen', label: 'FinTech Futures, Saxo Bank fined by Danish FSA', href: BRON.saxoBoete },
]

const crumbs = [{ label: 'Vergelijkingen', href: '/beste-broker-belgie' }, { label: 'Saxo vs Keytrade' }]

export default function SaxoVsKeytradePage() {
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
            Saxo en Keytrade zijn allebei een Belgisch bijkantoor van een buitenlandse bank en houden alle Belgische taksen voor je in.
            Op kosten is Saxo goedkoper, bij elk orderbedrag. Keytrade staat sterker op bescherming, uitlenen en de vergoeding als je
            overstapt. Hieronder alles naast elkaar, met de tarieven van beide banken.
          </p>
          <LastUpdated date={NAGEKEKEN} label="Laatst nagekeken" />
        </header>

        <section className="card mb-10 border-l-4 border-l-accent" aria-labelledby="kort">
          <h2 id="kort" className="font-display text-xl font-bold text-primary mb-3">In het kort</h2>
          <ul className="text-sm text-gray-700 space-y-2 list-disc pl-5">
            <li><strong>Kosten:</strong> Saxo 0,08% met minimum €2; Keytrade een staffel vanaf €2,45 (€5,95 tot €2.500, €14,95 tot €10.000).</li>
            <li><strong>Automatisch beleggen:</strong> Saxo heeft AutoInvest (€2 per maand), Keytrade geen ETF-spaarplan op het brokerplatform.</li>
            <li><strong>Taksen:</strong> beide houden alles in, ook de meerwaardebelasting (opt-out kan bij beide).</li>
            <li><strong>Waar Keytrade wint:</strong> effecten beschermd tot €70.000 (Saxo €20.000), nooit uitlenen, overstapvergoeding tot €2.500 in cash.</li>
          </ul>
          <RekeningOpenen brokers={[saxo, keytrade]} bron="saxo-vs-keytrade-kort" className="mt-5" />
        </section>

        <section className="card mb-10">
          <h2 className="font-display text-xl font-bold text-primary mb-4">Vergelijkingstabel Saxo en Keytrade</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm table-fixed break-words hyphens-auto">
              <thead className="border-b border-gray-100">
                <tr>
                  <th scope="col" className="w-[34%] text-left py-3 pr-3 text-gray-600 font-semibold">Criterium</th>
                  <th scope="col" className="text-left py-3 px-2 font-semibold text-blue-700">Saxo</th>
                  <th scope="col" className="text-left py-3 pl-2 font-semibold text-sky-700">Keytrade</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {rows.map(({ label, saxo: vs, kt }) => (
                  <tr key={label}>
                    <th scope="row" className="py-2.5 pr-3 text-left font-medium text-gray-700 align-top">{label}</th>
                    <td className="py-2.5 px-2 text-gray-600 align-top">{vs}</td>
                    <td className="py-2.5 pl-2 text-gray-600 align-top">{kt}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-gray-400 mt-3">Tarieven exclusief beurstaks; Saxo op niveau Bronze. Bronnen onderaan deze pagina, nagekeken op 8 december 2026.</p>
          <RekeningOpenen brokers={[saxo, keytrade]} bron="saxo-vs-keytrade-tabel" className="mt-5" />
        </section>

        <section className="card mb-10" aria-labelledby="rekenvoorbeelden">
          <h2 id="rekenvoorbeelden" className="font-display text-xl font-bold text-primary mb-2">Wat betaal je in vijf gewone situaties?</h2>
          <p className="text-sm text-gray-600 mb-4">
            Makelaarsloon op Euronext, zonder beurstaks: die is bij beide gelijk (bv. 0,12% voor de meeste wereld-ETF&apos;s).
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm table-fixed break-words">
              <thead className="border-b border-gray-100">
                <tr>
                  <th scope="col" className="w-[40%] text-left py-3 pr-3 text-gray-600 font-semibold">Situatie</th>
                  <th scope="col" className="text-left py-3 px-2 font-semibold text-blue-700">Saxo</th>
                  <th scope="col" className="text-left py-3 pl-2 font-semibold text-sky-700">Keytrade</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {voorbeelden.map(({ situatie, saxo: vs, kt }) => (
                  <tr key={situatie}>
                    <th scope="row" className="py-2.5 pr-3 text-left font-medium text-gray-700 align-top">{situatie}</th>
                    <td className="py-2.5 px-2 text-gray-600 align-top">{vs}</td>
                    <td className="py-2.5 pl-2 text-gray-600 align-top">{kt}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-gray-400 mt-3">
            Berekend uit onze brokerdata, nagekeken op 8 december 2026. Alle tarieven van Saxo staan op{' '}
            <Link href="/belgie/saxo-kosten" className="text-accent hover:underline">Saxo kosten</Link>; andere bedragen of brokers reken je na met de{' '}
            <Link href="/tools/brokerkosten-calculator" className="text-accent hover:underline">brokerkosten-calculator</Link>.
          </p>
        </section>

        <div className="prose-custom max-w-3xl mb-10">
          <h2 id="buitenland">Amerikaanse en Duitse aandelen</h2>
          <p>
            Een Amerikaans aandeel van $2.000 kost bij Saxo $1,60 makelaarsloon, bij Keytrade $5,95. Wissel je daarvoor euro om, dan
            komt er bij Saxo 0,25% bij ($5) en bij Keytrade 0,50% ($10). In Duitsland (Xetra) is het verschil het grootst: Keytrade
            rekent €24,95 per order, Saxo 0,08% met minimum €3.
          </p>

          <h2 id="keytrade-sterker">Waar Keytrade sterker staat</h2>
          <ul>
            <li><strong>Bescherming:</strong> gaat de bank failliet en ontbreken er effecten, dan dekt het Franse stelsel tot €70.000, het Deense bij Saxo tot €20.000. Cash is bij beide gedekt tot €100.000.</li>
            <li><strong>Uitlenen:</strong> Keytrade leent je effecten nooit uit. Bij Saxo gebeurt dat enkel als je het zelf aanzet.</li>
            <li><strong>Overstappen naar:</strong> Keytrade vergoedt de kosten van je vorige bank tot €2.500 per jaar in cash (lijnen vanaf €500); Saxo tot €1.000, als tegoed voor transactiekosten.</li>
            <li><strong>Weggaan:</strong> €50 per lijn excl. btw bij Keytrade, €75 bij Saxo.</li>
          </ul>

          <h2 id="voor-wie">Voor wie is welk verschil belangrijk?</h2>
          <ul>
            <li><strong>Je belegt elke maand in ETF&apos;s:</strong> Saxo is goedkoper en heeft AutoInvest; bij Keytrade plaats je elke order zelf.</li>
            <li><strong>Je koopt Amerikaanse of Duitse aandelen:</strong> Saxo is duidelijk goedkoper, ook op de wisselkoers.</li>
            <li><strong>Je hebt een grote portefeuille bij één bank:</strong> de hogere bescherming van Keytrade (€70.000) kan zwaarder wegen dan de orderkosten.</li>
            <li><strong>Je zet een grote portefeuille over:</strong> de cashvergoeding tot €2.500 van Keytrade is ruimer dan het tegoed tot €1.000 bij Saxo.</li>
          </ul>
          <RekeningOpenen brokers={[saxo, keytrade]} bron="saxo-vs-keytrade-conclusie" className="my-6" />
          <p>
            Meer details: <Link href="/reviews/saxo-bank-belgie">review van Saxo</Link>,{' '}
            <Link href="/reviews/keytrade-belgie">review van Keytrade</Link> en{' '}
            <Link href="/vergelijking/bolero-vs-saxo">Bolero vs Saxo</Link>. Kies je voor Saxo? Op{' '}
            <Link href="/belgie/saxo-rekening-openen">Saxo-rekening openen, stap voor stap</Link> lees je wat je nodig hebt.
            Dit is algemene informatie, geen persoonlijk advies.
          </p>
        </div>

        <section className="mb-10">
          <h2 className="font-display text-2xl font-bold text-primary mb-5">Veelgestelde vragen over Saxo en Keytrade</h2>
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
