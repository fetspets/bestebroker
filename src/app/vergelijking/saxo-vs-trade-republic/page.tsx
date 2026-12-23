import type { Metadata } from 'next'
import Link from 'next/link'
import { getBrokerById, transactiekost } from '@/data/brokers'
import { LastUpdated } from '@/components/ui/LastUpdated'
import { BreadcrumbNav, breadcrumbJsonLd } from '@/components/layout/BreadcrumbNav'
import { RekeningOpenen } from '@/components/broker/RekeningOpenen'
import { Bronnen, articleJsonLd, type Bron } from '@/components/ui/Bronnen'
import { KrososBlok } from '@/components/partners/KrososBlok'
import { EindejaarTip } from '@/components/partners/EindejaarTip'

const saxo = getBrokerById('saxo')!
const tr = getBrokerById('trade-republic')!

const NAGEKEKEN = '2026-12-01'
/** Rente en klantendienst van Trade Republic opnieuw nagekeken; de Saxo-gegevens dateren van NAGEKEKEN. */
const BIJGEWERKT = '2026-12-23'
const URL = 'https://www.bestebroker.be/vergelijking/saxo-vs-trade-republic'
const TITLE = 'Saxo vs Trade Republic (2026): €1 per order is niet alles'
const DESCRIPTION =
  'Trade Republic rekent €1 per order en geeft rente op cash. Saxo verschilt op punten die niet in de prijslijst staan. Vijf rekenvoorbeelden, december 2026.'

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  openGraph: { title: TITLE, description: DESCRIPTION, url: URL, locale: 'nl_BE', type: 'article' },
  alternates: { canonical: URL },
}

const BRON = {
  trKosten: 'https://curvo.eu/nl/artikel/trade-republic-kosten',
  trReview: 'https://curvo.eu/nl/artikel/trade-republic-review',
  trActie: 'https://www.test-aankoop.be/invest/sparen/sparen/spaarrekeningen/trade-republic-4-procent-rente',
  ecb: 'https://www.ecb.europa.eu/press/pr/date/2026/html/ecb.mp261217~97b834c192.nl.html',
  trKlantendienst: 'https://www.fininfo.be/beleggen/trade-republic-zet-in-op-menselijke-klantenservice-met-24-7-ondersteuning/',
  trTestAankoop: 'https://www.test-aankoop.be/invest/beleggen/etf/artikels/2026/09/trade-republic-belgie-beoordeling-kosten-fiscaliteit-beleggingen',
  saxoTarieven: 'https://www.home.saxo/nl-be/campaigns/invest-for-less',
  saxoAutoInvest: 'https://www.home.saxo/nl-be/products/autoinvest',
  saxoSchema: 'https://www.home.saxo/nl-be/rates-and-conditions/commissions-charges-and-margin-schedule',
  saxoReview: 'https://curvo.eu/nl/artikel/saxo-bank-review',
  degiroVsSaxo: 'https://curvo.eu/nl/artikel/degiro-vs-saxo',
  medirectVsSaxo: 'https://curvo.eu/nl/artikel/medirect-vs-saxo',
}

