import type { Metadata } from 'next'
import Link from 'next/link'
import { brokers, transactiekost, type Broker } from '@/data/brokers'
import { BrokerComparisonTable } from '@/components/broker/BrokerComparisonTable'
import { BrokerCard } from '@/components/broker/BrokerCard'
import { BrokerSnelkeuze } from '@/components/broker/BrokerSnelkeuze'
import { EtfKostenTabel, maandelijkseEtfKost } from '@/components/broker/EtfKostenTabel'
import { LastUpdated } from '@/components/ui/LastUpdated'
import { BreadcrumbNav, breadcrumbJsonLd } from '@/components/layout/BreadcrumbNav'
import { Bronnen, articleJsonLd, type Bron } from '@/components/ui/Bronnen'
import { BookRecommendationBlock } from '@/components/book/BookRecommendationBlock'

const URL = 'https://www.bestebroker.be/beste-broker-belgie'
const TITLE = 'Beste broker België 2026: wat kost €100 per maand echt?'
const DESCRIPTION =
  'Kleine maandbedragen, één grote aankoop of nooit zelf aangifte doen: per situatie verschilt de goedkoopste broker. Zes brokers met bronnen, december 2026.'
const NAGEKEKEN = '2026-12-16'

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: URL,
    locale: 'nl_BE',
    type: 'article',
  },
  alternates: { canonical: URL },
}

// Volgorde = totaalscore uit /methodologie (berekend in brokers.ts), geen aanbeveling.
const opScore = [...brokers].sort((a, b) => b.rating - a.rating)
const metNaam = (id: string) => brokers.find(b => b.id === id)!

const eur = (n: number) =>
  new Intl.NumberFormat('nl-BE', { style: 'currency', currency: 'EUR', minimumFractionDigits: n % 1 === 0 ? 0 : 2, maximumFractionDigits: 2 }).format(n)

/** De drie laagste kosten volgens brokers.ts (bij gelijke kost: volgorde van de totaalscore). */
const laagste = (kost: (b: Broker) => number) =>
  [...opScore].sort((a, b) => kost(a) - kost(b)).slice(0, 3).map(b => ({ b, kost: kost(b) }))

// Per situatie: welke brokers voldoen, berekend uit src/data/brokers.ts (nooit met de hand ingevuld). Geen aanbeveling.
const situaties: { vraag: string; antwoord: string; letOp: string; link: { href: string; label: string } }[] = [
  {
    vraag: 'Je belegt elke maand €100 of €500 in één ETF',
    antwoord: laagste(b => maandelijkseEtfKost(b, 100).perMaand * 12).map(({ b, kost }) => `${b.name} ${eur(kost)}`).join(' · ') + ' per jaar',
    letOp: `${laagste(b => maandelijkseEtfKost(b, 500).perMaand).map(x => x.b.id).join() === laagste(b => maandelijkseEtfKost(b, 100).perMaand).map(x => x.b.id).join() ? 'Bij €500 per maand zijn het dezelfde drie. ' : ''}DEGIRO: enkel voor een ETF uit de kernselectie via Tradegate, anders €3 per order plus tot €2,50 per jaar per buitenlandse beurs. Trade Republic: via het gratis spaarplan. Bij Bolero en Keytrade stijgt de kost per order met het bedrag: ${eur(maandelijkseEtfKost(metNaam('bolero'), 500).perMaand)} en ${eur(maandelijkseEtfKost(metNaam('keytrade'), 500).perMaand)} per order van €500.`,
    link: { href: '/beste-etf-broker-belgie', label: 'Rekenhulp ETF-broker met beurstaks' },
  },
  {
    vraag: 'Je koopt in één keer voor €5.000',
    antwoord: laagste(b => transactiekost(b.fees, 5000)).map(({ b, kost }) => `${b.name} ${eur(kost)}`).join(' · ') + ' per order',
    letOp: 'De beurstaks komt er bij elke broker bovenop: €6 (0,12%) of €66 (1,32% voor een in België geregistreerde ETF zoals VWCE).',
    link: { href: '/belgie/tob-uitleg', label: 'Beurstaks (TOB) uitgelegd' },
  },
  {
    vraag: 'Je wil elke maand automatisch beleggen',
    antwoord: opScore.filter(b => b.features.savingsPlan || b.features.autoInvest).map(b => b.name).join(' · '),
    letOp: 'Trade Republic koopt ook fracties, zodat je hele bedrag belegd wordt. Bij Bolero gaat het enkel in hele stuks; Saxo AutoInvest kost €2 per maand.',
    link: { href: '/reviews/trade-republic-belgie', label: 'Trade Republic België review' },
  },
  {
    vraag: 'Je wil zelf geen beleggingen aangeven',
    antwoord: opScore
      .filter(b => b.taxes.tob && b.taxes.dividendTax && b.taxes.reynders && b.taxes.capitalGainsTax && !b.nbbRegistrationRequired)
      .map(b => b.name)
      .join(' · '),
    letOp: 'Wie de meerwaardebelasting laat inhouden, moet de vrijstelling van €10.000 wel zelf terugvragen via de aangifte. Trade Republic houdt ze enkel in als je ervoor kiest. Bij DEGIRO geef je alles behalve de beurstaks zelf aan en meld je de rekening bij de Nationale Bank.',
    link: { href: '/broker-meerwaardebelasting-2026', label: 'Meerwaardebelasting per broker' },
  },
]

