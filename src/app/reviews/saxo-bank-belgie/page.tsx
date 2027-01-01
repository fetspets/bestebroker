import type { Metadata } from 'next'
import Link from 'next/link'
import { getBrokerById, transactiekost } from '@/data/brokers'
import { BrokerCard } from '@/components/broker/BrokerCard'
import { LastUpdated } from '@/components/ui/LastUpdated'
import { BreadcrumbNav, breadcrumbJsonLd } from '@/components/layout/BreadcrumbNav'
import { BookRecommendationBlock } from '@/components/book/BookRecommendationBlock'
import { goLink } from '@/lib/affiliateLinks'
import { AffiliateLabel } from '@/components/ui/AffiliateLabel'
import { RekeningOpenen } from '@/components/broker/RekeningOpenen'
import { ScoreBreakdown } from '@/components/broker/ScoreBreakdown'
import { Bronnen, type Bron } from '@/components/ui/Bronnen'
import { EtfKostenTabel } from '@/components/broker/EtfKostenTabel'
import { KrososBlok } from '@/components/partners/KrososBlok'

const broker = getBrokerById('saxo')!
const bolero = getBrokerById('bolero')!
const vergelijk = ['saxo', 'bolero', 'medirect'].map(id => getBrokerById(id)!)

const NAGEKEKEN = '2026-12-26'
const URL = 'https://www.bestebroker.be/reviews/saxo-bank-belgie'
const TITLE = 'Saxo Bank review België: let op deze ene inhouding'
const DESCRIPTION =
  'Saxo nagekeken op 26/12: wat een ETF-order echt kost, wat klanten zeggen en tot wanneer je de inhouding van de meerwaardebelasting kan uitzetten.'

const BRON = {
  tarieven: 'https://www.home.saxo/nl-be/rates-and-conditions/commissions-charges-and-margin-schedule',
  autoinvest: 'https://www.home.saxo/nl-be/products/autoinvest',
  curvo: 'https://curvo.eu/nl/artikel/saxo-bank-review',
  curvoVsDegiro: 'https://curvo.eu/nl/artikel/degiro-vs-saxo',
  boete: 'https://www.fintechfutures.com/regulatory-actions/saxo-bank-fined-by-danish-fsa',
  niveaus: 'https://www.home.saxo/nl-be/accounts/account-levels',
  optout: 'https://www.help.saxo/hc/nl-be/articles/36192904266525-Meerwaardebelasting-en-opt-out-hoe-maak-ik-een-keuze',
  mwbHelp: 'https://www.help.saxo/hc/nl-be/articles/28777959799965-Meerwaardebelasting-alle-informatie-op-een-rij',
  overOns: 'https://www.home.saxo/nl-be/about-us',
  overname: 'https://www.jsafrasarasin.com/content/dam/jsafrasarasin/company/media/document/Media%20release%2002032026%20EN.pdf.coredownload.inline.pdf',
  trustpilot: 'https://www.trustpilot.com/review/home.saxo/location/saxo-belgium',
  contact: 'https://www.help.saxo/hc/nl-be/articles/10131210274461-E-mail-Support-ticket-aanmaken',
  platformen: 'https://www.help.saxo/hc/en-us/articles/360051785152-Our-trading-platforms',
  tob: 'https://curvo.eu/nl/artikel/hoe-je-de-beurstaks-van-een-etf-berekent',
}