const rows: { label: string; saxo: string; tr: string }[] = [
  { label: 'Wie is het?', saxo: 'Belgisch bijkantoor van Saxo Bank A/S (Denemarken)', tr: 'Belgisch bijkantoor van Trade Republic Bank GmbH (Duitsland), sinds 15/09/2026' },
  { label: 'ETF- of aandelenorder (Euronext)', saxo: '0,08% met minimum €2', tr: '€1 (Best Price) · €2 als je zelf de beurs kiest (Direct Price)' },
  { label: 'Automatisch beleggen', saxo: 'AutoInvest: €2 per maand voor de aankopen, tot 10 ETF’s', tr: 'Spaarplan zonder transactiekost, ook in fracties; wekelijks tot per kwartaal' },
  { label: 'Fracties', saxo: 'Nee', tr: 'Ja, via het spaarplan' },
  { label: 'Rente op cash', saxo: 'Geen cijfer: bronnen spreken elkaar tegen (zie Saxo zelf)', tr: 'Nieuwe klanten 4% bruto tot €20.000, tot 1 maart 2027; anders de ECB-rente (2,75% sinds 23/12/2026)' },
  { label: 'Beurstaks, roerende voorheffing, Reynderstaks', saxo: 'Ingehouden', tr: 'Ingehouden (Belgische rekening)' },
  { label: 'Meerwaardebelasting (sinds 2026)', saxo: 'Ingehouden; opt-out mogelijk', tr: 'Je kiest zelf: opt-in (ingehouden) of opt-out (zelf aangeven)' },
  { label: 'Melding bij de Nationale Bank (NBB)', saxo: 'Niet nodig', tr: 'Niet nodig voor de Belgische rekening; wel voor een oude Duitse rekening' },
  { label: 'Wisselkosten', saxo: 'Middenkoers ± 0,25%', tr: 'Wisselkosten bij vreemde munt; geen percentage gepubliceerd in onze bronnen' },
  { label: 'Hoe kom je aan je order?', saxo: 'Tarief per beurs (Euronext 0,08%, VS 0,08% met min. $1); telefonische order kan (€15)', tr: 'Best Price (€1): eigen marktmaker sinds 2/7/2026 · Direct Price (€2): je kiest zelf de beurs' },
  { label: 'Klantendienst', saxo: 'Telefonische orders mogelijk', tr: 'Telefoon en chat 24/7 via de app (sinds april 2026)' },
  { label: 'Rekening openen met itsme', saxo: 'Ja', tr: 'Nee' },
  { label: 'Gezamenlijke of bedrijfsrekening', saxo: 'Ja, allebei; geen kinderrekening', tr: 'Niet vermeld in de bronnen die we lazen' },
  { label: 'Bescherming effecten / cash', saxo: '€20.000 / €100.000 (Deens garantiefonds)', tr: '€20.000 / €100.000 (Duitse stelsels); geldmarktfonds niet gedekt' },
  { label: 'Effecten overzetten naar een andere bank', saxo: '€75 per lijn', tr: '€25 per lijn, plus eventuele externe kosten' },
]

// Rekenvoorbeelden uit brokers.ts (makelaarsloon, zonder beurstaks: die is bij beide gelijk)
const fmt = (n: number) => '€' + n.toLocaleString('nl-BE', { minimumFractionDigits: n % 1 === 0 ? 0 : 2, maximumFractionDigits: 2 })
const saxoAuto = saxo.fees.autoinvestMonthly ?? 2
const trSpaar = tr.fees.spaarplanPerUitvoering ?? 0
const voorbeelden: { situatie: string; saxo: string; tr: string }[] = [
  { situatie: '€100 per maand in 1 ETF, automatisch', saxo: `${fmt(saxoAuto * 12)} per jaar (AutoInvest)`, tr: `${fmt(trSpaar * 12)} per jaar (spaarplan)` },
  { situatie: '€300 per maand in 3 ETF’s, automatisch', saxo: `${fmt(saxoAuto * 12)} per jaar (AutoInvest)`, tr: `${fmt(trSpaar * 36)} per jaar (spaarplan)` },
  { situatie: '€500 per maand in 1 ETF, zelf een order', saxo: `${fmt(transactiekost(saxo.fees, 500) * 12)} per jaar`, tr: `${fmt(transactiekost(tr.fees, 500) * 12)} per jaar` },
  { situatie: 'Eenmalig €10.000 in 1 ETF', saxo: fmt(transactiekost(saxo.fees, 10000)), tr: fmt(transactiekost(tr.fees, 10000)) },
  { situatie: 'Eenmalig €25.000 in 1 ETF', saxo: fmt(transactiekost(saxo.fees, 25000)), tr: fmt(transactiekost(tr.fees, 25000)) },
]