const BRON = {
  saxoAutoInvest: 'https://www.home.saxo/nl-be/products/autoinvest',
  saxoReview: 'https://curvo.eu/nl/artikel/saxo-bank-review',
  boleroTarieven: 'https://www.bolero.be/uploads/media/667ecf0aabd9a/101-tarieven-nl.pdf',
  boleroReview: 'https://curvo.eu/nl/artikel/bolero-review',
  medirectReview: 'https://curvo.eu/nl/artikel/medirect-review',
  medirectAandelen: 'https://www.test-aankoop.be/invest/beleggen/aandelen/artikels/2026/06/medirect-verlaagt-transactiekosten-aandelen',
  degiroReview: 'https://curvo.eu/nl/artikel/degiro-review',
  trReview: 'https://curvo.eu/nl/artikel/trade-republic-review',
  trTestAankoop: 'https://www.test-aankoop.be/invest/beleggen/etf/artikels/2026/09/trade-republic-belgie-beoordeling-kosten-fiscaliteit-beleggingen',
  spaarplannen: 'https://curvo.eu/article/best-etf-savings-plan-belgium',
  besteEtf: 'https://curvo.eu/article/best-broker-belgium-etf',
  degiroTarieven: 'https://www.degiro.nl/tarieven',
  trReviewEn: 'https://curvo.eu/article/trade-republic-review',
  keytradeKosten: 'https://brokerchooser.com/nl/broker-reviews/keytrade-bank-review/keytrade-bank-fees',
  keytradeTrading: 'https://www.keytradebank.be/en/investing/trading',
  taVergelijking: 'https://www.test-aankoop.be/geld/beleggen/nieuws/beleggen-etf-belfius-ing-kosten-vergelijking',
  taMakelaars: 'https://www.test-aankoop.be/invest/beleggen/aandelen/news/makelaar-kosten-vergelijking',
  mwbBolero: 'https://www.bolero.be/nl/lp/meerwaardebelasting/bronheffing-en-opt-out',
  mwbBelfius: 'https://www.belfius.be/retail/nl/producten/sparen-beleggen/info-publicaties/meerwaardebelasting/index.aspx',
  lightyear: 'https://curvo.eu/article/lightyear-review',
  tobVfb: 'https://www.vfb.be/tob-of-taks-op-beursoperaties-of-beurstaks',
  degiroKostenEtf: 'https://curvo.eu/nl/artikel/degiro-kosten-etf',
  keytradeTarieven: 'https://keytradebank.be/en/new-trading-tariffs-2025',
  keytradeReview: 'https://curvo.eu/nl/artikel/keytrade-review',
  tob: 'https://curvo.eu/nl/artikel/hoe-je-de-beurstaks-van-een-etf-berekent',
}

