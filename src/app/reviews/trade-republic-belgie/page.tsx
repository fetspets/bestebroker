import type { Metadata } from 'next'
import Link from 'next/link'
import { brokers, getBrokerById } from '@/data/brokers'
import { BrokerCard } from '@/components/broker/BrokerCard'
import { LastUpdated } from '@/components/ui/LastUpdated'
import { BreadcrumbNav, breadcrumbJsonLd } from '@/components/layout/BreadcrumbNav'
import { goLink } from '@/lib/affiliateLinks'
import { AffiliateLabel } from '@/components/ui/AffiliateLabel'
import { BrokerSnelkeuze } from '@/components/broker/BrokerSnelkeuze'
import { ScoreBreakdown } from '@/components/broker/ScoreBreakdown'
import { Bronnen, type Bron } from '@/components/ui/Bronnen'
import { KrososBlok } from '@/components/partners/KrososBlok'
import { EindejaarTip } from '@/components/partners/EindejaarTip'

const broker = getBrokerById('trade-republic')!
// Brokers die op twee minpunten anders zijn: openen met itsme en meerwaardebelasting standaard ingehouden. Scorevolgorde.
const alternatieven = brokers
  .filter(b => b.id !== 'trade-republic' && b.features.itsmeOnboarding && b.taxes.capitalGainsTax)
  .sort((a, b) => b.rating - a.rating)
const NAGEKEKEN = '2026-12-23'
const URL = 'https://www.bestebroker.be/reviews/trade-republic-belgie'

const BRON = {
  curvoReview: 'https://curvo.eu/nl/artikel/trade-republic-review',
  curvoSparen: 'https://curvo.eu/nl/artikel/trade-republic-spaarrekening-review',
  curvoAangeven: 'https://curvo.eu/nl/artikel/trade-republic-aangeven-belgie',
  actie: 'https://www.test-aankoop.be/invest/sparen/sparen/spaarrekeningen/trade-republic-4-procent-rente',
  activeren: 'https://www.test-aankoop.be/invest/sparen/sparen/spaarrekeningen/2026/11/trade-republic-rente-activeren',
  actieEinde3: 'https://www.spaarrentesvergelijken.net/trade-republic-actie/',
  ecb: 'https://www.ecb.europa.eu/press/pr/date/2026/html/ecb.mp261217~97b834c192.nl.html',
  verhoging: 'https://www.zinsenvergleich.at/ezb-erhoeht-zinsen-scalable-capital-trade-republic-erhoehen-tagesgeld-zins-12-2026-147122',
  persbericht: 'https://assets.traderepublic.com/assets/files/Press_Release_local_Launch_be_en.pdf',
  klantendienst: 'https://www.fininfo.be/beleggen/trade-republic-zet-in-op-menselijke-klantenservice-met-24-7-ondersteuning/',
  hulp: 'https://traderepublic.com/nl-be/support',
  testAankoop: 'https://www.test-aankoop.be/invest/beleggen/etf/artikels/2026/09/trade-republic-belgie-beoordeling-kosten-fiscaliteit-beleggingen',
}

