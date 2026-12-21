import type { Metadata } from 'next'
import Link from 'next/link'
import { getBrokerById, transactiekost } from '@/data/brokers'
import { LastUpdated } from '@/components/ui/LastUpdated'
import { BreadcrumbNav, breadcrumbJsonLd } from '@/components/layout/BreadcrumbNav'
import { Bronnen, articleJsonLd, type Bron } from '@/components/ui/Bronnen'
import { RekeningOpenen } from '@/components/broker/RekeningOpenen'

const bolero = getBrokerById('bolero')!
const saxo = getBrokerById('saxo')!
const medirect = getBrokerById('medirect')!

const NAGEKEKEN = '2026-12-08'
const URL = 'https://www.bestebroker.be/belgie/bolero-kosten'
const TITLE = 'Bolero kosten 2026: wat een order kost (+ 2 extra kosten)'
const DESCRIPTION =
  'Bolero-tarieven nagekeken op 8/12: wat €250, €1.000 of $2.000 echt kost, welke 2 kosten buiten het makelaarsloon vallen en welke broker goedkoper is.'
const H1 = 'Bolero kosten 2026: alle tarieven met rekenvoorbeelden'

const BRON = {
  tarieven: 'https://www.bolero.be/uploads/media/667ecf0aabd9a/101-tarieven-nl.pdf',
  taksen: 'https://www.bolero.be/uploads/media/674f2a91307aa/beurstaksen-nl.pdf',
  trackers: 'https://www.bolero.be/nl/support/veelgestelde-vragen/welke-kosten-zijn-er-verbonden-aan-trackers',
  playlist: 'https://www.bolero.be/nl/lp/de-wereld-van-etfs/beleggen-dus-maar-waarin/etf-playlist',
  periodiek: 'https://www.bolero.be/nl/support/veelgestelde-vragen/hoe-weet-ik-hoeveel-mijn-periodiek-order-zal-kosten',
  transferIn: 'https://www.bolero.be/nl/support/veelgestelde-vragen/betaal-ik-kosten-voor-het-transfereren-van-mijn-effecten-naar-bolero',
  afrekening: 'https://www.bolero.be/nl/support/veelgestelde-vragen/afrekening-in',
  testAankoop: 'https://www.test-aankoop.be/invest/beleggen/aandelen/analysis/2025/06/bolero-verlaagt-tarieven-kleine-orders',
  saxo: 'https://www.home.saxo/nl-be/rates-and-conditions/commissions-charges-and-margin-schedule',
  medirect: 'https://www.medirect.be/wp-content/uploads/Tariffs-charges-EN.pdf',
}

const bronnen: Bron[] = [
  { staaft: 'Staffel Euronext, VS (in dollar) en Duitsland; geen bewaarloon; gratis rekening openen en sluiten; overdracht €50 per lijn (gratis naar KBC, KBC Brussels en CBC), inkomende overdracht gratis; innen van dividenden: Belgische effecten gratis, buitenlandse aandelen en ETF’s 2% (max. €125); vreemde munt-rekeningen gratis', label: 'Bolero, tarieflijst S101 (versie geldig vanaf 1/1/2026, gelezen 8/12/2026)', href: BRON.tarieven },
  { staaft: 'Wisselkoersmarge 0,60%; beurstaks 0,35% op aandelen (max. €1.600), 0,12% (max. €1.300) of 1,32% (max. €4.000) op ETF’s; geen creditrente', label: 'Bolero, beurstaksen en wisselkoersmarge (versie 04-2026, gelezen 8/12/2026)', href: BRON.taksen },
  { staaft: 'Staffel voor trackers gelijk aan die voor aandelen; ETF Playlist: €2,50 tot €250, €5 tot €1.000; beheerskost van de ETF zelf 0,25–0,50%', label: 'Bolero, FAQ "Welke kosten zijn er verbonden aan trackers?" en ETF Playlist (gelezen 8/12/2026)', href: BRON.trackers },
  { staaft: 'Periodieke orders (Invest & Repeat) enkel op ETF’s uit de Playlist; kostenoverzicht de dag voor de uitvoering', label: 'Bolero, FAQ periodiek order (gelezen 8/12/2026)', href: BRON.periodiek },
  { staaft: 'Overstap naar Bolero: €20 gratis makelaarsloon per overgezette lijn van minstens €500, max. 20 lijnen (€400), 3 maanden geldig', label: 'Bolero, FAQ kosten transfereren naar Bolero (gelezen 8/12/2026)', href: BRON.transferIn },
  { staaft: 'Orders standaard afgerekend in euro; in een andere munt enkel met een muntrekening in die munt', label: 'Bolero, FAQ "Afrekening in?" (gelezen 8/12/2026)', href: BRON.afrekening },
  { staaft: 'Lagere tarieven voor kleine orders sinds 11 juni 2025', label: 'Test-Aankoop Invest, Bolero verlaagt tarieven kleine orders (11/06/2025)', href: BRON.testAankoop },
  { staaft: 'Saxo: 0,08% (min. €2; VS min. $1), wisselkoerskost 0,25%', label: 'Saxo België, commissies, kosten en margeschema (gelezen 3/12/2026)', href: BRON.saxo },
  { staaft: 'MeDirect: ETF’s €0, aandelen 0,15% (min. €2,50, ook VS in dollar), wisselkoers 0,8%', label: 'MeDirect, Tariffs & charges (geldig vanaf 01/07/2026, gelezen 7/12/2026)', href: BRON.medirect },
]