const bronnen: Bron[] = [
  { staaft: 'Wisselkoerskost middenkoers ± 0,25%; uitgaande transfer effecten €75 per lijn; manuele order via telefoon €15; Belgisch bijkantoor van Saxo Bank A/S, toezicht DFSA, FSMA en NBB', label: 'Saxo België, commissies, kosten en margeschema (gelezen 25/11/2026)', href: BRON.tarieven },
  { staaft: 'Bronze 0,08% (min. €2, VS min. $1), Silver vanaf €200.000, Gold vanaf €1.000.000; geen bewaarloon, geen inactiviteitskost; rente op cash enkel vermeld bij Gold', label: 'Saxo België, rekeningniveaus (gelezen 26/12/2026)', href: BRON.niveaus },
  { staaft: 'AutoInvest €2 per maand', label: 'Saxo België, AutoInvest (gelezen 23/11/2026)', href: BRON.autoinvest },
  { staaft: 'Opt-out: waar je ze aanvraagt, deadline 31 december 2026 voor 2027, keuze per rekening, gezamenlijke rekening, wat Saxo aan de fiscus doorgeeft', label: 'Saxo België, opt-in en opt-out (bijgewerkt 11/12/2026, gelezen 31/12/2026)', href: BRON.optout },
  { staaft: 'Standaard inhouding van 10%; vrijstelling €10.000 per persoon, overdraagbaar met €1.000 per jaar tot €15.000; geen taks op verlies; reservering tot 10% van de verkoopwaarde; keuze loopt door', label: 'Saxo België, meerwaardebelasting (bijgewerkt 11/12/2026, gelezen 31/12/2026)', href: BRON.mwbHelp },
  { staaft: 'Aandelen en ETF’s 0,08% (min. €2, Bronze); €1.000 IWDA = €2; AutoInvest op de 5de van de maand, geen minimumbedrag, tot 10 ETF’s, geen fracties; terugbetaling meerwaardebelasting kan tot 2,5 jaar duren; geen rente op cash voor Bronze en Silver; overdracht €75 per lijn; TOB, roerende voorheffing en Reynderstaks ingehouden; geen NBB-melding; itsme; gezamenlijke en bedrijfsrekening, geen kinderrekening; uitlenen opt-in; bescherming €20.000/€100.000', label: 'Curvo, Saxo review (24/11/2026, herlezen 26/12/2026)', href: BRON.curvo },
  { staaft: 'Verkoop van een ETF: ook 0,08% met minimum €2', label: 'Curvo, DEGIRO vs Saxo (03/09/2026)', href: BRON.curvoVsDegiro },
  { staaft: 'Beurstaks ETF’s 0,12% of 1,32%', label: 'Curvo, beurstaks ETF (08/10/2026)', href: BRON.tob },
  { staaft: 'TrustScore 3,7 op 5 voor Saxo België, 730 reviews, 54% met 5 sterren en 18% met 1 ster; hele groep 3,6 (stand 26/10/2026)', label: 'Trustpilot, Saxo Belgium (stand 13/11/2026, gelezen 26/12/2026)', href: BRON.trustpilot },
  { staaft: 'Eigendom van J. Safra Sarasin Group en kredietrating A- van S&P', label: 'Saxo België, over ons (gelezen 26/12/2026)', href: BRON.overOns },
  { staaft: 'Overname van de meerderheid afgerond op 2 maart 2026', label: 'J. Safra Sarasin Group, persbericht (02/03/2026)', href: BRON.overname },
  { staaft: 'Support ticket in plaats van e-mail; telefoon 03 500 52 11', label: 'Saxo België, helpcentrum (bijgewerkt 24/07/2026, gelezen 26/12/2026)', href: BRON.contact },
  { staaft: 'SaxoInvestor (aandelen, ETF’s, fondsen, obligaties) en SaxoTrader (alle producten)', label: 'Saxo, onze platformen (Engels, bijgewerkt 07/12/2026, gelezen 26/12/2026)', href: BRON.platformen },
  { staaft: 'Boete Deense toezichthouder (januari 2026)', label: 'FinTech Futures', href: BRON.boete },
]

