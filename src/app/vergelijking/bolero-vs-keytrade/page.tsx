import type { Metadata } from 'next'
import Link from 'next/link'
import { getBrokerById, transactiekost } from '@/data/brokers'
import { LastUpdated } from '@/components/ui/LastUpdated'
import { BreadcrumbNav, breadcrumbJsonLd } from '@/components/layout/BreadcrumbNav'
import { RekeningOpenen } from '@/components/broker/RekeningOpenen'
import { Bronnen, articleJsonLd, type Bron } from '@/components/ui/Bronnen'

const bolero = getBrokerById('bolero')!
const keytrade = getBrokerById('keytrade')!

const NAGEKEKEN = '2026-12-21'
const URL = 'https://www.bestebroker.be/vergelijking/bolero-vs-keytrade'
const TITLE = 'Bolero vs Keytrade 2026: de goedkoopste wisselt per bedrag'
const DESCRIPTION =
  'Op een order van €1.000 wint de ene, op €2.000 de andere. En krijg je buitenlandse dividenden, dan telt nog een kost. Nagerekend met beide tarieflijsten.'
const H1 = 'Bolero vs Keytrade: kosten, bescherming en overstappen vergeleken'

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  openGraph: { title: TITLE, description: DESCRIPTION, url: URL, locale: 'nl_BE', type: 'article' },
  alternates: { canonical: URL },
}

const BRON = {
  boTarieven: 'https://www.bolero.be/uploads/media/667ecf0aabd9a/101-tarieven-nl.pdf',
  boTaksen: 'https://www.bolero.be/uploads/media/674f2a91307aa/beurstaksen-nl.pdf',
  boPeriodiek: 'https://www.bolero.be/nl/support/veelgestelde-vragen/hoe-weet-ik-hoeveel-mijn-periodiek-order-zal-kosten',
  boTransfer: 'https://www.bolero.be/nl/support/veelgestelde-vragen/betaal-ik-kosten-voor-het-transfereren-van-mijn-effecten-naar-bolero',
  ktTarieven: 'https://assets.ctfassets.net/pniyec9izm4q/5VbvGvZ0r8C2Pk8wKneOak/01f28d383295f7a2dc45e6dca9e9275c/Tariffs-2026-NL.pdf',
  ktWissel: 'https://www.keytradebank.be/files/documentcenter/docsPricesExchRate_en.pdf',
  ktTransfer: 'https://www.keytradebank.be/nl/hulp/Effectentransfer-naar-Keytrade-Bank',
  ktFsma: 'https://www.vfb.be/Media/Default/pdf/20260422%20Persbericht%20Minnelijke%20schikking%20Keytrade.pdf',
  hellosafe: 'https://hellosafe.be/nl/investeren/broker/keytrade-bank',
  curvo: 'https://curvo.eu/nl/artikel/bolero-vs-keytrade',
  curvoBolero: 'https://curvo.eu/nl/artikel/bolero-review',
  curvoKeytrade: 'https://curvo.eu/nl/artikel/keytrade-review',
}

const fmt = (n: number, teken = '€') =>
  teken + n.toLocaleString('nl-BE', { minimumFractionDigits: n % 1 === 0 ? 0 : 2, maximumFractionDigits: 2 })

const b = (bedrag: number) => transactiekost(bolero.fees, bedrag)
const k = (bedrag: number) => transactiekost(keytrade.fees, bedrag)

// Euronext: aandelen en ETF's, uit brokers.ts (zonder beurstaks: die is bij beide gelijk)
const orderRijen = [250, 1000, 2000, 5000, 10000, 25000, 60000].map(bedrag => ({ bedrag, bo: b(bedrag), kt: k(bedrag) }))

