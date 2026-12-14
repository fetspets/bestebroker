import type { Metadata } from 'next'
import Link from 'next/link'
import { getBrokerById, transactiekost } from '@/data/brokers'
import { LastUpdated } from '@/components/ui/LastUpdated'
import { BreadcrumbNav, breadcrumbJsonLd } from '@/components/layout/BreadcrumbNav'
import { Bronnen, articleJsonLd, type Bron } from '@/components/ui/Bronnen'
import { RekeningOpenen } from '@/components/broker/RekeningOpenen'

const saxo = getBrokerById('saxo')!
const bolero = getBrokerById('bolero')!
const medirect = getBrokerById('medirect')!

const NAGEKEKEN = '2026-12-08'
const URL = 'https://www.bestebroker.be/belgie/saxo-kosten'
const TITLE = 'Saxo kosten 2026: wat een order echt kost (+ 4 kleine extra’s)'
const DESCRIPTION =
  'Saxo-tarieven nagekeken op 8/12: wat een ETF-order van €100 tot €5.000 kost, wanneer het minimum van €2 telt en welke kosten buiten het makelaarsloon vallen.'
const H1 = 'Saxo kosten 2026: alle tarieven met rekenvoorbeelden'

const BRON = {
  aandelen: 'https://www.home.saxo/nl-be/rates-and-conditions/stocks/commissions',
  schema: 'https://www.home.saxo/nl-be/rates-and-conditions/commissions-charges-and-margin-schedule',
  niveaus: 'https://www.home.saxo/nl-be/accounts/account-levels',
  autoinvest: 'https://www.home.saxo/nl-be/products/autoinvest',
  overstap: 'https://www.home.saxo/nl-be/accounts/switch-to-saxo',
  bolero: 'https://www.bolero.be/uploads/media/667ecf0aabd9a/101-tarieven-nl.pdf',
  boleroTaksen: 'https://www.bolero.be/uploads/media/674f2a91307aa/beurstaksen-nl.pdf',
  medirect: 'https://www.medirect.be/wp-content/uploads/Tariffs-charges-EN.pdf',
}

const bronnen: Bron[] = [
  { staaft: 'Aandelen (en ETF’s) per niveau: Euronext Bronze 0,08%, Silver 0,05%, Gold 0,03%, telkens min. €2; NASDAQ en NYSE 0,08/0,05/0,03% min. $1; Deutsche Börse (Xetra) min. €3; London Stock Exchange min. £3; Euronext Dublin 0,12% min. €5; tarieven indicatief, exact tarief in het orderticket', label: 'Saxo België, tarieven om te beleggen in aandelen (gelezen 8/12/2026)', href: BRON.aandelen },
  { staaft: 'Valutaconversie: middenkoers plus of min 0,25%; telefonische order €15; afschriften per post €3; uitgaande transfer €75 per lijn; rapporten per e-mail €60; stemmen bij volmacht €30 per jaar (enkel als je je inschrijft); opzoekingen €100 per uur; Franse FTT 0,40%, Iers zegelrecht 1%', label: 'Saxo België, commissies, kosten en margeschema (gelezen 8/12/2026)', href: BRON.schema },
  { staaft: 'Niveaus Bronze (standaard), Silver vanaf €200.000 en Gold vanaf €1.000.000 vermogen (cash en posities); voor alle niveaus geen bewaarloon en geen inactiviteitskost', label: 'Saxo België, rekeningniveaus (gelezen 8/12/2026)', href: BRON.niveaus },
  { staaft: 'AutoInvest: €2 per maand voor de aankopen, zolang je de portefeuille aanhoudt, geen percentage op het belegde bedrag; verkopen min. €2 per ETF; taksen afgehandeld', label: 'Saxo België, AutoInvest (gelezen 8/12/2026)', href: BRON.autoinvest },
  { staaft: 'Overstappen naar Saxo: kosten van de vorige bank vergoed tot €1.000 als transactietegoed; 1 tot 2 maanden (buitenland 3 tot 6)', label: 'Saxo België, overstappen naar Saxo (gelezen 3/12/2026)', href: BRON.overstap },
  { staaft: 'Bolero: staffel €2,50 tot €250, €5 tot €1.000, €7,50 tot €2.500, €15 per €10.000 (max. €50); VS $15 tussen $1.000 en $2.500', label: 'Bolero, tarieflijst S101 (gelezen 8/12/2026)', href: BRON.bolero },
  { staaft: 'Bolero: wisselkoersmarge 0,60%', label: 'Bolero, beurstaksen en wisselkoersmarge (versie 04-2026, gelezen 8/12/2026)', href: BRON.boleroTaksen },
  { staaft: 'MeDirect: ETF’s €0, aandelen 0,15% (min. €2,50, ook VS in dollar), wisselkoers 0,8%', label: 'MeDirect, Tariffs & charges (geldig vanaf 01/07/2026, gelezen 7/12/2026)', href: BRON.medirect },
]