const bronnen: Bron[] = [
  { staaft: 'Kost per ETF-order van €1.000: Saxo €2, Trade Republic €1, DEGIRO €1, MeDirect €0, Bolero €5, Keytrade €5,95', label: 'Curvo, best brokers in Belgium for ETFs (24/11/2026)', href: BRON.besteEtf },
  { staaft: 'Kost per jaar van een maandelijks plan van €100 en €500: Trade Republic €0, Saxo €24, Bolero €30 en €60; ING €1,20 en €6, Belfius €12', label: 'Test-Aankoop, Belfius en ING verlagen hun ETF-kosten (11/12/2026)', href: BRON.taVergelijking },
  { staaft: 'Geen bewaarloon vermeld bij de zes brokers in deze vergelijking (wel bij o.a. BNP Paribas Fortis en Deutsche Bank)', label: 'Test-Aankoop, vergelijking van 19 brokers (4/9/2026)', href: BRON.taMakelaars },
  { staaft: 'DEGIRO: kernselectie €0 + €1 via Tradegate, andere ETF’s €2 + €1; aansluitingskosten 0,25% met een maximum van €2,50 per beurs per jaar (niet voor Euronext Amsterdam en Brussel); geen bewaarloon', label: 'DEGIRO, tarieven (gelezen 16/12/2026)', href: BRON.degiroTarieven },
  { staaft: 'DEGIRO leent effecten enkel uit na je uitdrukkelijke aanmelding', label: 'DEGIRO, helpdesk Securities Lending (gelezen 30/12/2026)', href: 'https://www.degiro.nl/helpdesk/securities-lending/leent-degiro-mijn-effecten-standaard-uit' },
  { staaft: 'DEGIRO: geen aansluitingskosten op Tradegate voor de kernselectie; €2 + €1 behandelingskosten buiten de kernselectie', label: 'Curvo, DEGIRO-kosten voor ETF’s (22/10/2026)', href: BRON.degiroKostenEtf },
  { staaft: 'Transactiekosten Saxo (0,08%, minimum €2) en securities lending', label: 'Curvo, Saxo review', href: BRON.saxoReview },
  { staaft: 'AutoInvest Saxo (€2 per maand)', label: 'Saxo, AutoInvest', href: BRON.saxoAutoInvest },
  { staaft: 'Staffel Bolero (€2,50 tot €250, €5 tot €1.000, €7,50 tot €2.500, €15 per €10.000)', label: 'Bolero, tarievenlijst S101 (gelezen 16/12/2026)', href: BRON.boleroTarieven },
  { staaft: 'Taksen, spaarplan en bescherming Bolero', label: 'Curvo, Bolero review (08/10/2026)', href: BRON.boleroReview },
  { staaft: 'MeDirect: geen makelaarsloon op ETF’s, taksen ingehouden', label: 'Curvo, MeDirect review (03/09/2026)', href: BRON.medirectReview },
  { staaft: 'MeDirect: aandelen minimum €2,50 sinds 1/7/2026', label: 'Test-Aankoop (06/2026)', href: BRON.medirectAandelen },
  { staaft: 'DEGIRO: €1 kernselectie, €3 andere ETF’s, TOB ingehouden, rest zelf, NBB-melding', label: 'Curvo, DEGIRO review (03/09/2026)', href: BRON.degiroReview },
  { staaft: 'Trade Republic: Belgisch bijkantoor sinds 15/09/2026, taksen ingehouden', label: 'Test-Aankoop (15/09/2026)', href: BRON.trTestAankoop },
  { staaft: 'Trade Republic: €1 per order', label: 'Curvo, Trade Republic review (18/09/2026)', href: BRON.trReview },
  { staaft: 'Trade Republic leent je effecten niet uit; spaarplan zonder transactiekost, in fracties; €2 als je zelf de beurs kiest', label: 'Curvo, Trade Republic review (3/11/2026)', href: BRON.trReviewEn },
  { staaft: 'Spaarplannen Saxo, Trade Republic (kosteloos, fracties) en Bolero (enkel hele stuks)', label: 'Curvo, beste ETF-spaarplan België (22/10/2026)', href: BRON.spaarplannen },
  { staaft: 'Staffel Keytrade (€2,45 / €5,95 / €14,95, +€7,50 per €10.000)', label: 'Keytrade Bank, tarieven 2025', href: BRON.keytradeTarieven },
  { staaft: 'Zelfde staffel Keytrade nog van kracht; geen bewaarloon voor particulieren', label: 'BrokerChooser, kosten Keytrade Bank (10/12/2026)', href: BRON.keytradeKosten },
  { staaft: 'Keytrade: vanaf €2,45 per order tot €250 op Euronext Brussel, Parijs en Amsterdam; geen uitlenen van effecten', label: 'Keytrade Bank, trading (gelezen 16/12/2026)', href: BRON.keytradeTrading },
  { staaft: 'Keytrade: taksen, bescherming FGDR', label: 'Curvo, Keytrade review', href: BRON.keytradeReview },
  { staaft: 'TOB-tarieven ETF’s (0,12% / 1,32% / 0,35%) en maxima; VWCE in België geregistreerd', label: 'Curvo, beurstaks ETF (08/10/2026)', href: BRON.tob },
  { staaft: 'Lightyear houdt geen TOB, roerende voorheffing of meerwaardebelasting in; NBB-melding nodig', label: 'Curvo, Lightyear review (3/11/2026)', href: BRON.lightyear },
  { staaft: 'Beurstaks: 0,12% (max. €1.300), 0,35% (max. €1.600), 1,32% (max. €4.000) per transactie', label: 'Vlaamse Federatie van Beleggers, beurstaks (gelezen 16/12/2026)', href: BRON.tobVfb },
  { staaft: 'Meerwaardebelasting: vast tarief 10%, vrijstelling €10.000 per persoon in 2026, jaarlijks geïndexeerd; de bank houdt in zonder rekening te houden met de vrijstelling of minderwaarden', label: 'Belfius, meerwaardebelasting (update 15/06/2026, gelezen 16/12/2026)', href: BRON.mwbBelfius },
  { staaft: 'Bolero houdt 10% in bij verkoop, zonder vrijstelling of minderwaarden; teveel betaald komt terug via de aangifte; bij opt-out geeft Bolero je keuze en je meerwaarden door aan de fiscus', label: 'Bolero, bronheffing en opt-out (gelezen 16/12/2026)', href: BRON.mwbBolero },
]

