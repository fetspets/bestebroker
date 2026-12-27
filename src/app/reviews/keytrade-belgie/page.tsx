import type { Metadata } from 'next'
import Link from 'next/link'
import { brokers, getBrokerById, transactiekost, type Broker } from '@/data/brokers'
import { BrokerCard } from '@/components/broker/BrokerCard'
import { LastUpdated } from '@/components/ui/LastUpdated'
import { BreadcrumbNav, breadcrumbJsonLd } from '@/components/layout/BreadcrumbNav'
import { goLink } from '@/lib/affiliateLinks'
import { AffiliateLabel } from '@/components/ui/AffiliateLabel'
import { BrokerSnelkeuze } from '@/components/broker/BrokerSnelkeuze'
import { RekeningOpenen } from '@/components/broker/RekeningOpenen'
import { ScoreBreakdown } from '@/components/broker/ScoreBreakdown'
import { Bronnen, type Bron } from '@/components/ui/Bronnen'

const broker = getBrokerById('keytrade')!

const NAGEKEKEN = '2026-12-25'

const eur = (n: number) =>
  new Intl.NumberFormat('nl-BE', { style: 'currency', currency: 'EUR', minimumFractionDigits: n % 1 === 0 ? 0 : 2, maximumFractionDigits: 2 }).format(n)

// Minpunt van Keytrade: de orderkost bij kleine bedragen en geen automatisch ETF-plan.
// Alternatief = zelfde gemak (alle Belgische taksen ingehouden, itsme) én een goedkopere ETF-order van €500. Scorevolgorde.
const ORDER = 500
const kt500 = transactiekost(broker.fees, ORDER)
const alternatieven = brokers
  .filter(b => b.id !== broker.id && b.features.itsmeOnboarding && Object.values(b.taxes).every(Boolean) && transactiekost(b.fees, ORDER) < kt500)
  .sort((a, b) => b.rating - a.rating)
const alternatiefFeit = (b: Broker) => {
  const plan = !b.features.savingsPlan
    ? 'geen automatisch ETF-plan'
    : b.fees.autoinvestMonthly
      ? `automatisch ETF-plan voor ${eur(b.fees.autoinvestMonthly)} per maand`
      : 'order herhaalt zich (Invest & Repeat)'
  return `ETF-order van ${eur(ORDER)}: ${eur(transactiekost(b.fees, ORDER))} · ${plan}`
}

const bronnen: Bron[] = [
  { staaft: 'Makelaarsloon Euronext, VS en Xetra (ETF’s zelfde tarief als aandelen), geen bewaarloon voor particulieren, dividenden gratis, overdracht €50 per lijn excl. btw, terugbetaling van overstapkosten tot €2.500', label: 'Keytrade Bank, tarieven FEN/05-2026 (geldig vanaf 18/05/2026, gelezen 25/12/2026)', href: 'https://assets.ctfassets.net/pniyec9izm4q/5VbvGvZ0r8C2Pk8wKneOak/01f28d383295f7a2dc45e6dca9e9275c/Tariffs-2026-NL.pdf' },
  { staaft: 'Wisselkost 0,50%, geen inactiviteitskost', label: 'BrokerChooser, Keytrade Bank kosten (bijgewerkt 10/12/2026, gelezen 25/12/2026)', href: 'https://brokerchooser.com/nl/broker-reviews/keytrade-bank-review/keytrade-bank-fees' },
  { staaft: 'Staffel op Euronext sinds 22 januari 2025', label: 'Test-Aankoop (01/2025)', href: 'https://www.test-aankoop.be/invest/beleggen/aandelen/analysis/2025/01/keytrade-brokertarieven-wijziging' },
  { staaft: 'Overstapkosten: lijnen vanaf €500, aanvragen binnen 6 maanden', label: 'Keytrade Bank, effectentransfer naar Keytrade (gelezen 8/12/2026)', href: 'https://www.keytradebank.be/nl/hulp/Effectentransfer-naar-Keytrade-Bank' },
  { staaft: 'Inhouding van de taksen, opt-out meerwaardebelasting, geen uitlenen, bescherming, itsme, geen spaarplan op het brokerplatform', label: 'Curvo, Keytrade review (03/09/2026)', href: 'https://curvo.eu/nl/artikel/keytrade-review' },
  { staaft: 'Juridische vorm: Belgisch bijkantoor van Arkéa Direct Bank SA', label: 'Keytrade Bank, trading', href: 'https://www.keytradebank.be/en/investing/trading' },
  { staaft: 'Minnelijke schikking met de FSMA', label: 'FSMA-persbericht (22/04/2026)', href: 'https://www.vfb.be/Media/Default/pdf/20260422%20Persbericht%20Minnelijke%20schikking%20Keytrade.pdf' },
]