// VS: makelaarsloon in dollar plus wisselkost, betaald vanuit euro
// Bolero S101: $2,50 / $5 / $15 / $20 per begonnen $10.000 (max. $50 tot $70.000); marge 0,60% (beurstaksen 04-2026)
// Keytrade FEN/05-2026: $2,45 / $5,95 / $14,95 tot $10.000; wisselcommissie 0,50% (document 2016)
const boleroVs = (x: number) => (x <= 250 ? 2.5 : x <= 1000 ? 5 : x <= 2500 ? 15 : Math.min(50, Math.ceil(x / 10000) * 20))
const keytradeVs = (x: number) => (x <= 250 ? 2.45 : x <= 2500 ? 5.95 : 14.95)
const vsRijen = [250, 500, 1000, 2000, 5000, 10000].map(bedrag => {
  const bo = { loon: boleroVs(bedrag), wissel: bedrag * 0.006 }
  const kt = { loon: keytradeVs(bedrag), wissel: bedrag * 0.005 }
  return { bedrag, bo, kt, bTotaal: bo.loon + bo.wissel, kTotaal: kt.loon + kt.wissel }
})

const maandRijen = [100, 300, 1000, 1500].map(bedrag => ({ bedrag, bo: b(bedrag) * 12, kt: k(bedrag) * 12 }))

const rows: { label: string; bo: string; kt: string }[] = [
  { label: 'Wie is het?', bo: 'Merk van KBC Bank (België)', kt: 'Belgisch bijkantoor van Arkéa Direct Bank (Frankrijk)' },
  { label: 'Aandeel of ETF op Euronext', bo: '€2,50 tot €250 · €5 tot €1.000 · €7,50 tot €2.500 · daarna €15 per €10.000 (max. €50 tot €70.000)', kt: '€2,45 tot €250 · €5,95 tot €2.500 · €14,95 tot €10.000 · +€7,50 per extra €10.000' },
  { label: 'Amerikaans aandeel', bo: '$2,50 tot $250 · $5 tot $1.000 · $15 tot $2.500 · daarna $20 per $10.000 (max. $50 tot $70.000)', kt: '$2,45 tot $250 · $5,95 tot $2.500 · $14,95 tot $10.000 · $27,45 tot $20.000' },
  { label: 'Order in Duitsland', bo: '€2,50 tot €250 · €5 tot €1.000 · €15 tot €2.500 · daarna €30 per €10.000 (max. €60)', kt: '€24,95 tot €50.000 (Xetra)' },
  { label: 'Wisselkost', bo: '0,60%', kt: '0,50%' },
  { label: 'Dividend innen', bo: 'Belgisch gratis; buitenlands 2% (max. €125)', kt: 'Gratis, op eventuele kosten van de correspondent na' },
  { label: 'Automatisch in ETF’s beleggen', bo: 'Invest & Repeat: periodieke orders in ETF’s uit de Playlist', kt: 'Nee; wel Keyplan, in fondsen' },
  { label: 'Bewaarloon (particulier)', bo: 'Geen', kt: 'Geen; wel €5 per maand per lijn voor zogeheten Low Priced Securities' },
  { label: 'Realtime koersen Euronext', bo: 'Gratis', kt: '€2,50 per maand; gratis vanaf 3 transacties per maand' },
  { label: 'Order per telefoon', bo: '€15 extra', kt: '€15 extra' },
  { label: 'Beurstaks, roerende voorheffing, Reynderstaks', bo: 'Ingehouden', kt: 'Ingehouden' },
  { label: 'Meerwaardebelasting (sinds 2026)', bo: 'Ingehouden; opt-out mogelijk', kt: 'Ingehouden; opt-out mogelijk' },
  { label: 'Effecten uitlenen', bo: 'Nooit', kt: 'Nooit' },
  { label: 'Fracties', bo: 'Nee', kt: 'Nee' },
  { label: 'Bescherming effecten / cash', bo: '€20.000 / €100.000', kt: '€70.000 / €100.000' },
  { label: 'Rekening voor je kind', bo: 'Nee', kt: 'Ja' },
  { label: 'Vennootschap', bo: 'Ja: €250 per jaar', kt: 'Ja: bewaarloon 0,10% per jaar, excl. btw' },
  { label: 'Overstap naar deze broker', bo: '€20 gratis makelaarsloon per lijn vanaf €500 (max. €400)', kt: 'Kosten vorige bank terugbetaald tot €2.500 per jaar (lijnen vanaf €500)' },
  { label: 'Effecten naar een andere bank', bo: '€50 per lijn (gratis naar KBC en CBC)', kt: '€60,50 per lijn, incl. btw' },
]