const bronnen: Bron[] = [
  { staaft: 'Orderkosten (€1 Best Price, €2 Direct Price), eigen marktmaker sinds 2/7/2026, overdracht €25 per lijn, bescherming, geen itsme', label: 'Curvo, Trade Republic review (3/11/2026)', href: BRON.curvoReview },
  { staaft: 'Nieuwe klanten: 4% bruto (2,80% netto) op maximaal €20.000 tot 1 maart 2027, standaardrente daarboven en daarna; zelf te activeren in de app; dagelijks berekend, maandelijks uitbetaald; bestaande klanten standaardrente op het hele saldo; doorverwijzing', label: 'Test-Aankoop, Trade Republic lokt nieuwe klanten met 4% rente (13/11/2026)', href: BRON.actie },
  { staaft: 'Rente eerst zelf activeren in de app', label: 'Test-Aankoop, vergeet je rente niet te activeren (10/11/2026)', href: BRON.activeren },
  { staaft: 'De 4% kwam in november 2026 in de plaats van de vaste 3% tot €50.000', label: 'SpaarrentesVergelijken.net (12/11/2026)', href: BRON.actieEinde3 },
  { staaft: 'ECB-depositorente van 2,50% naar 2,75% met ingang van 23 december 2026', label: 'Europese Centrale Bank, monetairbeleidsbeslissingen (17/12/2026)', href: BRON.ecb },
  { staaft: 'Trade Republic rekent de verhoging vanaf 23 december door: 2,75% voor bestaande klanten, zonder maximum (bericht voor Oostenrijk)', label: 'Zinsenvergleich.at (18/12/2026)', href: BRON.verhoging },
  { staaft: 'Bestaande Belgische klanten krijgen de ECB-rente; cash staat bij partnerbanken', label: 'Trade Republic, persbericht Belgisch bijkantoor (15/09/2026)', href: BRON.persbericht },
  { staaft: '30% roerende voorheffing vanaf de eerste euro. Noemt op 21/12 nog 3% tot €50.000 en 2,50%; dat spreekt Test-Aankoop en de ECB tegen', label: 'Curvo, spaarrekening Trade Republic (21/12/2026)', href: BRON.curvoSparen },
  { staaft: 'Sinds 15 april 2026 telefoon en chat 24/7 met medewerkers, via de app; in België eerst in het Frans en Engels, Nederlands later', label: 'FinInfo (15/04/2026)', href: BRON.klantendienst },
  { staaft: 'Belgische hulppagina in het Nederlands met de titel “24/7 hulp: Bellen en chatten” (enkel de titel gezien in de zoekresultaten van 23/12/2026; de pagina zelf konden we niet openen)', label: 'Trade Republic België, hulp', href: BRON.hulp },
  { staaft: 'Oude Duitse rekening: melding bij het centraal aanspreekpunt van de NBB en sluitingsdatum doorgeven', label: 'Curvo, Trade Republic aangeven in België (22/10/2026)', href: BRON.curvoAangeven },
  { staaft: 'Belgisch bijkantoor sinds 15/09/2026, BE-IBAN, inhouding TOB/RV/Reynders, meerwaardebelasting opt-in, spaarplannen, overstap naar keuze, aangifte 2027 voor de Duitse rekening', label: 'Test-Aankoop, Trade Republic wordt echt Belgisch (15/09/2026)', href: BRON.testAankoop },
]

const TITLE = 'Trade Republic België review 2026: 4% rente, maar lees dit'
const DESCRIPTION =
  'Belgische rekening sinds 15/09/2026. Wie krijgt die 4% rente, wat houdt de app aan taksen in, en wanneer geef je je oude Duitse rekening nog zelf aan?'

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

// Rente (nagekeken 23/12/2026): actie nieuwe klanten tot 1/3/2027, daarna de ECB-depositorente
const ACTIE_RENTE = 0.04
const ACTIE_MAX = 20000
const ECB_RENTE = 0.0275
const NA_RV = 0.7
const ACTIEDAGEN = 59 // 1 januari t.e.m. 28 februari 2027
const nettoActie = (cash: number) =>
  (Math.min(cash, ACTIE_MAX) * ACTIE_RENTE + Math.max(0, cash - ACTIE_MAX) * ECB_RENTE) * (ACTIEDAGEN / 365) * NA_RV
const eur = (n: number) => `€${Math.round(n).toString().replace(/\B(?=(\d{3})+$)/g, '.')}`

const faq = [
  {
    q: 'Hoeveel rente krijg ik bij Trade Republic?',
    a: 'Als nieuwe klant krijg je tot 1 maart 2027 4% bruto op maximaal €20.000: 2,80% netto na 30% roerende voorheffing. Daarboven, daarna en voor bestaande klanten geldt de ECB-rente: 2,75% bruto sinds 23 december 2026, of 1,93% netto. Je moet de rente zelf activeren in de app. Trade Republic kan ze wijzigen.',
  },
  {
    q: 'Moet ik mijn oude Duitse Trade Republic-rekening zelf overzetten?',
    a: 'Trade Republic zet bestaande klanten geleidelijk over en je beslist zelf of je overstapt. Tot dan blijft je rekening Duits: je geeft de taksen zelf aan en meldt de rekening bij de Nationale Bank. Na de overstap geef je bij het centraal aanspreekpunt de sluitingsdatum van de Duitse rekening door.',
  },
  {
    q: 'Moet ik Trade Republic nog aangeven in mijn belastingaangifte?',
    a: 'Een nieuwe Belgische rekening hoef je niet bij de Nationale Bank te melden. Had je in 2026 nog een Duitse rekening, dan vermeld je die volgens Test-Aankoop nog in de aangifte van 2027, en taksen van vóór de overstap geef je wellicht zelf aan.',
  },
  {
    q: 'Is Trade Republic veilig voor Belgen?',
    a: 'Trade Republic is een Duitse bank onder toezicht van BaFin. Cash is beschermd tot €100.000 en effecten tot €20.000 als de bank failliet gaat. Dat dekt geen koersverliezen. Cash in een geldmarktfonds valt niet onder de depositogarantie.',
  },
]