// Keytrade Bank, tarieven FEN/05-2026
const staffel = [
  { bedrag: 'tot 250', kost: '€2,45', vs: '$2,45' },
  { bedrag: '250,01 tot 2.500', kost: '€5,95', vs: '$5,95' },
  { bedrag: '2.500,01 tot 10.000', kost: '€14,95', vs: '$14,95' },
  { bedrag: '10.000,01 tot 20.000', kost: '€22,45', vs: '$27,45' },
  { bedrag: 'per extra schijf van 10.000', kost: '+ €7,50', vs: '+ $7,50' },
]

export const metadata: Metadata = {
  title: 'Keytrade Bank review 2026: kosten per order en taksen',
  description:
    'Keytrade Bank nagekeken: wat kost een order van €250, €1.000 of €5.000? Welke taksen houdt Keytrade in, hoe ben je beschermd? Met bronnen.',
  openGraph: {
    title: 'Keytrade Bank review 2026: kosten per order en taksen',
    description: 'Keytrade Bank nagekeken: kosten per orderbedrag, ingehouden taksen, bescherming en overdrachtkosten. Met bronnen.',
    url: 'https://www.bestebroker.be/reviews/keytrade-belgie',
    locale: 'nl_BE',
    type: 'article',
  },
  alternates: { canonical: 'https://www.bestebroker.be/reviews/keytrade-belgie' },
}

const jsonLd = [
  {
    '@context': 'https://schema.org',
    '@type': 'Review',
    itemReviewed: { '@type': 'FinancialService', name: 'Keytrade Bank', url: 'https://www.keytradebank.be' },
    reviewRating: { '@type': 'Rating', ratingValue: broker.rating.toFixed(1), bestRating: '5', worstRating: '1' },
    author: { '@type': 'Person', name: 'Stef', url: 'https://www.bestebroker.be/over-mij' },
    publisher: { '@type': 'Organization', name: 'BesteBroker.be' },
    datePublished: '2026-01-15',
    dateModified: NAGEKEKEN,
  },
  breadcrumbJsonLd([{ label: 'Reviews', href: '/beste-broker-belgie' }, { label: 'Keytrade Bank' }]),
]