const faq = [
  {
    q: 'Is Bolero goedkoper dan Keytrade?',
    a: `Dat hangt af van je orderbedrag. Op Euronext is Bolero goedkoper van €250 tot €1.000 (${fmt(b(1000))} tegenover ${fmt(k(1000))}). Van €1.000 tot €2.500 is Keytrade goedkoper (${fmt(k(2000))} tegenover ${fmt(b(2000))}). Van €2.500 tot €10.000 scheelt het 5 cent. Vanaf €10.000 wint Keytrade, behalve tussen ongeveer €50.000 en €80.000: daar speelt het maximum van Bolero.`,
  },
  {
    q: 'Kan ik bij Bolero of Keytrade automatisch elke maand in ETF’s beleggen?',
    a: 'Bij Bolero wel, met Invest & Repeat voor ETF’s uit de Playlist. Je betaalt telkens het gewone makelaarsloon en zorgt zelf dat er genoeg geld op je rekening staat. Bij Keytrade plaats je elke ETF-aankoop zelf. Keyplan, het automatische plan van Keytrade, belegt in fondsen.',
  },
  {
    q: 'Houden Bolero en Keytrade de Belgische taksen in?',
    a: 'Ja, allebei: beurstaks, roerende voorheffing, Reynderstaks en meerwaardebelasting. Voor de meerwaardebelasting kan je bij beide kiezen voor opt-out en ze zelf aangeven. Een melding bij de Nationale Bank is niet nodig.',
  },
  {
    q: 'Wat kost overstappen van Bolero naar Keytrade?',
    a: 'Bolero rekent €50 per lijn. Keytrade betaalt die kosten terug tot €2.500 per kalenderjaar, voor lijnen van minstens €500. Je vraagt de terugbetaling zelf aan, binnen 6 maanden. Vraag de voorwaarden na voor je de overdracht start.',
  },
  {
    q: 'Is mijn geld veilig bij Bolero en Keytrade?',
    a: 'Beide lenen je effecten niet uit en bewaren ze apart van hun eigen vermogen. Gaat de bank failliet en kan ze effecten niet teruggeven, dan is dat gedekt tot €20.000 bij Bolero (Belgisch stelsel) en €70.000 bij Keytrade (Frans stelsel). Cash is bij beide beschermd tot €100.000. Koersverliezen zijn nooit beschermd.',
  },
]