const faq = [
  {
    q: 'Welke broker is de beste in België?',
    a: 'Er is geen broker die voor iedereen de beste is. Drie dingen maken het verschil: hoeveel je per keer belegt (dat bepaalt de kost per order), of je een automatisch spaarplan wil, en of de broker alle Belgische taksen voor je inhoudt. Op deze pagina zie je per broker wat €100 of €500 per maand kost en welke taksen je zelf moet aangeven. Onze totaalscore en de weging staan op /methodologie. Dit is algemene informatie, geen persoonlijk advies.',
  },
  {
    q: 'Wat kost €100 per maand beleggen in een ETF?',
    a: `Aan transactiekosten per jaar: ${opScore.map(b => `${b.name} €${(maandelijkseEtfKost(b, 100).perMaand * 12).toFixed(2).replace('.', ',')}`).join(', ')}. Bij DEGIRO geldt dat voor een ETF uit de kernselectie. Daarbovenop betaal je bij elke broker dezelfde beurstaks (TOB): 0,12% voor een ETF die niet in België geregistreerd is, 1,32% voor een in België geregistreerde kapitaliserende ETF zoals VWCE.`,
  },
  {
    q: 'Welke brokers houden alle Belgische taksen in?',
    a: 'Saxo, Bolero, MeDirect en Keytrade houden de TOB, de roerende voorheffing, de Reynderstaks en de meerwaardebelasting in (die laatste kan je uitzetten). Trade Republic doet dat op de Belgische rekening, de meerwaardebelasting enkel als je ervoor kiest. DEGIRO houdt alleen de TOB in: de rest geef je zelf aan, en je meldt de rekening bij de Nationale Bank.',
  },
  {
    q: 'Moet ik meerwaardebelasting betalen in België?',
    a: 'Sinds 1 januari 2026 betaal je 10% op meerwaarden op financiële activa boven een vrijstelling van €10.000 per persoon (bedrag 2026, elk jaar geïndexeerd). Let op: de broker past die vrijstelling niet toe. Laat je de belasting inhouden, dan gaat er bij verkoop 10% van de volledige meerwaarde af en vraag je het teveel terug via je aangifte. Kies je voor opt-out, dan houdt de broker niets in en geef je alles zelf aan. Bij Trade Republic gebeurt de inhouding enkel als je ervoor kiest; bij DEGIRO geef je ze altijd zelf aan.',
  },
  {
    q: 'Hoe veilig is mijn geld bij een broker?',
    a: 'Je effecten blijven jouw eigendom en worden apart bewaard. Gaat een broker failliet, dan dekt het garantiestelsel van het land van de broker effecten tot €20.000 en cash tot €100.000 (bij Keytrade via het Franse fonds: effecten tot €70.000). Die bescherming dekt geen koersverliezen.',
  },
  {
    q: 'Waarom staat Interactive Brokers of Lightyear niet in deze vergelijking?',
    a: 'We vergelijken voorlopig zes brokers die we volledig hebben nagekeken. Lightyear houdt bijvoorbeeld geen TOB in en vraagt een NBB-melding; die gegevens moeten we nog op dezelfde manier controleren voor we ze naast de andere zetten. Platformen die vooral CFD’s aanbieden, nemen we niet op.',
  },
]