const jsonLd = [
  {
    '@context': 'https://schema.org',
    '@type': 'Review',
    name: TITLE,
    itemReviewed: { '@type': 'FinancialService', name: 'Trade Republic', url: 'https://traderepublic.com/be' },
    reviewRating: { '@type': 'Rating', ratingValue: broker.rating.toFixed(1), bestRating: '5', worstRating: '1' },
    author: { '@type': 'Person', name: 'Stef', url: 'https://www.bestebroker.be/over-mij' },
    publisher: { '@type': 'Organization', name: 'BesteBroker.be' },
    datePublished: '2026-01-15',
    dateModified: NAGEKEKEN,
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faq.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
  },
  breadcrumbJsonLd([{ label: 'Reviews', href: '/beste-broker-belgie' }, { label: 'Trade Republic' }]),
]

export default function TradeRepublicReviewPage() {
  return (
    <>
      {jsonLd.map((d, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(d) }} />
      ))}

      <div className="section-container py-10">
        <BreadcrumbNav items={[{ label: 'Reviews', href: '/beste-broker-belgie' }, { label: 'Trade Republic' }]} />

        <header className="mb-8">
          <h1 className="font-display text-3xl md:text-4xl font-bold text-primary mb-3">
            Trade Republic België — Review 2026
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl mb-4">
            Trade Republic is een Duitse bank met een eenvoudige app, €1 per order en spaarplannen zonder transactiekost.
            Sinds 15 september 2026 heeft ze een Belgisch bijkantoor: nieuwe klanten krijgen een rekening met een IBAN die
            begint met BE, en de Belgische taksen worden ingehouden.
          </p>
          <LastUpdated date={NAGEKEKEN} label="Laatst nagekeken" />
        </header>

        <section className="card mb-8 border-l-4 border-l-accent" aria-labelledby="kort">
          <h2 id="kort" className="font-display text-xl font-bold text-primary mb-3">In het kort</h2>
          <ul className="text-sm text-gray-700 space-y-2 list-disc pl-5">
            <li><strong>Kosten:</strong> €1 per order, spaarplannen gratis. Wil je zelf de beurs kiezen, dan €2.</li>
            <li><strong>Rente:</strong> 4% bruto (2,80% netto) voor nieuwe klanten, op maximaal €20.000 en enkel tot 1 maart 2027. Anders de ECB-rente: 2,75% bruto sinds 23 december. <a href="#rente" className="text-accent hover:underline">Rekenvoorbeeld</a>.</li>
            <li><strong>Taksen:</strong> op de Belgische rekening houdt Trade Republic beurstaks, roerende voorheffing en Reynderstaks in; meerwaardebelasting enkel als je dat kiest.</li>
            <li><strong>Oude klant?</strong> Een rekening van vóór 15 september 2026 blijft Duits tot je zelf overstapt. Zolang geef je alle taksen zelf aan. <a href="#overstappen" className="text-accent hover:underline">Wat je dan moet doen</a>.</li>
            <li><strong>Minpunt:</strong> Trade Republic is sinds juli 2026 zelf de tegenpartij van je orders.</li>
          </ul>
        </section>

        <ScoreBreakdown broker={broker} />

        <div className="mb-8">
          <BrokerCard broker={broker} variant="full" source="tr-review" />
        </div>

        <div className="prose-custom max-w-3xl mb-10">
          <h2>Wat kost een order bij Trade Republic?</h2>
          <p>
            Een aankoop of verkoop van een ETF, aandeel of obligatie kost <strong>€1 per order</strong> met &quot;Best Price&quot;,
            de standaardinstelling. Kies je zelf de beurs (&quot;Direct Price&quot;), dan betaal je €2. Een spaarplan in
            ETF&apos;s kost geen transactiekost, ook niet als je fracties koopt; je kiest wekelijks, tweewekelijks, maandelijks
            of per kwartaal. Ter vergelijking: bij Saxo kost AutoInvest €2 per maand.
          </p>
          <p>
            Daarbovenop komt de beurstaks, die Trade Republic op een Belgische rekening inhoudt. Die hangt af van de ETF:
            0,12% voor de meeste wereld-ETF&apos;s, 1,32% voor een kapitaliserende ETF die in België geregistreerd is. Op de pagina{' '}
            <Link href="/beste-etf-broker-belgie">beste ETF-broker</Link> reken je uit wat broker en taks samen kosten, en in de{' '}
            <Link href="/belgie/tob-uitleg">uitleg over de beurstaks</Link> zie je welke ETF in welke schijf valt.
          </p>
          <p>
            Andere kosten: dividenden in een vreemde munt worden omgezet in euro, met wisselkosten. Effecten overzetten naar
            een andere bank kost €25 per lijn, plus eventuele externe kosten.
          </p>

          <h2 id="rente">Hoeveel rente krijg je op je cash?</h2>
          <p>
            Nieuwe klanten krijgen <strong>4% bruto tot 1 maart 2027</strong>, op maximaal €20.000. Hoe later je klant wordt,
            hoe korter je ervan geniet. Op het deel daarboven, na de actie, en voor bestaande klanten op het hele saldo, geldt
            de ECB-rente: <strong>2,75% bruto</strong> sinds 23 december 2026 (daarvoor 2,50%). De vroegere 3% tot €50.000 voor
            nieuwe klanten is in november 2026 door deze actie vervangen. Of wie toen instapte zijn 3% behoudt, vonden we niet:
            kijk het na in je app.
          </p>
          <p>
            <strong>Vergeet de rente niet te activeren.</strong> Dat doe je zelf in de app; zonder die stap brengt je cash niets
            op, schrijft Test-Aankoop. Op de Belgische rekening houdt Trade Republic <strong>30% roerende voorheffing</strong> in,
            vanaf de eerste euro. De vrijstelling van een gereglementeerde spaarrekening geldt hier niet.
          </p>
          <div className="not-prose mb-4">
            <table className="w-full table-fixed text-sm border border-gray-200 rounded-lg">
              <caption className="text-left text-xs text-gray-500 mb-1">
                Netto rente voor een nieuwe klant die start op 1 januari 2027, als de rente niet wijzigt (afgerond)
              </caption>
              <thead className="bg-gray-50">
                <tr>
                  <th scope="col" className="text-left p-2">Cash</th>
                  <th scope="col" className="text-right p-2">Tijdens de actie ({ACTIEDAGEN} dagen)</th>
                  <th scope="col" className="text-right p-2">Daarna, per jaar</th>
                </tr>
              </thead>
              <tbody>
                {[10000, 20000, 50000].map(cash => (
                  <tr key={cash} className="border-t border-gray-200">
                    <td className="p-2">{eur(cash)}</td>
                    <td className="text-right p-2">{eur(nettoActie(cash))}</td>
                    <td className="text-right p-2">{eur(cash * ECB_RENTE * NA_RV)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-gray-500">
            Bij €50.000 tijdens de actie: 4% op €20.000 en 2,75% op €30.000. Een deel van je cash kan in een geldmarktfonds staan;
            dat valt niet onder de depositogarantie van €100.000. De 2,75% steunt op het ECB-besluit van 17 december en op
            berichten over Duitsland en Oostenrijk; de Belgische rentepagina van Trade Republic konden we niet openen.
          </p>

          <h2>Welke taksen houdt Trade Republic in?</h2>
          <p>Op een Belgische rekening (nieuw sinds 15 september 2026):</p>
          <ul>
            <li><strong>Beurstaks (TOB):</strong> ingehouden</li>
            <li><strong>Roerende voorheffing</strong> op dividenden en rente (30%): ingehouden</li>
            <li><strong>Reynderstaks</strong> op ETF&apos;s met minstens 10% obligaties: ingehouden</li>
            <li>
              <strong>Meerwaardebelasting (10%, sinds 2026):</strong> je kiest. Bij <em>opt-in</em> houdt Trade Republic ze in bij
              verkoop; bij <em>opt-out</em> geef je ze zelf aan. Meer in{' '}
              <Link href="/broker-meerwaardebelasting-2026">welke broker regelt de meerwaardebelasting?</Link>
            </li>
            <li><strong>Melding bij de NBB:</strong> niet nodig voor de Belgische rekening</li>
          </ul>

          <h2 id="overstappen">Je oude Duitse rekening: overstappen of niet?</h2>
          <p>
            Trade Republic zet bestaande klanten <strong>geleidelijk</strong> over naar het Belgische bijkantoor, en je beslist zelf
            of je overstapt. Zolang je dat niet doet, blijft alles zoals vroeger: je geeft beurstaks, roerende voorheffing,
            Reynderstaks en meerwaardebelasting zelf aan, en de rekening staat gemeld bij het centraal aanspreekpunt van de
            Nationale Bank (<Link href="/belgie/buitenlandse-broker-nbb-aangifte">zo doe je die melding</Link>).
          </p>
          <p>Stap je over, denk dan aan drie dingen:</p>
          <ul>
            <li>Geef bij het centraal aanspreekpunt de <strong>sluitingsdatum</strong> van de Duitse rekening door, in dezelfde melding.</li>
            <li>Vermeld de Duitse rekening nog in je <strong>aangifte van 2027</strong>, omdat ze in 2026 open stond.</li>
            <li>Taksen van vóór de overstap geef je volgens Test-Aankoop <strong>wellicht nog zelf</strong> aan.</li>
          </ul>
          <KrososBlok bron="trade-republic-review" />
          <EindejaarTip />
          <p>
            Hoe de overstap in de app precies verloopt en of er een uiterste datum is, vonden we in geen enkele bron: kijk het na
            in de app of het helpcenter van Trade Republic.
          </p>

          <h2>De minpunten</h2>
          <ul>
            <li>
              <strong>Eigen marktmaker:</strong> sinds 2 juli 2026 treedt Trade Republic zelf op als tegenpartij van je orders
              (Curvo). Bij €1 per order is dat goedkoop, maar je ziet niet hoeveel de koers afwijkt van een gewone beurs.
            </li>
            <li><strong>Overdracht naar een andere bank:</strong> €25 per lijn.</li>
            <li><strong>Geen itsme</strong> bij het openen van een rekening.</li>
          </ul>

          <h3>Past dit niet bij jou?</h3>
          <p>
            Bij deze brokers open je wel met itsme, en ze houden de meerwaardebelasting in zonder dat je daar zelf voor moet
            kiezen. Daar staat iets tegenover: geen van hen heeft gratis ETF-spaarplannen met fracties, en effecten overzetten
            naar een andere bank kost er meer dan de €25 per lijn van Trade Republic.
          </p>
        </div>
        <BrokerSnelkeuze brokers={alternatieven} bron="tr-review-alternatief" reviewLink className="max-w-3xl mb-10" />
        <div className="prose-custom max-w-3xl mb-10">

          <h2>Hoe veilig is je geld?</h2>
          <p>
            Trade Republic staat onder toezicht van de Duitse BaFin. Gaat de bank failliet, dan is cash beschermd tot €100.000
            en zijn effecten gedekt tot €20.000 door de Duitse stelsels. Dat zijn dezelfde bedragen als bij een Belgische bank.
            Je effecten worden apart van het vermogen van de bank bewaard. Beleggersbescherming dekt geen koersverliezen.
          </p>

          <h2>Kan je Trade Republic bellen?</h2>
          <p>
            Ja. Sinds april 2026 kan je dag en nacht bellen of chatten met een medewerker, via de app. Vroeger kon het enkel per
            e-mail of formulier, en sommige reviews schrijven dat nog. In België startte de dienst in het Frans en het Engels, met
            Nederlands later. De Nederlandstalige hulppagina voor België vermeldt intussen bellen en chatten, maar of je altijd
            iemand in het Nederlands krijgt, konden we niet nagaan.
          </p>
        </div>

        {broker.affiliateUrl && (
          <div className="bg-gray-50 border border-gray-200 rounded-xl p-5 mb-8 flex items-start justify-between gap-4">
            <div>
              <p className="font-semibold text-primary mb-1">Trade Republic account openen</p>
              <AffiliateLabel broker={broker} />
            </div>
            <a href={goLink(broker.id, 'tr-review-cta')} target="_blank" rel="sponsored nofollow noopener" className="btn-primary flex-shrink-0">
              Rekening openen →
            </a>
          </div>
        )}

        <section className="mb-10">
          <h2 className="font-display text-2xl font-bold text-primary mb-5">Veelgestelde vragen over Trade Republic in België</h2>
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

        <section className="mt-8">
          <h2 className="font-display text-xl font-bold text-primary mb-4">Gerelateerde pagina&apos;s</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { href: '/beste-etf-broker-belgie', label: 'Beste ETF-broker: broker en beurstaks samen' },
              { href: '/belgie/buitenlandse-broker-nbb-aangifte', label: 'NBB-aangifte buitenlandse rekening' },
              { href: '/broker-meerwaardebelasting-2026', label: 'Meerwaardebelasting 2026 — wie regelt het?' },
              { href: '/vergelijking/saxo-vs-trade-republic', label: 'Saxo vs Trade Republic: kosten, rente en taksen' },
              { href: '/beste-broker-belgie', label: 'Alle brokers vergelijken — beste keuze?' },
            ].map(({ href, label }) => (
              <Link key={href} href={href} className="card hover:shadow-md transition-shadow group">
                <p className="font-semibold text-primary group-hover:text-accent transition-colors">{label} →</p>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </>
  )
}