const eur = (n: number) =>
  new Intl.NumberFormat('nl-BE', { style: 'currency', currency: 'EUR', minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(n)

// Rekenvoorbeelden, berekend uit brokers.ts
const MAAND = 300
const orderMaand = transactiekost(broker.fees, MAAND) // 0,08% van €300 = €0,24 → minimum €2
const autoinvest = broker.fees.autoinvestMonthly ?? 2
const GROOT = 10000
const orderGroot = transactiekost(broker.fees, GROOT)
const boleroGroot = transactiekost(bolero.fees, GROOT)
const omslag = broker.fees.transactionFeeMin / broker.fees.transactionFeePercent // vanaf hier betaal je meer dan het minimum
// Wisselkoerskost (Saxo-tarievenpagina): 0,25% op het omgezette bedrag
const FX = 0.0025
const VS_ORDER = 1000

const faq = [
  {
    q: 'Wat kost een ETF-order bij Saxo?',
    a: `0,08% van het orderbedrag met een minimum van €2 (niveau Bronze). Tot ${eur(omslag)} betaal je dus €2; een order van ${eur(GROOT)} kost ${eur(orderGroot)}. Verkopen kost hetzelfde. De beurstaks (0,12% of 1,32% bij ETF's) komt erbovenop en houdt Saxo zelf in.`,
  },
  {
    q: 'Houdt Saxo de meerwaardebelasting in?',
    a: 'Ja, standaard houdt Saxo 10% in op elke gerealiseerde meerwaarde, zonder rekening te houden met je jaarlijkse vrijstelling van €10.000. Wat te veel ingehouden is, vraag je terug via je belastingaangifte.',
  },
  {
    q: 'Tot wanneer kan ik de inhouding bij Saxo uitzetten?',
    a: 'De termijn voor 2027 loopt tot en met 31 december 2026. Vanaf 1 januari 2027 ligt je keuze vast voor heel 2027. Je kiest per rekening, in het menu onder het mannetje, bij Producten en diensten, Meerwaardebelasting. Een opt-out loopt door tot je ze zelf wijzigt.',
  },
  {
    q: 'Krijg ik rente op mijn cash bij Saxo?',
    a: 'Enkel op het niveau Gold, dus vanaf €1.000.000 bij Saxo. Op Bronze en Silver krijg je geen rente op geld dat je niet belegt.',
  },
  {
    q: 'Moet ik mijn Saxo-rekening melden bij de Nationale Bank?',
    a: 'Nee. Je rekening loopt via het Belgische bijkantoor van Saxo Bank. Een melding bij het centraal aanspreekpunt van de NBB is niet nodig.',
  },
  {
    q: 'Wat kost overstappen van Saxo naar een andere broker?',
    a: 'Saxo rekent €75 per lijn (per ETF of aandeel) om je effecten over te zetten. Met vier verschillende ETF\'s betaal je dus €300. Bij Bolero en MeDirect is dat €50 per lijn, bij DEGIRO €20.',
  },
]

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

const jsonLd = [
  {
    '@context': 'https://schema.org',
    '@type': 'Review',
    name: TITLE,
    itemReviewed: { '@type': 'FinancialService', name: 'Saxo Bank', url: 'https://www.home.saxo/be' },
    reviewRating: { '@type': 'Rating', ratingValue: broker.rating.toFixed(1), bestRating: '5', worstRating: '1' },
    author: { '@type': 'Person', name: 'Stef', url: 'https://www.bestebroker.be/over-mij' },
    publisher: { '@type': 'Organization', name: 'BesteBroker.be', url: 'https://www.bestebroker.be' },
    datePublished: '2026-01-15',
    dateModified: NAGEKEKEN,
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faq.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
  },
  breadcrumbJsonLd([{ label: 'Reviews', href: '/beste-broker-belgie' }, { label: 'Saxo Bank' }]),
]

export default function SaxoReviewPage() {
  return (
    <>
      {jsonLd.map((d, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(d) }} />
      ))}

      <div className="section-container py-10">
        <BreadcrumbNav items={[{ label: 'Reviews', href: '/beste-broker-belgie' }, { label: 'Saxo Bank' }]} />

        <header className="mb-8">
          <h1 className="font-display text-3xl md:text-4xl font-bold text-primary mb-3">Saxo Bank België — Review 2026</h1>
          <p className="text-lg text-gray-600 max-w-3xl mb-4">
            Deense bank met een Belgisch bijkantoor. Houdt alle Belgische beleggingstaksen in, maar kent je vrijstelling niet.
          </p>
          <LastUpdated date={NAGEKEKEN} label="Laatst nagekeken" />
        </header>

        <section className="card mb-8 border-l-4 border-l-accent" aria-labelledby="kort">
          <h2 id="kort" className="font-display text-xl font-bold text-primary mb-3">In het kort</h2>
          <ul className="text-sm text-gray-700 space-y-2 list-disc pl-5">
            <li><strong>Kosten:</strong> 0,08% per order, minimum €2. <a href="#kosten" className="text-accent hover:underline">Geen bewaarloon</a>.</li>
            <li><strong>AutoInvest:</strong> €2 per maand, <a href="#autoinvest" className="text-accent hover:underline">voordelig vanaf twee ETF&apos;s</a>.</li>
            <li><strong>Taksen:</strong> alles ingehouden, geen NBB-melding. De inhouding van de meerwaardebelasting uitzetten kan niet midden in het jaar. <a href="#opt-out" className="text-accent hover:underline">Zo werkt de termijn</a>.</li>
            <li><strong>Klanten:</strong> 3,7 op 5 op Trustpilot. <a href="#ervaringen" className="text-accent hover:underline">Waar de klachten over gaan</a>.</li>
            <li><strong>Minpunten:</strong> €75 per lijn om over te stappen, 0,25% wisselkoerskost, geen fracties, geen rente op cash onder €1 miljoen.</li>
          </ul>
          <RekeningOpenen brokers={[broker]} bron="saxo-review-kort" className="mt-5" />
        </section>

        <ScoreBreakdown broker={broker} />

        <div className="mb-8">
          <BrokerCard broker={broker} variant="full" source="saxo-review" />
        </div>

        <div className="prose-custom max-w-3xl mb-10">
          <h2 id="kosten">Wat kost een order bij Saxo?</h2>
          <p>
            Op het standaardniveau (Bronze) betaal je <strong>0,08% per order met een minimum van €2</strong>, voor ETF&apos;s
            en aandelen. Verkopen kost hetzelfde. Tot een order van {eur(omslag)} betaal je dus altijd €2; pas daarboven loopt
            de kost op. Een order van {eur(GROOT)} kost {eur(orderGroot)}; bij Bolero is dat {eur(boleroGroot)}.
          </p>
          <p>
            Aandelen op de Amerikaanse beurs kosten 0,08% met een minimum van $1. Je betaalt dan wel <strong>0,25%
            wisselkoerskost</strong> bij de omzetting van euro naar dollar, en opnieuw als je terug wisselt. Op een aankoop
            van {eur(VS_ORDER)} is dat {eur(VS_ORDER * FX)} bovenop de orderkost. Sinds 7/12/2026 kan je een selectie Amerikaanse
            aandelen bij Saxo ook ’s nachts verhandelen: zie <Link href="/belgie/amerikaanse-aandelen-nachts-handelen" className="text-accent underline">Amerikaanse aandelen ’s nachts handelen</Link>.
          </p>
          <p>
            Beleg je meer dan €200.000 (Silver) of €1.000.000 (Gold) bij Saxo, dan krijg je lagere tarieven. Alle tarieven en kleine extra kosten op één pagina: <Link href="/belgie/saxo-kosten" className="text-accent underline">Saxo kosten</Link>. Er is{' '}
            <strong>geen bewaarloon</strong> en geen jaarlijkse rekeningkost. Een order die je telefonisch laat plaatsen,
            kost €15.
          </p>

          <h2 id="rekenvoorbeeld">Rekenvoorbeeld: €300 per maand in een ETF</h2>
          <p>
            Koop je elke maand voor €{MAAND} één ETF, dan kost een losse order {eur(orderMaand)} (0,08% van €{MAAND} is maar
            €0,24, dus geldt het minimum). Dat is <strong>{eur(orderMaand * 12)} per jaar</strong>. Met AutoInvest betaal je
            hetzelfde: €{autoinvest} per maand. Daarbovenop komt de beurstaks: {eur(MAAND * 0.0012)} per aankoop bij 0,12%
            (bv. IWDA) of {eur(MAAND * 0.0132)} bij 1,32% (bv. VWCE). Meer uitleg:{' '}
            <Link href="/belgie/tob-uitleg" className="text-accent underline">beurstaks (TOB) uitgelegd</Link>.
          </p>
          <p>Zo verhoudt Saxo zich tot twee andere Belgische banken, berekend met dezelfde tarieven als op de rest van de site:</p>
        </div>

        <div className="card mb-10 max-w-3xl">
          <EtfKostenTabel brokers={vergelijk} maandbedragen={[100, 300]} />
          <p className="text-xs text-gray-500 mt-3">
            Makelaarsloon per jaar voor één ETF, zonder beurstaks. Reken je eigen bedrag door met de{' '}
            <Link href="/beste-etf-broker-belgie#rekenhulp" className="text-accent underline">ETF-rekenhulp met beurstaks</Link>.
          </p>
          <RekeningOpenen brokers={[broker]} bron="saxo-review-tabel" className="mt-5" />
        </div>

        <div className="prose-custom max-w-3xl mb-10">
          <h2 id="autoinvest">AutoInvest: wanneer loont het?</h2>
          <p>
            Met AutoInvest stel je een vast maandbedrag in. Saxo koopt daarmee automatisch, op de 5de van de maand, één of meer
            ETF&apos;s (tot 10 per plan). Er is geen minimumbedrag. Je betaalt <strong>€{autoinvest} per maand</strong>, ongeacht
            hoeveel ETF&apos;s je koopt.
          </p>
          <ul>
            <li><strong>Eén ETF:</strong> geen besparing. Een losse order kost ook €2, maar met AutoInvest hoef je niets te doen.</li>
            <li><strong>Twee of meer ETF&apos;s:</strong> wel voordelig. Met losse orders betaal je €2 per ETF, dus €4 voor twee en €6 voor drie; met AutoInvest blijft het €2.</li>
          </ul>
          <p>
            AutoInvest koopt <strong>enkel hele stuks</strong>. Volstaat je bedrag niet voor een volledig stuk, dan blijft het
            geld staan tot de volgende maand. Bij een ETF van ±€100 per stuk en €150 per maand koop je dus de ene maand één en
            de andere maand twee stuks.
          </p>

          <h2 id="meerwaardebelasting">De inhouding die je moet kennen: meerwaardebelasting</h2>
          <p>
            Saxo houdt de beurstaks, de roerende voorheffing op dividenden en de Reynderstaks in. Sinds 2026 houdt Saxo ook de
            nieuwe <strong>meerwaardebelasting van 10%</strong> in bij elke verkoop met winst. Dat lijkt handig, maar let op drie dingen:
          </p>
          <ol>
            <li>
              <strong>Saxo kent je vrijstelling niet.</strong> Elke belegger heeft een vrijstelling van €10.000 meerwaarde per jaar
              (enkel het ongebruikte deel van de eerste €1.000 schuift door, tot €15.000). Saxo houdt toch 10% in vanaf de eerste euro winst. Verkoop je met
              €3.000 winst, dan houdt Saxo €300 in, ook al blijf je onder je vrijstelling.
            </li>
            <li>
              <strong>Terugkrijgen duurt lang.</strong> Wat te veel ingehouden is, vraag je terug via je belastingaangifte. Voor
              een verkoop in 2026 is dat de aangifte van 2027. Curvo (24/11/2026) wijst erop dat de terugbetaling tot tweeënhalf
              jaar kan duren.
            </li>
            <li>
              <strong>Eén vrijstelling voor al je rekeningen.</strong> Heb je ook een rekening bij een andere broker, dan geldt de
              €10.000 voor alles samen, niet per broker.
            </li>
          </ol>
          <p>
            Bij een verkoop kan Saxo tot 10% van de verkoopwaarde reserveren; op het einde van de dag wordt de juiste taks
            afgerekend. Op verlies betaal je geen taks. Meer over de regels:{' '}
            <Link href="/belgie/meerwaardebelasting-2026-uitleg" className="text-accent underline">meerwaardebelasting uitgelegd</Link>{' '}
            en <Link href="/broker-meerwaardebelasting-2026" className="text-accent underline">wat elke broker inhoudt</Link>.
          </p>

          <h2 id="opt-out" className="scroll-mt-20">Inhouding uitzetten bij Saxo: je kiest voor een heel jaar</h2>
          <p>
            Met een <strong>opt-out</strong> houdt Saxo niets in en geef je je meerwaarden zelf aan. Zo werkt het volgens Saxo
            (stand 11 december 2026):
          </p>
          <ul>
            <li><strong>Waar:</strong> klik op het mannetje, dan <em>Producten en diensten</em> en <em>Meerwaardebelasting</em>.</li>
            <li><strong>Termijn:</strong> voor 2027 loopt die tot en met 31 december 2026. Vanaf 1 januari 2027 ligt je keuze vast voor heel 2027. Voor 2028 publiceerde Saxo nog geen datum. Dat is strenger dan bij{' '}
              <Link href="/reviews/bolero#opt-out" className="text-accent underline">Bolero</Link>, waar het in 2027 nog kan zolang je dat jaar geen order plaatste.</li>
            <li><strong>Per rekening:</strong> heb je een eigen én een gezamenlijke rekening, dan kies je twee keer. Bij een gezamenlijke rekening volstaat het dat één houder kiest.</li>
            <li><strong>Nieuwe klant in 2027?</strong> Saxo schrijft niet of je dan nog voor dat jaar kan kiezen. Vraag het vóór je eerste verkoop.</li>
            <li><strong>Hoelang:</strong> je keuze loopt door tot je ze wijzigt. Doe je niets, dan blijft Saxo inhouden.</li>
          </ul>
          <p>
            <strong>Let op bij opt-out:</strong> Saxo geeft je totale meerwaarde door aan de fiscus, zonder je verliezen eraf te
            trekken. Die verliezen en je vrijstelling zet je zelf in je aangifte. Laat je Saxo inhouden, dan geeft het niets door,
            maar vraag je het teveel zelf terug. Wat het best past, hangt af van je situatie; dit is geen fiscaal advies.
          </p>
          <KrososBlok bron="saxo-review" />

          <h2>Rekening openen</h2>
          <p>
            Je opent een rekening online, ook met itsme. Naast een rekening op eigen naam zijn er een gezamenlijke rekening en
            een bedrijfsrekening; een kinderrekening biedt Saxo niet aan. Je rekening loopt via het Belgische bijkantoor, dus je
            hoeft ze <strong>niet bij de Nationale Bank te melden</strong>. Wat je klaarlegt, hoe lang het duurt en wat je
            eerste aankoop kost: <Link href="/belgie/saxo-rekening-openen" className="text-accent underline">Saxo-rekening openen, stap voor stap</Link>.
          </p>

          <h2>Uitlenen van effecten</h2>
          <p>
            Saxo leent je effecten enkel uit als je dat zelf aanzet (opt-in). Doe je niets, dan worden ze niet uitgeleend. Zet je
            het aan, dan krijg je een vergoeding, maar draag je ook een tegenpartijrisico.
          </p>

          <h2 id="platformen" className="scroll-mt-20">SaxoInvestor of SaxoTrader: welke app gebruik je?</h2>
          <p>
            Je krijgt gratis toegang tot beide. <strong>SaxoInvestor</strong> is de eenvoudige versie voor aandelen, ETF&apos;s, fondsen en
            obligaties; daar stel je ook AutoInvest in. <strong>SaxoTrader</strong> heeft meer ordertypes, analysetools en complexe
            producten zoals opties en futures. Koop je enkel ETF&apos;s, dan heb je SaxoTrader niet nodig.
          </p>

          <h2 id="betrouwbaar" className="scroll-mt-20">Is Saxo Bank betrouwbaar?</h2>
          <p>
            Saxo België is het Belgische bijkantoor van Saxo Bank A/S, een bank met een Deense vergunning. De Deense toezichthouder
            controleert de bank; de FSMA en de NBB het Belgische bijkantoor. Dit weegt mee:
          </p>
          <ul>
            <li><strong>Bescherming:</strong> je effecten worden gescheiden bewaard. Kan de bank ze bij een faillissement toch niet teruggeven, dan beschermt het Deense garantiefonds effecten tot €20.000 en cash tot €100.000. Dat dekt geen koersverlies.</li>
            <li><strong>Eigenaar:</strong> de Zwitserse bankgroep J. Safra Sarasin nam op 2 maart 2026 de meerderheid over. Volgens Saxo is de bank nu volledig eigendom van die groep.</li>
            <li><strong>Kredietrating:</strong> A- van S&amp;P, volgens Saxo.</li>
            <li><strong>Boete:</strong> in januari 2026 legde de Deense toezichthouder DKK 313 miljoen op voor tekortkomingen in de antiwitwascontroles (2021–2023). Saxo aanvaardde de boete.</li>
          </ul>
          <p>
            Hoe de boete meetelt in de score, lees je in de{' '}
            <Link href="/methodologie" className="text-accent underline">methodologie</Link>.
          </p>

          <h2 id="ervaringen" className="scroll-mt-20">Ervaringen met Saxo: wat klanten zeggen</h2>
          <p>
            Saxo België haalt <a href={BRON.trustpilot} target="_blank" rel="noopener noreferrer" className="text-accent underline">3,7 op 5 op Trustpilot</a>,
            op basis van 730 reviews (stand 13 november 2026): 54% geeft 5 sterren, 18% geeft 1 ster. Dat is de score van de
            Belgische afdeling; de hele groep staat op 3,6. In de reviews die we lazen, komt dit terug:
          </p>
          <ul>
            <li><strong>Positief:</strong> behulpzame medewerkers aan de telefoon, een duidelijke website en app, lage kosten.</li>
            <li><strong>Traag antwoord:</strong> klachten over berichten die een week of langer onbeantwoord blijven.</li>
            <li><strong>Papierwerk:</strong> bedrijfs- en gezamenlijke rekeningen die weken op goedkeuring wachten, en rekeningen die geblokkeerd raken als gevraagde gegevens ontbreken.</li>
          </ul>
          <p>
            Dit zijn verhalen van individuele klanten; we konden ze niet controleren. <strong>Hulp nodig?</strong> Saxo werkt met een
            beveiligd bericht (support ticket) in de app in plaats van e-mail, of je belt 03 500 52 11.
          </p>

          <h2 id="minpunten" className="scroll-mt-20">De minpunten</h2>
          <ul>
            <li><strong>Overstappen is duur:</strong> €75 per lijn (Bolero en MeDirect €50, DEGIRO €20).</li>
            <li><strong>Geen rente op cash</strong> onder €1.000.000. Enkel Gold-klanten krijgen rente op geld dat niet belegd is.</li>
            <li><strong>Minimum €2:</strong> op een order van €100 is dat 2%; MeDirect rekent €0 op ETF&apos;s.</li>
            <li><strong>Wisselkoerskost:</strong> 0,25% per omzetting bij aandelen in dollar of een andere munt.</li>
            <li><strong>Geen fracties en geen kinderrekening.</strong></li>
          </ul>

          <h2>Samengevat</h2>
          <p>
            Saxo past bij wie meerdere ETF&apos;s automatisch wil kopen (AutoInvest) en de Belgische taksen wil laten inhouden.
            Wie maandelijks één ETF koopt, betaalt €2 per order, net als bij AutoInvest; bij MeDirect is dat €0. Vergelijk met{' '}
            <Link href="/vergelijking/bolero-vs-saxo" className="text-accent underline">Bolero vs Saxo</Link>,{' '}
            <Link href="/vergelijking/saxo-vs-medirect" className="text-accent underline">MeDirect vs Saxo</Link>,{' '}
            <Link href="/vergelijking/saxo-vs-degiro" className="text-accent underline">Saxo vs DEGIRO</Link>,{' '}
            <Link href="/vergelijking/saxo-vs-keytrade" className="text-accent underline">Saxo vs Keytrade</Link>{' '}
            of <Link href="/vergelijking/saxo-vs-trade-republic" className="text-accent underline">Saxo vs Trade Republic</Link>.
            Dit is algemene informatie, geen persoonlijk advies.
          </p>
        </div>

        {broker.affiliateUrl && (
          <div className="bg-teal-50 border border-teal-200 rounded-xl p-6 mb-8 flex flex-col sm:flex-row items-start justify-between gap-4">
            <div>
              <p className="font-semibold text-primary mb-1">Saxo Bank bekijken</p>
              <AffiliateLabel broker={broker} />
              <p className="text-sm text-gray-600">Rekening openen kan online, ook met itsme.</p>
            </div>
            <a
              href={goLink(broker.id, 'saxo-review-cta')}
              target="_blank"
              rel="sponsored nofollow noopener"
              className="btn-primary flex-shrink-0"
            >
              Rekening openen bij Saxo →
            </a>
          </div>
        )}

        <section className="mb-10">
          <h2 className="font-display text-2xl font-bold text-primary mb-5">Veelgestelde vragen over Saxo</h2>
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
          <h2 className="font-display text-xl font-bold text-primary mb-4">Saxo vergelijken?</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { href: '/vergelijking/bolero-vs-saxo', label: 'Bolero vs Saxo', sub: 'KBC-dochter vs Deense bank' },
              { href: '/vergelijking/saxo-vs-medirect', label: 'Saxo vs MeDirect', sub: 'AutoInvest vs gratis ETF’s' },
              { href: '/vergelijking/saxo-vs-degiro', label: 'Saxo vs DEGIRO', sub: 'Alles ingehouden vs zelf aangeven' },
              { href: '/vergelijking/saxo-vs-trade-republic', label: 'Saxo vs Trade Republic', sub: '€1 per order en rente vs itsme en gezamenlijke rekening' },
              { href: '/beste-etf-broker-belgie', label: 'Beste ETF-broker', sub: 'Broker en beurstaks samen' },
            ].map(({ href, label, sub }) => (
              <Link key={href} href={href} className="card hover:shadow-md transition-shadow group">
                <p className="font-semibold text-primary group-hover:text-accent transition-colors">{label}</p>
                <p className="text-sm text-gray-500 mt-0.5">{sub}</p>
              </Link>
            ))}
          </div>
        </section>

        <BookRecommendationBlock bookIds={['hangmatbelegger', 'psychologie-geld-nl']} />
      </div>
    </>
  )
}