const eur = (n: number) =>
  new Intl.NumberFormat('nl-BE', { style: 'currency', currency: 'EUR', minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(n)
const usd = (n: number) =>
  new Intl.NumberFormat('nl-BE', { style: 'currency', currency: 'USD', currencyDisplay: 'narrowSymbol', minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(n)

const staffelEuronext = [
  { bedrag: 'tot €250', kost: '€2,50' },
  { bedrag: '€250,01 tot €1.000', kost: '€5' },
  { bedrag: '€1.000,01 tot €2.500', kost: '€7,50' },
  { bedrag: '€2.500,01 tot €70.000', kost: '€15 per begonnen €10.000 (max. €50)' },
  { bedrag: 'boven €70.000', kost: '€50 + €15 per extra €10.000' },
]

// S101: VS (NYSE, Nasdaq …) in dollar, zelfde grenzen in dollar; Duitsland in euro
const staffelBuitenland = [
  { bedrag: 'tot 250', vs: '$2,50', de: '€2,50' },
  { bedrag: '250 tot 1.000', vs: '$5', de: '€5' },
  { bedrag: '1.000 tot 2.500', vs: '$15', de: '€15' },
  { bedrag: '2.500 tot 70.000', vs: '$20 per $10.000 (max. $50)', de: '€30 per €10.000 (max. €60)' },
  { bedrag: 'boven 70.000', vs: '$50 + $20 per extra $10.000', de: '0,15%' },
]

// ETF-order op Euronext: makelaarsloon per order uit brokers.ts (zonder beurstaks, die is overal gelijk)
const BEDRAGEN = [100, 250, 500, 1000, 2000, 5000]
const etfRijen = BEDRAGEN.map(bedrag => ({
  bedrag,
  bolero: transactiekost(bolero.fees, bedrag),
  saxo: transactiekost(saxo.fees, bedrag),
  medirect: transactiekost(medirect.fees, bedrag),
}))

// Rekenvoorbeeld: één aankoop van een Amerikaans aandeel voor $2.000, betaald vanuit euro.
const VS = 2000
const FX = { bolero: 0.006, saxo: 0.0025, medirect: 0.008 } // Bolero beurstaksen 04-2026; Saxo margeschema; MeDirect tarieven 01/07/2026
const vsRijen = [
  { naam: 'Bolero', order: 15, fx: VS * FX.bolero },
  { naam: 'Saxo', order: Math.max(1, VS * 0.0008), fx: VS * FX.saxo },
  { naam: 'MeDirect', order: Math.max(2.5, VS * 0.0015), fx: VS * FX.medirect },
].map(r => ({ ...r, totaal: r.order + r.fx }))
const tobVs = VS * 0.0035

// Maandelijks €300 in een ETF
const MAAND = 300
const boleroMaand = transactiekost(bolero.fees, MAAND)

const faq = [
  {
    q: 'Hoeveel kost een order bij Bolero?',
    a: 'Op Euronext: €2,50 tot €250, €5 tot €1.000, €7,50 tot €2.500 en daarboven €15 per begonnen €10.000, met een maximum van €50 tot €70.000. Dezelfde staffel geldt voor aandelen en ETF’s. Daarbovenop komt de beurstaks.',
  },
  {
    q: 'Rekent Bolero bewaarloon of een jaarlijkse kost?',
    a: 'Nee. Volgens de tarieflijst zijn een rekening openen, beheren, bewaren en sluiten gratis voor een particulier. Je betaalt per order, plus taksen, en kosten bij wisselen en bij dividenden van buitenlandse effecten.',
  },
  {
    q: 'Wat kost een Amerikaans aandeel kopen bij Bolero?',
    a: 'Makelaarsloon in dollar: $2,50 tot $250, $5 tot $1.000, $15 tot $2.500, daarboven $20 per $10.000 (max. $50). Betaal je vanuit euro, dan rekent Bolero een wisselkoersmarge van 0,60%. Plus 0,35% beurstaks.',
  },
  {
    q: 'Is de ETF Playlist van Bolero goedkoper?',
    a: 'Niet meer per order: Playlist-ETF’s kosten €2,50 tot €250 en €5 tot €1.000, net als elke andere ETF of elk aandeel op Euronext. De Playlist is wel nodig voor Invest & Repeat: periodieke orders kunnen enkel op ETF’s uit die lijst.',
  },
  {
    q: 'Wat kost het om weg te gaan bij Bolero?',
    a: '€50 per lijn als je effecten naar een andere bank overzet; naar KBC, KBC Brussels of CBC is het gratis. De rekening sluiten zelf is gratis.',
  },
]

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  openGraph: { title: TITLE, description: DESCRIPTION, url: URL, locale: 'nl_BE', type: 'article' },
  alternates: { canonical: URL },
}

const crumbs = [{ label: 'Reviews', href: '/beste-broker-belgie' }, { label: 'Bolero', href: '/reviews/bolero' }, { label: 'Kosten' }]

const jsonLd = [
  articleJsonLd({ headline: H1, description: DESCRIPTION, url: URL, dateModified: NAGEKEKEN, datePublished: NAGEKEKEN }),
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faq.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
  },
  breadcrumbJsonLd(crumbs),
]

export default function BoleroKostenPage() {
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
            Wat betaal je bij Bolero voor een aandeel of ETF, op Euronext en in de VS? Hieronder staan alle tarieven uit de
            officiële tarieflijst van Bolero, met rekenvoorbeelden en de kosten die niet in het makelaarsloon zitten.
          </p>
          <LastUpdated date={NAGEKEKEN} label="Laatst nagekeken" />
        </header>

        <section className="card mb-8 border-l-4 border-l-accent" aria-labelledby="kort">
          <h2 id="kort" className="font-display text-xl font-bold text-primary mb-3">In het kort</h2>
          <ul className="text-sm text-gray-700 space-y-2 list-disc pl-5">
            <li><strong>Per order (Euronext):</strong> €2,50 tot €250, €5 tot €1.000, €7,50 tot €2.500, daarna €15 per €10.000 (max. €50). <a href="#staffel" className="text-accent hover:underline">Volledige staffel</a>.</li>
            <li><strong>Geen</strong> bewaarloon, instapkost of jaarlijkse kost.</li>
            <li><strong>Extra kost 1:</strong> 0,60% wisselkoersmarge als je euro omzet naar dollar of een andere munt. <a href="#wisselkoers" className="text-accent hover:underline">Rekenvoorbeeld</a>.</li>
            <li><strong>Extra kost 2:</strong> 2% (max. €125) op dividenden van buitenlandse aandelen en ETF&apos;s. <a href="#dividenden" className="text-accent hover:underline">Wat dat betekent</a>.</li>
            <li><strong>Taksen:</strong> beurstaks 0,12% tot 1,32%, die Bolero voor je inhoudt.</li>
          </ul>
        </section>

        <div className="prose-custom max-w-3xl mb-6">
          <h2 id="staffel">Makelaarsloon op Euronext</h2>
          <p>
            Voor aandelen en ETF&apos;s (trackers) op Euronext Brussel, Amsterdam, Parijs, Lissabon, Dublin, Milaan en Oslo geldt
            één staffel. Bolero verlaagde die voor kleine orders op 11 juni 2025; de tarieflijst die nu online staat, geldt
            sinds 1 januari 2026 met dezelfde bedragen.
          </p>
        </div>
        <div className="max-w-3xl mb-6">
          <table className="w-full text-sm table-fixed break-words hyphens-auto border border-gray-200 rounded-lg">
            <thead className="bg-gray-50">
              <tr><th scope="col" className="text-left p-2 w-1/2">Orderbedrag</th><th scope="col" className="text-left p-2">Makelaarsloon</th></tr>
            </thead>
            <tbody>
              {staffelEuronext.map(r => (
                <tr key={r.bedrag} className="border-t border-gray-100"><td className="p-2">{r.bedrag}</td><td className="p-2 font-medium">{r.kost}</td></tr>
              ))}
            </tbody>
          </table>
          <p className="text-xs text-gray-500 mt-2">Orders boven €250.000 lopen via de Orderdesk van Bolero. Wordt een order in delen uitgevoerd, dan betaal je het makelaarsloon op Euronext één keer.</p>
        </div>
        <div className="prose-custom max-w-3xl mb-10">
          <p>
            Let op de grenzen: een order van {eur(1000)} kost {eur(transactiekost(bolero.fees, 1000))}, een order van {eur(1001)}{' '}
            {eur(transactiekost(bolero.fees, 1001))}. Tussen €2.500 en €10.000 betaal je telkens €15: wie €2.600 inlegt, betaalt
            dus 0,58%, wie €10.000 inlegt 0,15%.
          </p>
          <p>
            <strong>ETF Playlist:</strong> Bolero spreekt van een &quot;speciaal tarief&quot; voor de ruim 50 ETF&apos;s in zijn Playlist
            (€2,50 tot €250, €5 tot €1.000). Dat is hetzelfde bedrag als voor elke andere ETF op Euronext. Het verschil zit
            elders: enkel met Playlist-ETF&apos;s kan je <strong>Invest &amp; Repeat</strong> gebruiken, de periodieke order van Bolero.
            Elke uitvoering kost dan het gewone makelaarsloon, bv. {eur(boleroMaand)} voor €{MAAND}.
          </p>
        </div>

        <section className="card mb-10 max-w-3xl" aria-labelledby="vergelijking">
          <h2 id="vergelijking" className="font-display text-xl font-bold text-primary mb-2">Eén ETF-order: Bolero naast Saxo en MeDirect</h2>
          <p className="text-sm text-gray-600 mb-4">Makelaarsloon per order op Euronext, zonder beurstaks (die is bij elke broker gelijk).</p>
          <table className="w-full text-sm table-fixed break-words">
            <thead className="border-b border-gray-100 text-gray-600">
              <tr>
                <th scope="col" className="text-left py-2 font-semibold w-[28%]">Order</th>
                <th scope="col" className="text-right py-2 font-semibold pl-2">Bolero</th>
                <th scope="col" className="text-right py-2 font-semibold pl-2">Saxo</th>
                <th scope="col" className="text-right py-2 font-semibold pl-2">MeDirect</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {etfRijen.map(r => (
                <tr key={r.bedrag}>
                  <td className="py-2.5 font-medium">{eur(r.bedrag)}</td>
                  <td className="py-2.5 pl-2 text-right font-bold">{eur(r.bolero)}</td>
                  <td className="py-2.5 pl-2 text-right">{eur(r.saxo)}</td>
                  <td className="py-2.5 pl-2 text-right">{eur(r.medirect)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="text-xs text-gray-500 mt-3 mb-5">
            Saxo: 0,08% met minimum €2 (niveau Bronze; alle tarieven op <Link href="/belgie/saxo-kosten" className="text-accent underline">kosten van Saxo</Link>). MeDirect: €0 voor ETF&apos;s, maar 0,15% (min. €2,50) voor aandelen.
            Trade Republic rekent €1 per order, DEGIRO €1 voor ETF&apos;s uit zijn kernselectie. Wat dat over een jaar betekent,
            reken je na met de <Link href="/beste-etf-broker-belgie#rekenhulp" className="text-accent underline">ETF-rekenhulp met beurstaks</Link>.
          </p>
          <RekeningOpenen brokers={[bolero, saxo, medirect]} bron="bolero-kosten-vergelijking" />
        </section>

        <div className="prose-custom max-w-3xl mb-6">
          <h2 id="buitenland">Amerikaanse en Duitse aandelen</h2>
          <p>
            Buiten Euronext rekent Bolero een eigen staffel. Voor de VS (NYSE, Nasdaq) betaal je in dollar, met dezelfde grenzen
            in dollar. Let op de derde trede: tussen 1.000 en 2.500 kost een order in de VS en Duitsland 15, tegenover €7,50 op Euronext.
          </p>
        </div>
        <div className="max-w-3xl mb-10">
          <table className="w-full text-sm table-fixed break-words hyphens-auto border border-gray-200 rounded-lg">
            <thead className="bg-gray-50">
              <tr>
                <th scope="col" className="text-left p-2 w-[30%]">Orderbedrag</th>
                <th scope="col" className="text-left p-2">VS (dollar)</th>
                <th scope="col" className="text-left p-2">Duitsland</th>
              </tr>
            </thead>
            <tbody>
              {staffelBuitenland.map(r => (
                <tr key={r.bedrag} className="border-t border-gray-100"><td className="p-2">{r.bedrag}</td><td className="p-2">{r.vs}</td><td className="p-2">{r.de}</td></tr>
              ))}
            </tbody>
          </table>
          <p className="text-xs text-gray-500 mt-2">Andere beurzen (Londen, Zwitserland, Scandinavië, Spanje …) hebben weer andere tarieven; die staan in de tarieflijst S101 van Bolero. Of Bolero ook de nieuwe Amerikaanse nachtsessie aanbiedt, lees je in <Link href="/belgie/amerikaanse-aandelen-nachts-handelen" className="text-accent underline">Amerikaanse aandelen ’s nachts handelen</Link>.</p>
        </div>

        <section className="card mb-10 max-w-3xl" aria-labelledby="wisselkoers">
          <h2 id="wisselkoers" className="font-display text-xl font-bold text-primary mb-2">Extra kost 1: de wisselkoersmarge</h2>
          <p className="text-sm text-gray-600 mb-4">
            Bolero rekent een order standaard af in euro. Koop je een Amerikaans aandeel, dan zet Bolero je euro om naar dollar
            met een marge van <strong>0,60%</strong>. Die marge zit in de wisselkoers die je krijgt, niet in het makelaarsloon. Rekenvoorbeeld:
            één aankoop van {usd(VS)}, betaald vanuit euro.
          </p>
          <table className="w-full text-sm table-fixed break-words">
            <thead className="border-b border-gray-100 text-gray-600">
              <tr>
                <th scope="col" className="text-left py-2 font-semibold w-[25%]">Broker</th>
                <th scope="col" className="text-right py-2 font-semibold pl-2">Order</th>
                <th scope="col" className="text-right py-2 font-semibold pl-2">Wissel</th>
                <th scope="col" className="text-right py-2 font-semibold pl-2">Samen</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {vsRijen.map(r => (
                <tr key={r.naam}>
                  <td className="py-2.5 font-medium">{r.naam}</td>
                  <td className="py-2.5 pl-2 text-right">{usd(r.order)}</td>
                  <td className="py-2.5 pl-2 text-right">{usd(r.fx)}</td>
                  <td className="py-2.5 pl-2 text-right font-bold">{usd(r.totaal)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="text-xs text-gray-500 mt-3">
            Wisselmarge: Bolero 0,60%, Saxo 0,25%, MeDirect 0,8%. Bij verkoop en terugwisselen betaal je de marge opnieuw.
            Daarbovenop komt bij elke broker {usd(tobVs)} beurstaks (0,35%). Met een dollarrekening bij Bolero (gratis) vermijd
            je dat je bij elke aan- en verkoop opnieuw wisselt; de eerste omzetting kost wel de marge. Hou elke muntrekening
            positief: een negatief dollarsaldo wordt niet met je euro aangezuiverd en kost debetrente.
          </p>
        </section>

        <div className="prose-custom max-w-3xl mb-10">
          <h2 id="dividenden">Extra kost 2: dividenden van buitenlandse effecten</h2>
          <p>
            Voor het innen van dividenden rekent Bolero <strong>niets op Belgische</strong> aandelen en ETF&apos;s, maar{' '}
            <strong>2% van het dividend (max. €125)</strong> op buitenlandse aandelen en ETF&apos;s. Krijg je €100 dividend van een
            Amerikaans of Nederlands aandeel, dan houdt Bolero daar €2 van in, naast de roerende voorheffing.
          </p>
          <p>
            Voor een kapitaliserende ETF (die geen dividend uitkeert, zoals de meeste wereldwijde ETF&apos;s) speelt deze kost geen rol.
            Wie op dividend belegt met buitenlandse aandelen, telt ze wel best mee. Terugvorderen van te veel ingehouden
            buitenlandse bronbelasting via een dubbelbelastingverdrag kost €100 (enkel vanaf €150 terug te vorderen).
          </p>

          <h2 id="taksen">Taksen die Bolero inhoudt</h2>
          <ul>
            <li><strong>Beurstaks (TOB):</strong> 0,35% op aandelen (max. €1.600 per transactie); 0,12% (max. €1.300) of 1,32% (max. €4.000) op ETF&apos;s, afhankelijk van waar de ETF geregistreerd is. Uitleg: <Link href="/belgie/tob-uitleg" className="text-accent underline">beurstaks (TOB)</Link>.</li>
            <li><strong>Roerende voorheffing</strong> op dividenden en de <strong>Reynderstaks</strong> bij verkoop van obligatiefondsen.</li>
            <li><strong>Meerwaardebelasting:</strong> Bolero houdt 10% in bij verkoop, tenzij je een opt-out vroeg. Zie de <Link href="/reviews/bolero#opt-out" className="text-accent underline">Bolero-review</Link>.</li>
            <li>Sommige landen heffen een eigen taks op aankopen, bv. Frankrijk 0,40%, het VK 0,50% en Ierland 1%.</li>
          </ul>

          <h2 id="overige">Overige kosten</h2>
          <ul>
            <li><strong>Overdracht naar een andere bank:</strong> €50 per lijn; naar KBC, KBC Brussels of CBC gratis.</li>
            <li><strong>Overstap naar Bolero:</strong> inkomende overdracht is gratis. Bolero geeft €20 gratis makelaarsloon per overgezette lijn van minstens €500, voor maximaal 20 lijnen (€400), 3 maanden geldig. Wat je oude bank aanrekent, betaal je zelf.</li>
            <li><strong>Order per telefoon:</strong> €15 voor effecten die je ook online kan verhandelen.</li>
            <li><strong>Opties:</strong> €3 per contract op Euronext. <strong>Crypto</strong> (bitcoin, ether): €5 tot €1.000, daarboven 0,50%.</li>
            <li><strong>Geen rente</strong> op cash op je Bolero-rekening (volgens Bolero, gezien de huidige marktrente).</li>
          </ul>

          <h2 id="wanneer">Wanneer is Bolero duur, en wanneer niet?</h2>
          <p>
            Tot €250 is het verschil met Saxo klein (€2,50 tegenover €2). Het grootst is het tussen €1.000 en €10.000: daar
            betaal je bij Bolero €7,50 of €15 per order, bij Saxo €2 tot €8. Pas boven ±€62.500 per order is Bolero goedkoper
            dan Saxo, door het maximum van €50. Voor ETF&apos;s rekent MeDirect €0. Bij Amerikaanse aandelen weegt de
            wisselmarge van 0,60% het zwaarst. Daar staat tegenover dat Bolero een Belgische bank (KBC) is, je effecten niet uitleent en alle taksen inhoudt.
            Zet het naast elkaar in{' '}
            <Link href="/vergelijking/bolero-vs-saxo" className="text-accent underline">Bolero vs Saxo</Link> of{' '}
            <Link href="/vergelijking/degiro-vs-bolero" className="text-accent underline">DEGIRO vs Bolero</Link>.
            Dit is algemene informatie, geen persoonlijk advies.
          </p>
        </div>

        <section className="mb-10">
          <h2 className="font-display text-2xl font-bold text-primary mb-5">Veelgestelde vragen over de kosten van Bolero</h2>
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
          <h2 className="font-display text-xl font-bold text-primary mb-4">Meer over Bolero</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { href: '/reviews/bolero', label: 'Bolero review', sub: 'Taksen, opt-out, Invest & Repeat' },
              { href: '/vergelijking/bolero-vs-saxo', label: 'Bolero vs Saxo', sub: 'Welke is goedkoper voor jouw orders?' },
              { href: '/vergelijking/bolero-vs-medirect', label: 'Bolero vs MeDirect', sub: 'ETF’s, Amerikaanse aandelen en overstappen' },
              { href: '/vergelijking/bolero-vs-keytrade', label: 'Bolero vs Keytrade', sub: 'Twee staffels per orderbedrag vergeleken' },
              { href: '/vergelijking/degiro-vs-bolero', label: 'DEGIRO vs Bolero', sub: 'Kosten en taksen naast elkaar' },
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