const bronnen: Bron[] = [
  { staaft: 'Bolero: staffels Euronext, VS en Duitsland, geen bewaarloon, 2% (max. €125) op buitenlandse dividenden, realtime koersen gratis, telefonisch order €15, rechtspersonen €250 per jaar, overdracht €50 per lijn (gratis naar KBC, KBC Brussels en CBC)', label: 'Bolero, tarieflijst S101 (gelezen 21/12/2026)', href: BRON.boTarieven },
  { staaft: 'Bolero: wisselkoersmarge 0,60%', label: 'Bolero, beurstaksen en wisselkoersmarge (versie 04-2026, gelezen 8/12/2026)', href: BRON.boTaksen },
  { staaft: 'Bolero: periodieke orders enkel op ETF’s uit de Playlist', label: 'Bolero, FAQ periodiek order (gelezen 8/12/2026)', href: BRON.boPeriodiek },
  { staaft: 'Bolero: €20 gratis makelaarsloon per overgezette lijn vanaf €500, max. 20 lijnen, 3 maanden geldig', label: 'Bolero, FAQ transfereren naar Bolero (gelezen 21/12/2026)', href: BRON.boTransfer },
  { staaft: 'Keytrade: staffels Euronext en VS, Xetra €24,95, dividenden gratis, bewaarloon (particulier gratis, rechtspersonen 0,10% excl. btw, Low Priced Securities €5 per lijn per maand), realtime koersen, telefonisch order €15, overdracht €50 per lijn excl. btw, terugbetaling bij overstap tot €2.500', label: 'Keytrade Bank, tarieven FEN/05-2026 (geldig vanaf 18/05/2026, gelezen 21/12/2026)', href: BRON.ktTarieven },
  { staaft: 'Keytrade: wisselcommissie 0,50% bij effectentransacties (document geldig vanaf 10/11/2016; nieuwere versie niet gevonden)', label: 'Keytrade Bank, wisselkoersen (gelezen 8/12/2026)', href: BRON.ktWissel },
  { staaft: 'Keytrade: wisselkost ongeveer 0,50% (tweede bron)', label: 'HelloSafe, Keytrade Bank review (8/10/2026)', href: BRON.hellosafe },
  { staaft: 'Keytrade: terugbetaling per kalenderjaar, lijnen vanaf €500, aanvragen binnen 6 maanden', label: 'Keytrade Bank, effectentransfer naar Keytrade (gelezen 8/12/2026)', href: BRON.ktTransfer },
  { staaft: 'Beide: geen uitlenen, geen fracties, taksen ingehouden, bescherming; kinderrekening enkel bij Keytrade; zakelijke rekening bij beide', label: 'Curvo, Bolero vs Keytrade (4/11/2026)', href: BRON.curvo },
  { staaft: 'Bolero: opt-out meerwaardebelasting, merk van KBC Bank', label: 'Curvo, Bolero review (8/10/2026)', href: BRON.curvoBolero },
  { staaft: 'Keytrade: opt-out meerwaardebelasting, geen ETF-spaarplan op het brokerplatform, Keyplan', label: 'Curvo, Keytrade review (3/09/2026)', href: BRON.curvoKeytrade },
  { staaft: 'Minnelijke schikking Keytrade €250.000', label: 'FSMA-persbericht (22/04/2026)', href: BRON.ktFsma },
]

const crumbs = [{ label: 'Vergelijkingen', href: '/beste-broker-belgie' }, { label: 'Bolero vs Keytrade' }]

const thL = 'text-left py-3 px-2 font-semibold'
const laagste = (x: number, y: number) => (x < y ? 'font-bold text-primary' : 'text-gray-600')