const faq = [
  {
    q: 'Is Trade Republic goedkoper dan Saxo?',
    a: 'Op orderkosten wel. Een order kost bij Trade Republic €1, een spaarplan niets. Bij Saxo kost een order 0,08% met minimum €2, en AutoInvest €2 per maand. Bij €10.000 in één keer betaal je bij Saxo €8, bij Trade Republic €1. De beurstaks is bij beide gelijk.',
  },
  {
    q: 'Houden Saxo en Trade Republic de Belgische taksen in?',
    a: 'Ja, allebei, op een Belgische rekening: beurstaks, roerende voorheffing en Reynderstaks. Voor de meerwaardebelasting verschilt het: Saxo houdt ze in, tenzij je kiest voor opt-out. Bij Trade Republic kies je zelf tussen opt-in (ingehouden) en opt-out (zelf aangeven).',
  },
  {
    q: 'Krijg ik bij Saxo ook 4% rente op mijn cash?',
    a: 'Die actie is van Trade Republic: 4% bruto voor nieuwe klanten, op maximaal €20.000 en tot 1 maart 2027. Na 30% roerende voorheffing is dat 2,80% netto. Daarna geldt de ECB-rente (2,75% bruto). Voor Saxo vonden we tegenstrijdige cijfers; kijk de rente na op de site van Saxo.',
  },
  {
    q: 'Moet ik Trade Republic melden bij de Nationale Bank?',
    a: 'Niet als je een nieuwe Belgische rekening hebt (sinds 15/09/2026). Heb je nog een oude Duitse rekening, dan wel, en dan geef je ook de taksen zelf aan. Een rekening bij het Belgische bijkantoor van Saxo meld je niet.',
  },
  {
    q: 'Wat betekent het dat Trade Republic zelf de tegenpartij is?',
    a: 'Sinds 2 juli 2026 voert Trade Republic je orders uit tegen een eigen marktmaker in plaats van op een gewone beurs (Curvo). Je betaalt €1, maar je ziet niet hoeveel de koers afwijkt van die op de beurs. Wil je zelf de beurs kiezen, dan betaal je €2 (Direct Price). Bij Saxo zie je het tarief per beurs.',
  },
  {
    q: 'Zijn Saxo en Trade Republic veilig?',
    a: 'Beide bewaren je effecten apart van hun eigen vermogen. Gaat de bank failliet, dan is cash beschermd tot €100.000 en zijn effecten gedekt tot €20.000. Cash in een geldmarktfonds bij Trade Republic valt niet onder de depositogarantie. Geen enkele bescherming dekt koersverliezen.',
  },
]

const bronnen: Bron[] = [
  { staaft: 'Trade Republic €1 Best Price / €2 Direct Price, spaarplannen gratis, inhouding TOB/RV/Reynders, meerwaardebelasting bij opt-in, wisselkosten bij vreemde munt', label: 'Curvo, Trade Republic kosten (18/09/2026)', href: BRON.trKosten },
  { staaft: 'Eigen marktmaker sinds 2/7/2026, overdracht €25 per lijn, bescherming', label: 'Curvo, Trade Republic review (3/11/2026)', href: BRON.trReview },
  { staaft: 'Belgisch bijkantoor sinds 15/09/2026, 30% roerende voorheffing, keuze opt-in/opt-out, NBB, geldmarktfonds niet gedekt', label: 'Test-Aankoop, Trade Republic België (15/09/2026; herlezen 1/12/2026)', href: BRON.trTestAankoop },
  { staaft: 'Nieuwe klanten 4% bruto (2,80% netto) tot €20.000 en tot 1 maart 2027, zelf te activeren in de app; anders de standaardrente', label: 'Test-Aankoop, Trade Republic en 4% rente (13/11/2026)', href: BRON.trActie },
  { staaft: 'ECB-depositorente 2,75% met ingang van 23 december 2026', label: 'Europese Centrale Bank (17/12/2026)', href: BRON.ecb },
  { staaft: 'Telefoon en chat 24/7 met medewerkers via de app; in België gestart in het Frans en Engels', label: 'FinInfo (15/04/2026)', href: BRON.trKlantendienst },
  { staaft: 'Saxo Bronze: aandelen en ETF’s Euronext 0,08% met minimum €2, VS 0,08% met minimum $1, exclusief beurstaks; gezamenlijke en bedrijfsrekening', label: 'Saxo België, "Tot 70% goedkoper" (herlezen 1/12/2026)', href: BRON.saxoTarieven },
  { staaft: 'AutoInvest: €2 per maand voor aankopen', label: 'Saxo België, AutoInvest (gelezen 23/11/2026)', href: BRON.saxoAutoInvest },
  { staaft: 'Wisselkoers middenkoers ± 0,25%, overdracht €75 per lijn, telefonische order €15', label: 'Saxo België, commissies en margeschema (gelezen 25/11/2026)', href: BRON.saxoSchema },
  { staaft: 'AutoInvest tot 10 ETF’s, opt-out meerwaardebelasting', label: 'Curvo, Saxo Bank review (24/11/2026)', href: BRON.saxoReview },
  { staaft: 'Saxo: itsme, gezamenlijke en bedrijfsrekening, geen kinderrekening', label: 'Curvo, DEGIRO vs Saxo (3/09/2026)', href: BRON.degiroVsSaxo },
  { staaft: 'Bescherming Saxo €20.000 effecten / €100.000 cash', label: 'Curvo, MeDirect vs Saxo (3/09/2026)', href: BRON.medirectVsSaxo },
]

export default function SaxoVsTradeRepublicPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd([{ label: 'Vergelijkingen', href: '/beste-broker-belgie' }, { label: 'Saxo vs Trade Republic' }])) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd({ headline: 'Saxo vs Trade Republic: kosten, rente en taksen voor Belgische beleggers', description: DESCRIPTION, url: URL, datePublished: NAGEKEKEN, dateModified: BIJGEWERKT })) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faq.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
      }) }} />

      <div className="section-container py-10">
        <BreadcrumbNav items={[{ label: 'Vergelijkingen', href: '/beste-broker-belgie' }, { label: 'Saxo vs Trade Republic' }]} />

        <header className="mb-8">
          <h1 className="font-display text-3xl md:text-4xl font-bold text-primary mb-3">
            Saxo vs Trade Republic: kosten, rente en taksen voor Belgische beleggers
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl mb-4">
            Beide hebben een Belgisch bijkantoor (Trade Republic sinds 15 september 2026) en houden de Belgische taksen in. Op kosten wint Trade
            Republic: €1 per order, gratis spaarplannen en rente op je cash. Saxo verschilt op andere punten: je opent met itsme, er is een
            gezamenlijke en een bedrijfsrekening, je kan een order telefonisch doorgeven, en de meerwaardebelasting wordt standaard ingehouden.
          </p>
          <LastUpdated date={BIJGEWERKT} label="Rente en klantendienst nagekeken" />
        </header>

        <section className="card mb-10 border-l-4 border-l-accent" aria-labelledby="kort">
          <h2 id="kort" className="font-display text-xl font-bold text-primary mb-3">In het kort</h2>
          <ul className="text-sm text-gray-700 space-y-2 list-disc pl-5">
            <li><strong>Kosten:</strong> Trade Republic €1 per order, spaarplan gratis; Saxo 0,08% met minimum €2, AutoInvest €2 per maand.</li>
            <li><strong>Cash:</strong> Trade Republic geeft nieuwe klanten 4% bruto (2,80% netto) op maximaal €20.000, tot 1 maart 2027.</li>
            <li><strong>Taksen:</strong> beide houden beurstaks, roerende voorheffing en Reynderstaks in. Meerwaardebelasting: Saxo houdt in (opt-out kan), bij Trade Republic kies je.</li>
            <li><strong>Uitvoering:</strong> voor €1 is Trade Republic zelf de tegenpartij van je order; zelf de beurs kiezen kost er €2.</li>
            <li><strong>Rekening:</strong> Saxo opent met itsme en heeft een gezamenlijke en bedrijfsrekening; Trade Republic heeft fracties maar geen itsme.</li>
          </ul>
          <RekeningOpenen brokers={[saxo, tr]} bron="saxo-vs-tr-kort" className="mt-5" />
        </section>

        <section className="card mb-10">
          <h2 className="font-display text-xl font-bold text-primary mb-4">Vergelijkingstabel Saxo en Trade Republic</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm table-fixed break-words hyphens-auto">
              <thead className="border-b border-gray-100">
                <tr>
                  <th scope="col" className="w-[34%] text-left py-3 pr-3 text-gray-600 font-semibold">Criterium</th>
                  <th scope="col" className="text-left py-3 px-2 font-semibold text-blue-700">Saxo</th>
                  <th scope="col" className="text-left py-3 pl-2 font-semibold text-red-700">Trade Republic</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {rows.map(({ label, saxo: vs, tr: vt }) => (
                  <tr key={label}>
                    <th scope="row" className="py-2.5 pr-3 text-left font-medium text-gray-700 align-top">{label}</th>
                    <td className="py-2.5 px-2 text-gray-600 align-top">{vs}</td>
                    <td className="py-2.5 pl-2 text-gray-600 align-top">{vt}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-gray-400 mt-3">Tarieven exclusief beurstaks. Bronnen onderaan deze pagina, nagekeken op 1 december 2026.</p>
          <RekeningOpenen brokers={[saxo, tr]} bron="saxo-vs-tr-tabel" className="mt-5" />
        </section>

        <section className="card mb-10" aria-labelledby="rekenvoorbeelden">
          <h2 id="rekenvoorbeelden" className="font-display text-xl font-bold text-primary mb-2">Wat betaal je in vijf gewone situaties?</h2>
          <p className="text-sm text-gray-600 mb-4">
            Makelaarsloon zonder beurstaks: die is bij beide gelijk (bv. 0,12% voor de meeste wereld-ETF’s). Wisselkosten en een
            eventueel koersverschil bij de uitvoering zitten er niet in.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm table-fixed break-words">
              <thead className="border-b border-gray-100">
                <tr>
                  <th scope="col" className="w-[40%] text-left py-3 pr-3 text-gray-600 font-semibold">Situatie</th>
                  <th scope="col" className="text-left py-3 px-2 font-semibold text-blue-700">Saxo</th>
                  <th scope="col" className="text-left py-3 pl-2 font-semibold text-red-700">Trade Republic</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {voorbeelden.map(({ situatie, saxo: vs, tr: vt }) => (
                  <tr key={situatie}>
                    <th scope="row" className="py-2.5 pr-3 text-left font-medium text-gray-700 align-top">{situatie}</th>
                    <td className="py-2.5 px-2 text-gray-600 align-top">{vs}</td>
                    <td className="py-2.5 pl-2 text-gray-600 align-top">{vt}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-gray-400 mt-3">
            Berekend uit onze brokerdata, nagekeken op 1 december 2026. Andere bedragen of meer brokers? Gebruik de{' '}
            <Link href="/tools/brokerkosten-calculator" className="text-accent hover:underline">brokerkosten-calculator</Link> of de rekenhulp op{' '}
            <Link href="/beste-etf-broker-belgie" className="text-accent hover:underline">beste ETF-broker</Link>.
          </p>
        </section>

        <div className="prose-custom max-w-3xl mb-10">
          <h2>Rente op cash: wat blijft er netto over?</h2>
          <p>
            Trade Republic geeft nieuwe klanten <strong>4% bruto</strong> op maximaal €20.000, tot 1 maart 2027. Daarboven, daarna en voor
            bestaande klanten geldt de ECB-rente: 2,75% sinds 23 december 2026. Er gaat 30% roerende voorheffing af vanaf de eerste euro:
            van 4% blijft 2,80% over, van 2,75% nog 1,93%. Op €10.000 is dat na de actie zo&apos;n €193 netto per jaar, zolang de rente niet
            wijzigt. Je moet de rente zelf activeren in de app. Een deel van je cash kan in een geldmarktfonds staan, en dat valt niet
            onder de depositogarantie. Meer in de <Link href="/reviews/trade-republic-belgie#rente">review van Trade Republic</Link>.
          </p>

          <h2>De prijs van €1: wie voert je order uit?</h2>
          <p>
            Sinds 2 juli 2026 is Trade Republic zelf de tegenpartij van je orders, via een eigen marktmaker (Curvo). De €1 is dus niet de
            enige kost: of de koers die je krijgt afwijkt van de koers op de beurs, zie je niet. Wil je dat niet, dan kies je bij Trade
            Republic zelf de beurs voor €2 (Direct Price). Bij Saxo betaal je een zichtbaar tarief per beurs, met minimum €2. Voor wie elke maand een klein bedrag belegt, weegt dat verschil weinig; voor wie grote
            bedragen in één keer koopt, speelt het meer mee.
          </p>

          <h2 id="meerwaardebelasting">Meerwaardebelasting: wat gebeurt er standaard?</h2>
          <p>
            Saxo houdt bij elke verkoop met meerwaarde 10% in. Blijft je meerwaarde over het hele jaar onder de vrijstelling van €10.000,
            dan recupereer je het te veel betaalde via je aangifte. Wil je dat niet voorschieten, dan kies je bij Saxo voor opt-out en geef
            je zelf aan. Bij Trade Republic kies je bij de Belgische rekening zelf tussen opt-in en opt-out. Uitleg per broker:{' '}
            <Link href="/broker-meerwaardebelasting-2026">welke broker regelt de meerwaardebelasting?</Link>
          </p>
          <KrososBlok bron="saxo-vs-trade-republic" />
          <EindejaarTip />

          <h2>Oude Duitse Trade Republic-rekening?</h2>
          <p>
            Opende je vóór 15 september 2026 een rekening, dan blijft die Duits tot je zelf overstapt. Op die rekening geef je alle taksen
            zelf aan en meld je ze bij de Nationale Bank. Zie <Link href="/belgie/buitenlandse-broker-nbb-aangifte">NBB-aangifte bij een buitenlandse broker</Link>.
          </p>

          <h2>Voor wie is welk verschil belangrijk?</h2>
          <ul>
            <li><strong>Je belegt kleine bedragen, automatisch:</strong> het gratis spaarplan van Trade Republic, met fracties, is het goedkoopst.</li>
            <li><strong>Je laat cash staan:</strong> bij Trade Republic loopt de actie van 4% (nieuwe klanten, maximaal €20.000) tot 1 maart 2027; daarna krijg je de ECB-rente.</li>
            <li><strong>Je opent samen of via een vennootschap:</strong> Saxo heeft een gezamenlijke en een bedrijfsrekening.</li>
            <li><strong>Je wil een medewerker spreken:</strong> bij Trade Republic bel of chat je via de app, dag en nacht. In België startte dat in het Frans en Engels; Nederlands volgde later.</li>
            <li><strong>Je wil later misschien overstappen:</strong> overzetten kost €25 per lijn bij Trade Republic en €75 bij Saxo.</li>
          </ul>
          <RekeningOpenen brokers={[saxo, tr]} bron="saxo-vs-tr-conclusie" className="my-6" />
          <p>
            Meer details: <Link href="/reviews/saxo-bank-belgie">review van Saxo</Link>,{' '}
            <Link href="/belgie/saxo-kosten">alle kosten van Saxo</Link>,{' '}
            <Link href="/reviews/trade-republic-belgie">review van Trade Republic</Link> en{' '}
            <Link href="/vergelijking/saxo-vs-degiro">Saxo vs DEGIRO</Link>. Kies je voor Saxo? Op{' '}
            <Link href="/belgie/saxo-rekening-openen">Saxo-rekening openen, stap voor stap</Link> lees je wat je nodig hebt.
            Dit is algemene informatie, geen persoonlijk advies.
          </p>
        </div>

        <section className="mb-10">
          <h2 className="font-display text-2xl font-bold text-primary mb-5">Veelgestelde vragen over Saxo en Trade Republic</h2>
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