export default function KeytradeReviewPage() {
  return (
    <>
      {jsonLd.map((d, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(d) }} />
      ))}

      <div className="section-container py-10">
        <BreadcrumbNav items={[{ label: 'Reviews', href: '/beste-broker-belgie' }, { label: 'Keytrade Bank' }]} />

        <header className="mb-8">
          <h1 className="font-display text-3xl md:text-4xl font-bold text-primary mb-3">Keytrade Bank — Review 2026</h1>
          <p className="text-lg text-gray-600 max-w-3xl mb-4">
            Keytrade regelt je Belgische taksen en leent je effecten niet uit. Kleine orders zijn er duurder dan bij de meeste
            andere brokers op deze site.
          </p>
          <LastUpdated date={NAGEKEKEN} />
        </header>

        <section className="card mb-8 border-l-4 border-l-accent" aria-labelledby="kort">
          <h2 id="kort" className="font-display text-xl font-bold text-primary mb-3">In het kort</h2>
          <ul className="text-sm text-gray-700 space-y-2 list-disc pl-5">
            <li><strong>Kosten:</strong> €2,45 per order tot €250, €5,95 tot €2.500. Geen bewaarloon.</li>
            <li><strong>Taksen:</strong> alles ingehouden, ook de meerwaardebelasting.</li>
            <li><strong>Sterk:</strong> effecten beschermd tot €70.000.</li>
            <li><strong>Zwak:</strong> geen automatisch ETF-plan. <a href="#alternatieven" className="text-accent hover:underline">Wie heeft dat wel?</a></li>
          </ul>
          <RekeningOpenen brokers={[broker]} bron="keytrade-review-kort" className="mt-5" />
        </section>

        <div className="prose-custom max-w-3xl">
          <h2>Wat kost een order bij Keytrade?</h2>
          <p>
            Voor aandelen en ETF&apos;s (trackers) geldt dezelfde staffel. Je betaalt in euro op Euronext Brussel, Amsterdam en
            Parijs, en in dollar op de Amerikaanse beurzen:
          </p>
          <div className="not-prose my-4">
            <table className="w-full text-sm border border-gray-200 rounded-lg table-fixed break-words">
              <thead className="bg-gray-50">
                <tr>
                  <th scope="col" className="w-[46%] text-left p-2">Orderbedrag (€ of $)</th>
                  <th scope="col" className="text-left p-2">Euronext</th>
                  <th scope="col" className="text-left p-2">VS</th>
                </tr>
              </thead>
              <tbody>
                {staffel.map(r => (
                  <tr key={r.bedrag} className="border-t border-gray-100">
                    <td className="p-2">{r.bedrag}</td>
                    <td className="p-2 font-medium">{r.kost}</td>
                    <td className="p-2 font-medium">{r.vs}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <ul>
            <li><strong>Duitsland (Xetra), Milaan en Madrid:</strong> €24,95 per order, tot €50.000.</li>
            <li><strong>Euro omzetten naar dollar:</strong> 0,50% volgens BrokerChooser. Dat is $5 op een aankoop van $1.000.</li>
            <li><strong>Beurstaks (TOB):</strong> komt erbovenop, zoals bij elke broker.</li>
            <li><strong>Weggaan:</strong> €50 per lijn exclusief btw (€60,50 inclusief) om effecten over te zetten.</li>
            <li><strong>Overstappen naar Keytrade:</strong> je krijgt de kosten van je vorige bank terug tot €2.500 per jaar, voor lijnen vanaf €500.</li>
          </ul>

          <h2 id="alternatieven" className="scroll-mt-24">Past dit niet bij jou?</h2>
          <p>
            Een ETF-order van {eur(ORDER)} kost bij Keytrade {eur(kt500)}, en een automatisch ETF-plan is er niet. Deze brokers zijn
            goedkoper voor die order, houden dezelfde Belgische taksen in en je opent er ook een rekening met itsme:
          </p>
        </div>
        <BrokerSnelkeuze brokers={alternatieven} bron="keytrade-review-alternatief" feit={alternatiefFeit} reviewLink className="max-w-3xl mb-4" />
        <div className="prose-custom max-w-3xl mb-10">
          <p>
            Daar staat iets tegenover: hun bescherming voor effecten gaat tot €20.000, bij Keytrade tot €70.000. En voor orders
            tussen €1.000 en €2.500 is Keytrade ({eur(transactiekost(broker.fees, 2000))}) goedkoper dan Bolero
            ({eur(transactiekost(getBrokerById('bolero')!.fees, 2000))}). Reken je eigen bedrag na met de{' '}
            <Link href="/tools/brokerkosten-calculator" className="text-accent underline">kostencalculator</Link>.
          </p>
        </div>

        <ScoreBreakdown broker={broker} />

        <div className="mb-8">
          <BrokerCard broker={broker} variant="full" source="keytrade-review" />
        </div>

        <div className="prose-custom max-w-3xl mb-10">
          <h2>Taksen: wat houdt Keytrade in?</h2>
          <ul>
            <li><strong>Beurstaks (TOB):</strong> ingehouden en aangegeven.</li>
            <li><strong>Roerende voorheffing</strong> op dividenden: ingehouden.</li>
            <li><strong>Reynderstaks:</strong> ingehouden bij verkoop.</li>
            <li>
              <strong>Meerwaardebelasting:</strong> ingehouden bij elke verkoop. Teveel betaald recupereer je via je aangifte,
              wat tot tweeënhalf jaar kan duren. Je kan de inhouding ook uitzetten en zelf aangeven. Meer uitleg:{' '}
              <Link href="/belgie/meerwaardebelasting-2026-uitleg" className="text-accent underline">meerwaardebelasting 2026</Link>.
            </li>
          </ul>
          <p>Een melding bij de Nationale Bank is niet nodig.</p>

          <h2>Bescherming en veiligheid</h2>
          <p>
            Keytrade Bank is sinds 1998 actief in België, als bijkantoor van de Franse Arkéa Direct Bank (groep Crédit Mutuel Arkéa).
            Keytrade leent je effecten niet uit. Je rekening valt onder
            het Franse garantiefonds (FGDR): effecten tot €70.000 en cash tot €100.000.
          </p>
          <p>
            In april 2026 sloot Keytrade een minnelijke schikking van €250.000 met de FSMA. Door een IT-probleem kon de bank
            van eind december 2023 tot half maart 2024 niet goed nagaan of beleggingen passend waren voor klanten. Hoe dit
            meetelt in de score, lees je in de <Link href="/methodologie" className="text-accent underline">methodologie</Link>.
          </p>

          <h2>Spaarplan en rekening openen</h2>
          <p>
            Op het brokerplatform is er geen automatisch spaarplan: je plaatst elke aankoop zelf. Keytrade biedt wel Keyplan aan,
            een plan in beleggingsfondsen met hogere lopende kosten. Een rekening openen kan met itsme.
          </p>

          <h2>Voor wie is Keytrade geschikt?</h2>
          <p>
            Voor wie zelf orders plaatst, de Belgische taksen wil laten inhouden en een hogere bescherming van effecten belangrijk
            vindt.
            Vergelijk met de <Link href="/reviews/bolero" className="text-accent underline">Bolero review</Link>,{' '}
            <Link href="/vergelijking/bolero-vs-keytrade" className="text-accent underline">Bolero vs Keytrade</Link>,{' '}
            <Link href="/vergelijking/saxo-vs-keytrade" className="text-accent underline">Saxo vs Keytrade</Link> of het{' '}
            <Link href="/beste-broker-belgie" className="text-accent underline">overzicht van alle brokers</Link>.
            Dit is algemene informatie, geen persoonlijk advies.
          </p>
        </div>

        <Bronnen bronnen={bronnen} nagekeken={NAGEKEKEN} datumPerBron />

        {broker.affiliateUrl && (
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-5 mb-8 flex flex-col sm:flex-row sm:items-start justify-between gap-4">
            <div>
              <p className="font-semibold text-primary mb-1">Keytrade Bank account openen</p>
              <AffiliateLabel broker={broker} />
              <p className="text-sm text-gray-600">Belgische taksen ingehouden, rekening openen met itsme.</p>
            </div>
            <a href={goLink(broker.id, 'keytrade-review-cta')} target="_blank" rel="sponsored nofollow noopener" className="btn-primary flex-shrink-0">
              Rekening openen →
            </a>
          </div>
        )}

        <section className="mt-8">
          <h2 className="font-display text-xl font-bold text-primary mb-4">Gerelateerde vergelijkingen</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { href: '/vergelijking/bolero-vs-keytrade', label: 'Bolero vs Keytrade: kosten per orderbedrag' },
              { href: '/reviews/bolero', label: 'Bolero review: kosten per order en taksen' },
              { href: '/reviews/medirect', label: 'MeDirect review: ETF’s zonder makelaarsloon' },
              { href: '/beste-broker-belgie', label: 'Alle brokers vergelijken' },
              { href: '/belgie/meerwaardebelasting-2026-uitleg', label: 'Meerwaardebelasting 2026 uitgelegd' },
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