const ja = <span className="text-green-700 font-semibold">ja</span>
const zelf = <span className="text-orange-600 font-semibold">zelf</span>

export default function BesteBrokerPage() {
  const jsonLd = [
    articleJsonLd({ headline: TITLE, description: DESCRIPTION, url: URL, dateModified: NAGEKEKEN }),
    breadcrumbJsonLd([{ label: 'Beste broker België', href: '/beste-broker-belgie' }]),
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faq.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    },
  ]
  const medirect = metNaam('medirect')
  const tr = metNaam('trade-republic')

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <div className="section-container py-10">
        <BreadcrumbNav items={[{ label: 'Beste broker België' }]} />

        <header className="mb-8">
          <h1 className="font-display text-3xl md:text-4xl font-bold text-primary mb-3">
            Beste broker in België 2026: zes brokers vergeleken op kosten en taksen
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl mb-4">
            Wat betaal je echt per jaar, welke taksen houdt de broker voor je in, en wat moet je zelf aangeven? We zetten
            Saxo, Bolero, MeDirect, Keytrade, DEGIRO en Trade Republic naast elkaar, telkens met bron.
          </p>
          <LastUpdated date={NAGEKEKEN} />
        </header>

        {/* Kort antwoord */}
        <section className="card mb-10 max-w-3xl" aria-labelledby="kort">
          <h2 id="kort" className="font-display text-xl font-bold text-primary mb-3">Kort antwoord</h2>
          <p className="text-gray-700 mb-3">
            Er is geen broker die voor iedereen de beste is. Drie vragen bepalen het meest wat je betaalt en hoeveel werk je hebt:
          </p>
          <ol className="list-decimal pl-5 space-y-2 text-gray-700">
            <li>
              <strong>Hoeveel beleg je per keer?</strong> Bij kleine bedragen weegt een minimumkost per order zwaar. Bij{' '}
              {medirect.name} kost een ETF-order €0, bij {tr.name} €1 (een spaarplan €0). Bolero en Keytrade werken met een staffel.{' '}
              <a href="#kosten" className="text-accent hover:underline">Zie de kosten per jaar</a>.
            </li>
            <li>
              <strong>Wil je automatisch elke maand beleggen?</strong> Saxo (AutoInvest, €2 per maand) en Trade Republic
              (spaarplan, ook in fracties) kopen automatisch. Bij Bolero kan het enkel in hele stuks. MeDirect, Keytrade en
              DEGIRO hebben geen ETF-spaarplan.
            </li>
            <li>
              <strong>Wil je zelf geen belastingaangifte doen voor je beleggingen?</strong> Bij vijf van de zes kan je alles
              laten inhouden, al moet je de vrijstelling op de meerwaardebelasting dan zelf terugvragen in je aangifte.
              Bij DEGIRO geef je de meerwaardebelasting, de Reynderstaks en de buitenlandse dividenden zelf aan.{' '}
              <a href="#taksen" className="text-accent hover:underline">Zie wie wat inhoudt</a>.
            </li>
          </ol>
          <p className="text-sm text-gray-500 mt-4">
            Totaalscore volgens onze <Link href="/methodologie" className="text-accent hover:underline">methodologie</Link>:{' '}
            {opScore.map((b, i) => (
              <span key={b.id}>
                {b.name} {b.rating.toFixed(1).replace('.', ',')}{i < opScore.length - 1 ? ' · ' : ''}
              </span>
            ))}
            . De score volgt uit vaste wegingen, niet uit een samenwerking. Geen persoonlijk advies.
          </p>
        </section>

        {/* Knoppen in de eerste schermen: volgorde = totaalscore, zelfde knop voor elke broker */}
        <section className="mb-10 max-w-3xl" aria-labelledby="snelkeuze">
          <h2 id="snelkeuze" className="font-display text-xl font-bold text-primary mb-1">De zes brokers op een rij</h2>
          <p className="text-sm text-gray-600 mb-3">Volgorde = onze totaalscore, niet onze samenwerkingen. Kosten zonder beurstaks.</p>
          <BrokerSnelkeuze brokers={opScore} bron="beste-broker-boven" />
        </section>

        {/* Per situatie */}
        <section className="mb-10 max-w-3xl" aria-labelledby="situatie">
          <h2 id="situatie" className="font-display text-2xl font-bold text-primary mb-2">Welke broker past bij welke situatie?</h2>
          <p className="text-gray-600 mb-4">
            De goedkoopste broker hangt af van hoe je belegt. Per situatie de brokers die er volgens de tarieven het best
            uitkomen, met wat je moet weten. Berekend uit dezelfde tarieven als de tabellen hieronder; geen persoonlijk advies.
          </p>
          <div className="space-y-3">
            {situaties.map(s => (
              <div key={s.vraag} className="card">
                <h3 className="font-semibold text-primary">{s.vraag}</h3>
                <p className="text-gray-800 mt-1 tabular-nums">{s.antwoord}</p>
                <p className="text-sm text-gray-500 mt-1">{s.letOp}</p>
                <Link href={s.link.href} className="text-sm text-accent hover:underline mt-1 inline-block">{s.link.label}</Link>
              </div>
            ))}
          </div>
        </section>

        {/* Kosten */}
        <section className="mb-10" aria-labelledby="kosten">
          <h2 id="kosten" className="font-display text-2xl font-bold text-primary mb-2">Wat kost beleggen per jaar bij elke broker?</h2>
          <p className="text-gray-600 max-w-3xl mb-4">
            Transactiekosten voor één ETF-aankoop per maand, berekend met de tarieven die we in december 2026 nakeken. We nemen telkens de
            goedkoopste manier bij die broker (losse order, spaarplan of AutoInvest). Geen enkele van de zes rekent
            bewaarloon op ETF’s.
          </p>
          <EtfKostenTabel brokers={opScore} maandbedragen={[100, 500]} eenmalig={5000} id="kostentabel" />
          <p className="text-sm text-gray-600 mt-3 max-w-3xl">
            <strong>Nieuw in december 2026:</strong> ook bij een bank werd een ETF-plan veel goedkoper. Met €100 per maand kost
            het automatische plan €1,20 per jaar bij ING Self Invest en €12 bij Belfius ReBel (Test-Aankoop, 11/12/2026). Wat er
            nog bijkomt, lees je bij{' '}
            <Link href="/beste-etf-broker-belgie#banken" className="text-accent hover:underline">ING en Belfius naast de brokers</Link>.
          </p>
          <p className="text-sm text-gray-500 mt-3 max-w-3xl">
            Niet inbegrepen, want gelijk bij elke broker: de beurstaks (TOB), 0,12% per aankoop of verkoop voor een ETF die niet in België geregistreerd is (max.
            €1.300), 1,32% voor een in België geregistreerde kapitaliserende ETF zoals VWCE. Wisselkosten tellen enkel bij effecten in vreemde munt. Bereken je eigen bedrag met de{' '}
            <Link href="/tools/brokerkosten-calculator" className="text-accent hover:underline">kostencalculator</Link>.
          </p>
        </section>

        {/* Taksen */}
        <section className="mb-10" aria-labelledby="taksen">
          <h2 id="taksen" className="font-display text-2xl font-bold text-primary mb-2">Welke broker houdt welke Belgische taks in?</h2>
          <p className="text-gray-600 max-w-3xl mb-4">
            &quot;Ja&quot; betekent dat de broker de taks inhoudt en doorstort. &quot;Zelf&quot; betekent dat je ze in je
            belastingaangifte zet.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-xs sm:text-sm">
              <caption className="sr-only">Inhouding van Belgische taksen per broker</caption>
              <thead className="text-left border-b border-gray-200">
                <tr>
                  <th scope="col" className="py-3 pr-3 font-semibold text-gray-700">Broker</th>
                  <th scope="col" className="py-3 px-1 sm:px-2 font-semibold text-gray-700"><span className="sm:hidden">TOB</span><span className="hidden sm:inline">Beurstaks (TOB)</span></th>
                  <th scope="col" className="py-3 px-1 sm:px-2 font-semibold text-gray-700"><abbr title="Roerende voorheffing" className="sm:hidden no-underline">RV</abbr><span className="hidden sm:inline">Roerende voorheffing</span></th>
                  <th scope="col" className="py-3 px-1 sm:px-2 font-semibold text-gray-700"><span className="sm:hidden">Reyn&shy;ders</span><span className="hidden sm:inline">Reynderstaks</span></th>
                  <th scope="col" className="py-3 px-1 sm:px-2 font-semibold text-gray-700"><span className="sm:hidden">Meer&shy;waarde</span><span className="hidden sm:inline">Meerwaardebelasting</span></th>
                  <th scope="col" className="py-3 pl-1 sm:pl-2 font-semibold text-gray-700"><span className="sm:hidden">NBB</span><span className="hidden sm:inline">Melden bij NBB</span></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {opScore.map(b => (
                  <tr key={b.id}>
                    <th scope="row" className="py-2.5 pr-1 sm:pr-3 text-left font-medium text-primary">{b.name}</th>
                    <td className="py-2.5 px-1 sm:px-2">{b.taxes.tob ? ja : zelf}</td>
                    <td className="py-2.5 px-1 sm:px-2">{b.taxes.dividendTax ? ja : zelf}</td>
                    <td className="py-2.5 px-1 sm:px-2">{b.taxes.reynders ? ja : zelf}</td>
                    <td className="py-2.5 px-1 sm:px-2">
                      {b.taxes.capitalGainsTax ? ja : zelf}
                      {b.id === 'trade-republic' && <span className="block text-xs text-gray-500">als je ervoor kiest</span>}
                      {b.taxes.capitalGainsTax && b.id !== 'trade-republic' && <span className="block text-xs text-gray-500">opt-out mogelijk</span>}
                    </td>
                    <td className="py-2.5 pl-1 sm:pl-2">{b.nbbRegistrationRequired ? <span className="text-orange-600 font-semibold">ja</span> : 'nee'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-gray-500 mt-3 max-w-3xl">
            Bij inhouding van de meerwaardebelasting past geen enkele broker de vrijstelling van €10.000 toe: die vraag je terug
            via je aangifte. Trade Republic: dit geldt voor de Belgische rekening (sinds 15/09/2026). Een oude Duitse rekening houdt niets in.
            Meer uitleg: <Link href="/belgie/tob-uitleg" className="text-accent hover:underline">TOB uitgelegd</Link> ·{' '}
            <Link href="/broker-meerwaardebelasting-2026" className="text-accent hover:underline">meerwaardebelasting per broker</Link> ·{' '}
            <Link href="/belgie/buitenlandse-broker-nbb-aangifte" className="text-accent hover:underline">NBB-melding</Link>.
          </p>
        </section>

        {/* Veiligheid */}
        <section className="mb-10 prose-custom max-w-3xl" aria-labelledby="veiligheid">
          <h2 id="veiligheid">Hoe veilig zijn je beleggingen bij deze brokers?</h2>
          <p>
            Bij alle zes blijven je effecten jouw eigendom en worden ze gescheiden van het geld van de broker bewaard. Gaat een
            broker failliet, dan dekt het garantiestelsel van het land van de broker effecten tot €20.000 en cash tot €100.000. Bij
            Keytrade loopt dat via het Franse fonds FGDR, dat effecten tot €70.000 dekt. Bescherming dekt nooit koersverlies.
          </p>
          <p>
            Verschillen zitten in het toezicht en het uitlenen van effecten (securities lending). Bolero, MeDirect en Keytrade
            lenen je effecten niet uit. Bij Saxo en DEGIRO gebeurt het enkel als je er zelf voor kiest. Trade Republic doet het niet, volgens Curvo (3/11/2026). Hoe we toezicht en publieke sancties in de veiligheidsscore verwerken, lees je op{' '}
            <Link href="/methodologie" className="text-accent hover:underline">onze methodologie</Link>.
          </p>
        </section>

        {/* Table */}
        <section className="mb-10">
          <h2 className="font-display text-2xl font-bold text-primary mb-4">Alle brokers in één tabel</h2>
          <BrokerComparisonTable brokers={brokers} />
        </section>

        {/* Per-broker cards */}
        <section className="mb-10">
          <h2 className="font-display text-2xl font-bold text-primary mb-2">Elke broker van dichtbij</h2>
          <p className="text-sm text-gray-500 mb-6">Gerangschikt op totaalscore volgens de methodologie.</p>
          <div className="space-y-6">
            {opScore.map(broker => (
              <BrokerCard key={broker.id} broker={broker} source="beste-broker-page" />
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section className="mb-10 prose-custom max-w-3xl" aria-labelledby="faq">
          <h2 id="faq">Veelgestelde vragen over brokers in België</h2>
          {faq.map(f => (
            <div key={f.q}>
              <h3>{f.q}</h3>
              <p>{f.a.replace('/methodologie', 'onze methodologiepagina')}</p>
            </div>
          ))}
          <p>
            Twijfel je tussen twee brokers? Lees{' '}
            <Link href="/vergelijking/bolero-vs-saxo" className="text-accent hover:underline">Bolero vs Saxo</Link>,{' '}
            <Link href="/vergelijking/saxo-vs-medirect" className="text-accent hover:underline">Saxo vs MeDirect</Link>,{' '}
            <Link href="/vergelijking/saxo-vs-keytrade" className="text-accent hover:underline">Saxo vs Keytrade</Link>,{' '}
            <Link href="/vergelijking/mexem-vs-saxo" className="text-accent hover:underline">Mexem vs Saxo</Link> of{' '}
            <Link href="/vergelijking/degiro-vs-bolero" className="text-accent hover:underline">DEGIRO vs Bolero</Link>.
            Liever iemand anders laten beleggen? Zie{' '}
            <Link href="/vergelijking/curvo-vs-brokers" className="text-accent hover:underline">Curvo vs brokers</Link> en{' '}
            <Link href="/vergelijking/easyvest-vs-brokers" className="text-accent hover:underline">Easyvest vs brokers</Link>.
          </p>
        </section>

        <Bronnen bronnen={bronnen} nagekeken={NAGEKEKEN} datumPerBron />

        {/* Internal links */}
        <nav aria-label="Verder lezen" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-10">
          {[
            { href: '/beste-etf-broker-belgie', label: 'ETF-broker vergelijken', sub: 'Spaarplannen en kosten per maand' },
            { href: '/goedkoopste-broker-belgie', label: 'Goedkoopste broker', sub: 'Kosten per order naast elkaar' },
            { href: '/broker-meerwaardebelasting-2026', label: 'Meerwaardebelasting 2026', sub: 'Welke broker houdt ze in?' },
            { href: '/tools/brokerkosten-calculator', label: 'Kostencalculator', sub: 'Reken je eigen bedrag na' },
            { href: '/tools/welke-broker-past-bij-mij', label: 'Welke broker past bij mij?', sub: 'Vier vragen over hoe je belegt' },
            { href: '/belgie/tob-uitleg', label: 'TOB uitgelegd', sub: 'Wat is de taks op beursverrichtingen?' },
          ].map(({ href, label, sub }) => (
            <Link key={href} href={href} className="card hover:shadow-md transition-shadow group">
              <p className="font-semibold text-primary group-hover:text-accent transition-colors">{label}</p>
              <p className="text-sm text-gray-500 mt-0.5">{sub}</p>
            </Link>
          ))}
        </nav>

        <BookRecommendationBlock bookIds={['hangmatbelegger', 'psychologie-geld-nl']} />
      </div>
    </>
  )
}