const eur = (n: number) =>
  new Intl.NumberFormat('nl-BE', { style: 'currency', currency: 'EUR', minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(n)
const usd = (n: number) =>
  new Intl.NumberFormat('nl-BE', { style: 'currency', currency: 'USD', currencyDisplay: 'narrowSymbol', minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(n)

const niveaus = [
  { markt: 'Euronext (Brussel, Amsterdam, Parijs, Lissabon)', bronze: '0,08% (min. €2)', silver: '0,05% (min. €2)', gold: '0,03% (min. €2)' },
  { markt: 'VS (NASDAQ, NYSE)', bronze: '0,08% (min. $1)', silver: '0,05% (min. $1)', gold: '0,03% (min. $1)' },
  { markt: 'Duitsland (Xetra)', bronze: '0,08% (min. €3)', silver: '0,05% (min. €3)', gold: '0,03% (min. €3)' },
  { markt: 'Londen (LSE)', bronze: '0,08% (min. £3)', silver: '0,05% (min. £3)', gold: '0,03% (min. £3)' },
]

// Vanaf welk orderbedrag stijgt de kost boven het minimum (Bronze, Euronext)
const OMSLAG = saxo.fees.transactionFeeMin / saxo.fees.transactionFeePercent

// ETF-order op Euronext: makelaarsloon per order uit brokers.ts (zonder beurstaks, die is overal gelijk)
const BEDRAGEN = [100, 500, 1000, 2500, 5000, 20000]
const etfRijen = BEDRAGEN.map(bedrag => ({
  bedrag,
  saxo: transactiekost(saxo.fees, bedrag),
  bolero: transactiekost(bolero.fees, bedrag),
  medirect: transactiekost(medirect.fees, bedrag),
}))

// Rekenvoorbeeld: één aankoop van een Amerikaans aandeel voor $2.000, betaald vanuit euro.
const VS = 2000
const FX = { saxo: 0.0025, bolero: 0.006, medirect: 0.008 }
const vsRijen = [
  { naam: 'Saxo', order: Math.max(1, VS * 0.0008), fx: VS * FX.saxo },
  { naam: 'Bolero', order: 15, fx: VS * FX.bolero },
  { naam: 'MeDirect', order: Math.max(2.5, VS * 0.0015), fx: VS * FX.medirect },
].map(r => ({ ...r, totaal: r.order + r.fx }))

// AutoInvest: drie ETF's per maand
const AUTO = saxo.fees.autoinvestMonthly ?? 2
const ETFS = 3
const losseOrders = ETFS * saxo.fees.transactionFeeMin

const faq = [
  {
    q: 'Hoeveel kost een order bij Saxo?',
    a: 'Op het standaardniveau Bronze 0,08% van het orderbedrag met een minimum van €2, voor aandelen en ETF’s op Euronext. Tot €2.500 betaal je dus €2 per order. Op de Amerikaanse beurs is het 0,08% met een minimum van $1. Daarbovenop komt de beurstaks.',
  },
  {
    q: 'Rekent Saxo bewaarloon of een jaarlijkse kost?',
    a: 'Nee. Volgens Saxo is er op geen enkel rekeningniveau bewaarloon of een inactiviteitskost. Je betaalt per order, plus taksen, en een wisselkoerskost als je in een andere munt handelt.',
  },
  {
    q: 'Wat kost AutoInvest bij Saxo?',
    a: 'De aankopen kosten €2 per maand, ook als je in meerdere ETF’s belegt. Er is geen percentage op het belegde bedrag. Verkopen kost het gewone tarief, met een minimum van €2 per ETF.',
  },
  {
    q: 'Hoeveel wisselkoerskost rekent Saxo?',
    a: 'Saxo rekent om aan de middenkoers plus of min 0,25%. Op een aankoop van $2.000 vanuit euro is dat ongeveer $5. Bij Bolero is de marge 0,60%, bij MeDirect 0,8%.',
  },
  {
    q: 'Wat kost het om weg te gaan bij Saxo?',
    a: '€75 per lijn als je effecten naar een andere bank overzet. Met vier ETF’s is dat €300. Een order per telefoon kost €15, een afschrift per post €3.',
  },
]

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  openGraph: { title: TITLE, description: DESCRIPTION, url: URL, locale: 'nl_BE', type: 'article' },
  alternates: { canonical: URL },
}

const crumbs = [{ label: 'Reviews', href: '/beste-broker-belgie' }, { label: 'Saxo', href: '/reviews/saxo-bank-belgie' }, { label: 'Kosten' }]

const jsonLd = [
  articleJsonLd({ headline: H1, description: DESCRIPTION, url: URL, dateModified: NAGEKEKEN, datePublished: NAGEKEKEN }),
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faq.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
  },
  breadcrumbJsonLd(crumbs),
]

export default function SaxoKostenPage() {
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
            Wat betaal je bij Saxo voor een ETF of aandeel, op Euronext en in de VS? Hieronder staan de tarieven uit de officiële
            tarievenlijsten van Saxo België, met rekenvoorbeelden en de kosten die niet in het makelaarsloon zitten.
          </p>
          <LastUpdated date={NAGEKEKEN} label="Laatst nagekeken" />
        </header>

        <section className="card mb-8 border-l-4 border-l-accent" aria-labelledby="kort">
          <h2 id="kort" className="font-display text-xl font-bold text-primary mb-3">In het kort</h2>
          <ul className="text-sm text-gray-700 space-y-2 list-disc pl-5">
            <li><strong>Per order (Euronext):</strong> 0,08% met een minimum van €2. Tot {eur(OMSLAG)} betaal je dus €2. <a href="#tarief" className="text-accent hover:underline">Tarief per niveau</a>.</li>
            <li><strong>Geen</strong> bewaarloon, geen inactiviteitskost, rekening openen is gratis.</li>
            <li><strong>AutoInvest:</strong> €{AUTO} per maand voor de aankopen, ook met meerdere ETF&apos;s. <a href="#autoinvest" className="text-accent hover:underline">Wanneer dat loont</a>.</li>
            <li><strong>Wisselkoers:</strong> 0,25% als je euro omzet naar dollar of een andere munt. <a href="#wisselkoers" className="text-accent hover:underline">Rekenvoorbeeld</a>.</li>
            <li><strong>Kleine extra&apos;s:</strong> €75 per lijn als je vertrekt, €15 per telefonische order, €3 per afschrift per post, €60 voor rapporten per e-mail. <a href="#overige" className="text-accent hover:underline">Alle overige kosten</a>.</li>
          </ul>
        </section>

        <div className="prose-custom max-w-3xl mb-6">
          <h2 id="tarief">Makelaarsloon per rekeningniveau</h2>
          <p>
            Saxo rekent een percentage van het orderbedrag, met een minimum per order. Hoe hoog dat percentage is, hangt af van je
            rekeningniveau. Iedereen start op <strong>Bronze</strong>. Vanaf €200.000 vermogen bij Saxo (cash en posities samen)
            word je Silver, vanaf €1.000.000 Gold. Voor ETF&apos;s geldt hetzelfde tarief als voor aandelen.
          </p>
        </div>
        <div className="max-w-3xl mb-6 overflow-x-auto">
          <table className="w-full text-sm table-fixed break-words hyphens-auto border border-gray-200 rounded-lg">
            <thead className="bg-gray-50">
              <tr>
                <th scope="col" className="text-left p-2 w-[31%]">Beurs</th>
                <th scope="col" className="text-left p-2">Bronze</th>
                <th scope="col" className="text-left p-2">Silver</th>
                <th scope="col" className="text-left p-2">Gold</th>
              </tr>
            </thead>
            <tbody>
              {niveaus.map(r => (
                <tr key={r.markt} className="border-t border-gray-100">
                  <td className="p-2">{r.markt}</td><td className="p-2 font-medium">{r.bronze}</td><td className="p-2">{r.silver}</td><td className="p-2">{r.gold}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="text-xs text-gray-500 mt-2">
            Saxo noemt deze tarieven indicatief; het exacte tarief zie je in het orderticket op het platform. Sommige beurzen zijn
            duurder, bv. Euronext Dublin 0,12% (min. €5).
          </p>
        </div>
        <div className="prose-custom max-w-3xl mb-10">
          <p>
            Het minimum van €2 weegt bij kleine orders: {eur(100)} beleggen kost {eur(transactiekost(saxo.fees, 100))}, of 2%.
            Pas vanaf {eur(OMSLAG)} betaal je echt 0,08%. Een order van {eur(10000)} kost {eur(transactiekost(saxo.fees, 10000))}.
            Verkopen kost hetzelfde als kopen.
          </p>
        </div>

        <section className="card mb-10 max-w-3xl" aria-labelledby="vergelijking">
          <h2 id="vergelijking" className="font-display text-xl font-bold text-primary mb-2">Eén ETF-order: Saxo naast Bolero en MeDirect</h2>
          <p className="text-sm text-gray-600 mb-4">Makelaarsloon per order op Euronext, zonder beurstaks (die is bij elke broker gelijk). Saxo op niveau Bronze.</p>
          <table className="w-full text-sm table-fixed break-words">
            <thead className="border-b border-gray-100 text-gray-600">
              <tr>
                <th scope="col" className="text-left py-2 font-semibold w-[28%]">Order</th>
                <th scope="col" className="text-right py-2 font-semibold pl-2">Saxo</th>
                <th scope="col" className="text-right py-2 font-semibold pl-2">Bolero</th>
                <th scope="col" className="text-right py-2 font-semibold pl-2">MeDirect</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {etfRijen.map(r => (
                <tr key={r.bedrag}>
                  <td className="py-2.5 font-medium">{eur(r.bedrag)}</td>
                  <td className="py-2.5 pl-2 text-right font-bold">{eur(r.saxo)}</td>
                  <td className="py-2.5 pl-2 text-right">{eur(r.bolero)}</td>
                  <td className="py-2.5 pl-2 text-right">{eur(r.medirect)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="text-xs text-gray-500 mt-3 mb-5">
            MeDirect rekent €0 voor ETF&apos;s, maar 0,15% (min. €2,50) voor aandelen. Bolero werkt met een staffel tot een
            maximum van €50 per order. Wat dat over een jaar betekent, reken je na met de{' '}
            <Link href="/beste-etf-broker-belgie#rekenhulp" className="text-accent underline">ETF-rekenhulp met beurstaks</Link>.
          </p>
          <RekeningOpenen brokers={[saxo, bolero, medirect]} bron="saxo-kosten-vergelijking" />
        </section>

        <div className="prose-custom max-w-3xl mb-10">
          <h2 id="autoinvest">AutoInvest: €{AUTO} per maand</h2>
          <p>
            Met AutoInvest belegt Saxo elke maand automatisch een vast bedrag in één of meer ETF&apos;s. De aankopen kosten samen{' '}
            <strong>€{AUTO} per maand</strong>, zolang je de portefeuille aanhoudt. Saxo rekent geen percentage op het belegde
            bedrag, zoals sommige banken doen voor een beleggingsplan. Verkopen kost het gewone tarief, met een minimum van €2 per ETF.
          </p>
          <p>
            Belegt je plan in {ETFS} ETF&apos;s, dan betaal je €{AUTO} per maand in plaats van {eur(losseOrders)} met losse orders.
            Voor één ETF maakt het geen verschil: een losse order kost ook €2. Meer uitleg in de{' '}
            <Link href="/reviews/saxo-bank-belgie#autoinvest" className="text-accent underline">Saxo-review</Link>.
          </p>
        </div>

        <section className="card mb-10 max-w-3xl" aria-labelledby="wisselkoers">
          <h2 id="wisselkoers" className="font-display text-xl font-bold text-primary mb-2">Wisselkoerskost: 0,25%</h2>
          <p className="text-sm text-gray-600 mb-4">
            Koop je een aandeel in dollar, dan zet Saxo je euro om aan de middenkoers plus 0,25%. Rekenvoorbeeld: één aankoop van{' '}
            {usd(VS)}, betaald vanuit euro.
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
            Wisselmarge: Saxo 0,25%, Bolero 0,60%, MeDirect 0,8%. Bij verkoop en terugwisselen betaal je ze opnieuw. Daarbovenop
            komt bij elke broker {usd(VS * 0.0035)} beurstaks (0,35%). Saxo laat je sinds 7/12/2026 ook ’s nachts Amerikaanse aandelen
            kopen, tegen hetzelfde tarief: <Link href="/belgie/amerikaanse-aandelen-nachts-handelen" className="text-accent underline">Amerikaanse aandelen ’s nachts handelen</Link>.
          </p>
        </section>

        <div className="prose-custom max-w-3xl mb-10">
          <h2 id="taksen">Taksen die Saxo inhoudt</h2>
          <p>
            Saxo is een Belgisch bijkantoor en houdt de Belgische taksen voor je in: de beurstaks (TOB), de roerende voorheffing op
            dividenden, de Reynderstaks en de meerwaardebelasting. Uitleg: <Link href="/belgie/tob-uitleg" className="text-accent underline">beurstaks (TOB)</Link>.
            Sommige landen heffen een eigen taks bij aankoop, bv. Frankrijk 0,40% op grote Franse aandelen en Ierland 1% zegelrecht.
          </p>

          <h2 id="overige">Overige kosten</h2>
          <ul>
            <li><strong>Overdracht naar een andere bank:</strong> €75 per lijn.</li>
            <li><strong>Overstap naar Saxo:</strong> Saxo vergoedt wat je vorige bank aanrekent tot €1.000, als tegoed voor transactiekosten (niet in cash). Zie <Link href="/belgie/saxo-rekening-openen#overstappen" className="text-accent underline">Saxo-rekening openen</Link>.</li>
            <li><strong>Order per telefoon:</strong> €15 per transactie.</li>
            <li><strong>Afschriften per post:</strong> €3 per afschrift. Online zijn ze gratis.</li>
            <li><strong>Rapporten per e-mail</strong> op aanvraag: €60.</li>
            <li><strong>Stemmen bij volmacht</strong> (algemene vergaderingen): €30 per jaar, enkel als je je ervoor inschrijft.</li>
            <li><strong>Opzoekingen</strong> (bv. bij een nalatenschap): €100 per uur.</li>
          </ul>

          <h2 id="wanneer">Wanneer is Saxo goedkoop, en wanneer niet?</h2>
          <p>
            Tussen €1.000 en €10.000 per order is Saxo goedkoper dan Bolero: €2 tot €8 tegenover €7,50 of €15. Pas boven ±€62.500
            per order is Bolero goedkoper, door zijn maximum van €50. Voor ETF&apos;s rekent MeDirect €0, wat bij kleine maandelijkse
            bedragen het verschil maakt. Bij Amerikaanse aandelen heeft Saxo de laagste wisselmarge van de drie. Vergelijk
            per beleggersprofiel in{' '}
            <Link href="/vergelijking/bolero-vs-saxo" className="text-accent underline">Bolero vs Saxo</Link> en{' '}
            <Link href="/vergelijking/saxo-vs-medirect" className="text-accent underline">Saxo vs MeDirect</Link>.
            Dit is algemene informatie, geen persoonlijk advies.
          </p>
        </div>

        <section className="mb-10">
          <h2 className="font-display text-2xl font-bold text-primary mb-5">Veelgestelde vragen over de kosten van Saxo</h2>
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
          <h2 className="font-display text-xl font-bold text-primary mb-4">Meer over Saxo</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { href: '/reviews/saxo-bank-belgie', label: 'Saxo review', sub: 'Taksen, AutoInvest, veiligheid' },
              { href: '/belgie/saxo-rekening-openen', label: 'Saxo-rekening openen', sub: 'Zo werkt het, in 3 stappen' },
              { href: '/vergelijking/bolero-vs-saxo', label: 'Bolero vs Saxo', sub: 'Welke is goedkoper voor jouw orders?' },
              { href: '/vergelijking/saxo-vs-medirect', label: 'Saxo vs MeDirect', sub: 'AutoInvest vs gratis ETF’s' },
              { href: '/vergelijking/saxo-vs-degiro', label: 'Saxo vs DEGIRO', sub: 'Wat kost jouw maandelijkse ETF-aankoop?' },
              { href: '/vergelijking/saxo-vs-trade-republic', label: 'Saxo vs Trade Republic', sub: 'Vijf gewone situaties doorgerekend' },
              { href: '/vergelijking/saxo-vs-keytrade', label: 'Saxo vs Keytrade', sub: 'Vijf rekenvoorbeelden en de wisselkoerskost' },
              { href: '/vergelijking/mexem-vs-saxo', label: 'Mexem vs Saxo', sub: 'Kosten, taksen en aangifte' },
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