export default function BoleroVsKeytradePage() {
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
            Bolero en Keytrade lijken sterk op elkaar: ze werken met een staffel, houden alle Belgische taksen in en lenen je
            effecten niet uit. Welke het goedkoopst is, verandert met je orderbedrag. Daarnaast verschillen ze op buitenlandse
            dividenden, automatisch beleggen en bescherming.
          </p>
          <LastUpdated date={NAGEKEKEN} label="Laatst nagekeken" />
        </header>

        <section className="card mb-10 border-l-4 border-l-accent" aria-labelledby="kort">
          <h2 id="kort" className="font-display text-xl font-bold text-primary mb-3">In het kort</h2>
          <ul className="text-sm text-gray-700 space-y-2 list-disc pl-5">
            <li><strong>Orders van €250 tot €1.000:</strong> Bolero is goedkoper (€5 tegenover €5,95).</li>
            <li><strong>Orders van €1.000 tot €2.500:</strong> Keytrade is goedkoper (€5,95 tegenover €7,50).</li>
            <li><strong>Automatisch in ETF&apos;s:</strong> kan bij Bolero (Invest &amp; Repeat), niet bij Keytrade.</li>
            <li><strong>Buitenlandse dividenden:</strong> Bolero houdt 2% in, Keytrade int ze gratis. <a href="#dividend" className="text-accent hover:underline">Wat scheelt dat?</a></li>
            <li><strong>Bescherming van effecten:</strong> tot €70.000 bij Keytrade, tot €20.000 bij Bolero.</li>
          </ul>
          <RekeningOpenen brokers={[bolero, keytrade]} bron="bolero-vs-keytrade-kort" className="mt-5" />
        </section>

        <section className="card mb-10" aria-labelledby="per-order">
          <h2 id="per-order" className="font-display text-xl font-bold text-primary mb-2">Wat kost één order op Euronext?</h2>
          <p className="text-sm text-gray-600 mb-4">
            Makelaarsloon voor een aandeel of ETF, zonder beurstaks: die is bij beide gelijk. De laagste kost staat vet.
          </p>
          <table className="w-full text-sm table-fixed break-words">
            <thead className="border-b border-gray-100">
              <tr>
                <th scope="col" className="text-left py-3 pr-2 text-gray-600 font-semibold">Order</th>
                <th scope="col" className={`${thL} text-red-700`}>Bolero</th>
                <th scope="col" className={`${thL} text-sky-700`}>Keytrade</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {orderRijen.map(r => (
                <tr key={r.bedrag}>
                  <th scope="row" className="py-2.5 pr-2 text-left font-medium text-gray-700">{fmt(r.bedrag)}</th>
                  <td className={`py-2.5 px-2 ${laagste(r.bo, r.kt)}`}>{fmt(r.bo)}</td>
                  <td className={`py-2.5 px-2 ${laagste(r.kt, r.bo)}`}>{fmt(r.kt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="text-sm text-gray-600 mt-4">
            Tot €250 en van €2.500 tot €10.000 scheelt het 5 cent. Boven €10.000 loopt Keytrade trager op. Van ongeveer €50.000
            tot €80.000 is Bolero goedkoper, omdat het makelaarsloon daar tot €70.000 stopt bij €50.
          </p>

          <h3 className="font-semibold text-primary mt-6 mb-2">En als je elke maand één ETF koopt?</h3>
          <table className="w-full text-sm table-fixed break-words">
            <thead className="border-b border-gray-100">
              <tr>
                <th scope="col" className="text-left py-3 pr-2 text-gray-600 font-semibold">Per maand</th>
                <th scope="col" className={`${thL} text-red-700`}>Bolero, per jaar</th>
                <th scope="col" className={`${thL} text-sky-700`}>Keytrade, per jaar</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {maandRijen.map(r => (
                <tr key={r.bedrag}>
                  <th scope="row" className="py-2.5 pr-2 text-left font-medium text-gray-700">{fmt(r.bedrag)}</th>
                  <td className={`py-2.5 px-2 ${laagste(r.bo, r.kt)}`}>{fmt(r.bo)}</td>
                  <td className={`py-2.5 px-2 ${laagste(r.kt, r.bo)}`}>{fmt(r.kt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section className="card mb-10" aria-labelledby="vs">
          <h2 id="vs" className="font-display text-xl font-bold text-primary mb-2">Amerikaanse aandelen: makelaarsloon plus wisselkost</h2>
          <p className="text-sm text-gray-600 mb-4">
            Je betaalt in euro, dus je broker wisselt eerst naar dollar. Bolero rekent daar 0,60% op, Keytrade 0,50%. De tabel
            toont de twee kosten samen, voor één aankoop.
          </p>
          <table className="w-full text-sm table-fixed break-words">
            <thead className="border-b border-gray-100">
              <tr>
                <th scope="col" className="w-[28%] text-left py-3 pr-2 text-gray-600 font-semibold">Aankoop</th>
                <th scope="col" className={`${thL} text-red-700`}>Bolero</th>
                <th scope="col" className={`${thL} text-sky-700`}>Keytrade</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {vsRijen.map(r => (
                <tr key={r.bedrag}>
                  <th scope="row" className="py-2.5 pr-2 text-left font-medium text-gray-700 align-top">{fmt(r.bedrag, '$')}</th>
                  <td className="py-2.5 px-2 align-top">
                    <span className={laagste(r.bTotaal, r.kTotaal)}>{fmt(r.bTotaal, '$')}</span>
                    <span className="block text-xs text-gray-500">{fmt(r.bo.loon, '$')} loon + {fmt(r.bo.wissel, '$')} wissel</span>
                  </td>
                  <td className="py-2.5 px-2 align-top">
                    <span className={laagste(r.kTotaal, r.bTotaal)}>{fmt(r.kTotaal, '$')}</span>
                    <span className="block text-xs text-gray-500">{fmt(r.kt.loon, '$')} loon + {fmt(r.kt.wissel, '$')} wissel</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="text-sm text-gray-600 mt-4">
            Zonder beurstaks (0,35%, bij beide gelijk). Het document van Keytrade over de wisselkost dateert van 2016; we vonden
            geen nieuwere versie. Kijk de wisselkoers dus na op je orderscherm. In Duitsland is Bolero
            goedkoper tot €2.500 (hoogstens €15). Daarboven is Keytrade het (€24,95 tegenover €30 of meer).
          </p>
        </section>

        <section className="card mb-10" aria-labelledby="tabel">
          <h2 id="tabel" className="font-display text-xl font-bold text-primary mb-4">Bolero en Keytrade naast elkaar</h2>
          <table className="w-full text-sm table-fixed break-words hyphens-auto">
            <thead className="border-b border-gray-100">
              <tr>
                <th scope="col" className="w-[34%] text-left py-3 pr-3 text-gray-600 font-semibold">Criterium</th>
                <th scope="col" className={`${thL} text-red-700`}>Bolero</th>
                <th scope="col" className={`${thL} text-sky-700`}>Keytrade</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {rows.map(({ label, bo, kt }) => (
                <tr key={label}>
                  <th scope="row" className="py-2.5 pr-3 text-left font-medium text-gray-700 align-top">{label}</th>
                  <td className="py-2.5 px-2 text-gray-600 align-top">{bo}</td>
                  <td className="py-2.5 px-2 text-gray-600 align-top">{kt}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="text-xs text-gray-500 mt-3">Tarieven zonder beurstaks. Bronnen met datum staan onderaan deze pagina.</p>
          <RekeningOpenen brokers={[bolero, keytrade]} bron="bolero-vs-keytrade-tabel" className="mt-5" />
        </section>

        <div className="prose-custom max-w-3xl mb-10">
          <h2 id="dividend">Buitenlandse dividenden: 2% bij Bolero</h2>
          <p>
            Bolero houdt 2% in op dividenden van buitenlandse aandelen en ETF&apos;s, met een maximum van €125. Keytrade rekent
            daar zelf niets voor, al kan een buitenlandse tussenbank kosten aanrekenen. Krijg je €1.000 buitenlands dividend per
            jaar, dan scheelt dat €20. Dat is evenveel als vier orders van €500 bij Bolero. Beleg je enkel in ETF&apos;s die
            hun dividend herbeleggen (kapitaliserend), dan speelt dit niet.
          </p>

          <h2 id="automatisch">Automatisch beleggen: enkel bij Bolero in ETF&apos;s</h2>
          <p>
            Met <strong>Invest &amp; Repeat</strong> herhaalt Bolero je order op vaste momenten, voor ETF&apos;s uit de Playlist.
            Elke uitvoering kost het gewone makelaarsloon en je zorgt zelf dat er genoeg geld op je rekening staat. Bij Keytrade
            plaats je elke ETF-aankoop zelf. Keyplan belegt wel automatisch, maar in fondsen met hogere lopende kosten.
          </p>

          <h2 id="veiligheid">Bescherming en toezicht</h2>
          <p>
            Bolero is een merk van KBC Bank en valt onder de Belgische stelsels. Keytrade is een bijkantoor van een Franse bank
            en valt onder het Franse garantiefonds, dat ontbrekende effecten tot €70.000 dekt in plaats van €20.000. In april 2026
            sloot Keytrade een minnelijke schikking van €250.000 met de FSMA. Door een IT-probleem kon de bank eind 2023 en begin
            2024 niet goed nagaan of beleggingen passend waren voor klanten.
          </p>

          <h2 id="overstappen">Overstappen: wat kost het in elke richting?</h2>
          <p>Voorbeeld: je zet 5 lijnen over (5 verschillende ETF&apos;s of aandelen), elk meer dan €500 waard.</p>
          <ul>
            <li><strong>Van Bolero naar Keytrade:</strong> Bolero rekent 5 × €50 = €250. Keytrade betaalt overdrachtskosten terug tot €2.500 per kalenderjaar. Dat dekt de €250.</li>
            <li><strong>Van Keytrade naar Bolero:</strong> Keytrade rekent 5 × €60,50 = €302,50 (incl. btw). Bolero geeft 5 × €20 = €100 gratis makelaarsloon, 3 maanden geldig. Dat is tegoed voor orders, geen geld.</li>
          </ul>
          <p>Vraag de voorwaarden na voor je de overdracht start: ze kunnen veranderen.</p>

          <h2 id="voor-wie">Wanneer speelt welk verschil?</h2>
          <ul>
            <li><strong>Je koopt elke maand voor €250 tot €1.000 ETF&apos;s:</strong> Bolero is goedkoper en kan de aankoop herhalen.</li>
            <li><strong>Je plaatst orders van €1.000 tot €2.500:</strong> Keytrade is goedkoper.</li>
            <li><strong>Je koopt Amerikaanse aandelen vanaf ongeveer $1.000 per order:</strong> Keytrade is goedkoper. Op $2.000 scheelt het {fmt(vsRijen[3].bTotaal - vsRijen[3].kTotaal, '$')}.</li>
            <li><strong>Je krijgt veel buitenlandse dividenden:</strong> bij Keytrade betaal je de 2% van Bolero niet.</li>
            <li><strong>Je opent een rekening voor je kind:</strong> dat kan bij Keytrade, niet bij Bolero.</li>
            <li><strong>Je belegt met een vennootschap:</strong> Bolero rekent €250 per jaar, Keytrade 0,10% van je effecten (excl. btw). Bij een portefeuille van €100.000 is dat €100 bij Keytrade; bij €400.000 is het €400.</li>
          </ul>
          <p>
            Let je vooral op de orderkost, kijk dan ook verder dan deze twee: MeDirect rekent geen makelaarsloon op ETF&apos;s en
            Saxo rekent 0,08% met minimum €2. Zie{' '}
            <Link href="/vergelijking/saxo-vs-keytrade">Saxo vs Keytrade</Link>,{' '}
            <Link href="/vergelijking/bolero-vs-saxo">Bolero vs Saxo</Link> en{' '}
            <Link href="/vergelijking/bolero-vs-medirect">Bolero vs MeDirect</Link>.
          </p>
          <RekeningOpenen brokers={[bolero, keytrade]} bron="bolero-vs-keytrade-conclusie" className="my-6" />
          <p>
            Meer details: <Link href="/belgie/bolero-kosten">Bolero kosten</Link>,{' '}
            <Link href="/reviews/bolero">Bolero review</Link> en <Link href="/reviews/keytrade-belgie">Keytrade review</Link>.
            Andere bedragen reken je na met de <Link href="/tools/brokerkosten-calculator">brokerkosten-calculator</Link>. Dit is
            algemene informatie, geen persoonlijk advies.
          </p>
        </div>

        <section className="mb-10">
          <h2 className="font-display text-2xl font-bold text-primary mb-5">Veelgestelde vragen over Bolero en Keytrade</h2>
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
