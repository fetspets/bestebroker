import type { Metadata } from 'next'
import Link from 'next/link'
import { getBrokerById, transactiekost } from '@/data/brokers'
import { LastUpdated } from '@/components/ui/LastUpdated'
import { BreadcrumbNav, breadcrumbJsonLd } from '@/components/layout/BreadcrumbNav'
import { goLink } from '@/lib/affiliateLinks'
import { AffiliateLabel } from '@/components/ui/AffiliateLabel'
import { Bronnen, articleJsonLd, type Bron } from '@/components/ui/Bronnen'

const broker = getBrokerById('saxo')!

const NAGEKEKEN = '2026-11-30'
const URL = 'https://www.bestebroker.be/belgie/saxo-rekening-openen'
const TITLE = 'Saxo-rekening openen: dit heb je nodig (en wat het kost)'
const DESCRIPTION =
  'Saxo-rekening openen in België, nagekeken op 30/11: welke 4 dingen je klaarlegt, hoe snel het gaat en wat je eerste ETF-aankoop echt kost.'
const H1 = 'Saxo-rekening openen in België: zo werkt het (2026)'

const BRON = {
  rekening: 'https://www.home.saxo/nl-be/accounts/individual',
  storten: 'https://www.home.saxo/nl-be/legal/payment-instructions/saxo-payment-instructions',
  gezamenlijk: 'https://www.home.saxo/nl-be/accounts/joint',
  zakelijk: 'https://www.home.saxo/nl-be/accounts/corporate',
  niveaus: 'https://www.home.saxo/nl-be/accounts/account-levels',
  demo: 'https://www.home.saxo/nl-be/accounts/try-free-demo',
  overstap: 'https://www.home.saxo/nl-be/accounts/switch-to-saxo',
  tarieven: 'https://www.home.saxo/nl-be/rates-and-conditions/commissions-charges-and-margin-schedule',
  curvo: 'https://curvo.eu/nl/artikel/saxo-bank-review',
  tob: 'https://curvo.eu/nl/artikel/hoe-je-de-beurstaks-van-een-etf-berekent',
}

const bronnen: Bron[] = [
  { staaft: 'Online openen met eID of itsme in 3 stappen; wat je nodig hebt (nationaal ID-nummer, fiscaal nummer, identiteitsbewijs met selfie, bewijs van adres); meestal binnen enkele minuten goedgekeurd, anders binnen 2 werkdagen; geen minimale storting; niveaus Bronze, Silver en Gold', label: 'Saxo België, individuele rekening (gelezen 30/11/2026)', href: BRON.rekening },
  { staaft: 'Rekening activeren met een overschrijving, zonder minimum; storten vanaf de IBAN die je bij de opening opgaf', label: 'Saxo België, betalingsinstructies (gelezen 30/11/2026)', href: BRON.storten },
  { staaft: 'Gezamenlijke rekening: twee personen, beiden minstens 18 jaar, enkel partner, ouder, broer of zus of meerderjarig kind; openingsformulier', label: 'Saxo België, gezamenlijke rekening (gelezen 30/11/2026)', href: BRON.gezamenlijk },
  { staaft: 'Bedrijfsrekening voor vennootschappen met zetel in België; goedkeuring ongeveer 1 week', label: 'Saxo België, zakelijke rekening en individuele rekening (gelezen 30/11/2026)', href: BRON.zakelijk },
  { staaft: 'Bronze 0,08% (min. €2) op Euronext; Silver vanaf €200.000, Gold vanaf €1.000.000; geen bewaarloon, geen inactiviteitskost', label: 'Saxo België, rekeningniveaus (gelezen 30/11/2026)', href: BRON.niveaus },
  { staaft: 'Gratis demo van 20 dagen met een virtuele portefeuille van USD 100.000', label: 'Saxo België, gratis demo (gelezen 30/11/2026)', href: BRON.demo },
  { staaft: 'Portefeuille overzetten naar Saxo: formulier, kosten van de vorige bank vergoed tot €1.000 als transactietegoed, 1 tot 2 maanden (buitenland 3 tot 6), effecten onderweg niet verkopen', label: 'Saxo België, overstappen naar Saxo (gelezen 30/11/2026)', href: BRON.overstap },
  { staaft: 'Uitgaande overdracht €75 per lijn; wisselkoerskost 0,25%', label: 'Saxo België, commissies, kosten en margeschema (gelezen 25/11/2026)', href: BRON.tarieven },
  { staaft: 'Geen kinderrekening; TOB, roerende voorheffing, Reynderstaks en meerwaardebelasting ingehouden; geen NBB-melding', label: 'Curvo, Saxo review (24/11/2026)', href: BRON.curvo },
  { staaft: 'Beurstaks ETF’s 0,12% of 1,32%', label: 'Curvo, beurstaks ETF (08/10/2026)', href: BRON.tob },
]

const eur = (n: number) =>
  new Intl.NumberFormat('nl-BE', { style: 'currency', currency: 'EUR', minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(n)

// Eerste aankoop: makelaarsloon uit brokers.ts + beurstaks (geen maxima bereikt bij deze bedragen)
const BEDRAGEN = [100, 500, 1000, 3000]
const eersteAankoop = BEDRAGEN.map(bedrag => {
  const order = transactiekost(broker.fees, bedrag)
  return { bedrag, order, tobLaag: bedrag * 0.0012, tobHoog: bedrag * 0.0132 }
})
const omslag = broker.fees.transactionFeeMin / broker.fees.transactionFeePercent

const faq = [
  {
    q: 'Hoe lang duurt het om een Saxo-rekening te openen?',
    a: 'Volgens Saxo worden de meeste aanvragen voor een individuele rekening binnen enkele minuten digitaal goedgekeurd. Lukt dat niet, dan rekent Saxo op 2 werkdagen, als je documenten in orde zijn. Een bedrijfsrekening duurt ongeveer een week. Daarna stort je geld; pas dan kan je kopen.',
  },
  {
    q: 'Moet ik een minimumbedrag storten?',
    a: 'Nee. Saxo vraagt geen minimale storting. Je rekening wordt wel pas actief na een eerste overschrijving. Hou er rekening mee dat elke order minstens €2 kost: met kleine bedragen is dat verhoudingsgewijs veel.',
  },
  {
    q: 'Kan ik een Saxo-rekening openen zonder itsme?',
    a: 'Ja. Saxo laat je online openen met itsme of met je elektronische identiteitskaart (eID). Je laadt dan een identiteitsbewijs en een selfie op.',
  },
  {
    q: 'Kan ik een gezamenlijke rekening of een rekening voor mijn kind openen?',
    a: 'Een gezamenlijke rekening kan, met twee personen van minstens 18 jaar: je partner, een ouder, broer of zus, of je meerderjarig kind. Die open je met een formulier. Een kinderrekening biedt Saxo niet aan.',
  },
  {
    q: 'Kost een Saxo-rekening iets per jaar?',
    a: 'Saxo rekent geen bewaarloon en geen inactiviteitskost. Je betaalt per order (0,08%, minimum €2) en de beurstaks. Wie later vertrekt, betaalt €75 per lijn om effecten over te zetten.',
  },
]

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  openGraph: { title: TITLE, description: DESCRIPTION, url: URL, locale: 'nl_BE', type: 'article' },
  alternates: { canonical: URL },
}

const crumbs = [{ label: 'Reviews', href: '/beste-broker-belgie' }, { label: 'Saxo Bank', href: '/reviews/saxo-bank-belgie' }, { label: 'Rekening openen' }]

const jsonLd = [
  articleJsonLd({ headline: H1, description: DESCRIPTION, url: URL, dateModified: NAGEKEKEN, datePublished: NAGEKEKEN }),
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faq.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
  },
  breadcrumbJsonLd(crumbs),
]

function SaxoKnop({ bron }: { bron: string }) {
  if (!broker.affiliateUrl) return null
  return (
    <div className="not-prose sm:max-w-sm">
      <a
        href={goLink(broker.id, bron)}
        target="_blank"
        rel="sponsored nofollow noopener"
        className="btn-primary w-full justify-center text-center py-3"
      >
        Rekening openen bij Saxo →
      </a>
      <AffiliateLabel broker={broker} />
    </div>
  )
}

export default function SaxoRekeningOpenenPage() {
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
            Je opent een rekening bij Saxo volledig online. Hieronder lees je wat je klaarlegt, hoe lang het duurt, welke
            rekening je kiest en wat je eerste aankoop kost. Elk feit komt van Saxo zelf of van een onafhankelijke bron, met datum.
          </p>
          <LastUpdated date={NAGEKEKEN} label="Laatst nagekeken" />
        </header>

        <section className="card mb-8 border-l-4 border-l-accent" aria-labelledby="kort">
          <h2 id="kort" className="font-display text-xl font-bold text-primary mb-3">In het kort</h2>
          <ul className="text-sm text-gray-700 space-y-2 list-disc pl-5 mb-5">
            <li><strong>Hoe:</strong> online, met itsme of je eID, in 3 stappen.</li>
            <li><strong>Hoe snel:</strong> meestal binnen enkele minuten goedgekeurd, anders binnen 2 werkdagen (volgens Saxo).</li>
            <li><strong>Minimum:</strong> geen minimale storting. Je rekening start na een eerste overschrijving.</li>
            <li><strong>Kosten:</strong> geen bewaarloon. Een ETF-order kost 0,08% met een minimum van €2, plus beurstaks. <a href="#eerste-aankoop" className="text-accent hover:underline">Rekenvoorbeeld</a>.</li>
            <li><strong>Niet mogelijk:</strong> een kinderrekening en fracties van aandelen.</li>
          </ul>
          <SaxoKnop bron="saxo-openen-kort" />
        </section>

        <div className="prose-custom max-w-3xl mb-10">
          <h2 id="nodig">Wat heb je nodig?</h2>
          <p>Leg deze vier dingen klaar voor je begint. Saxo vraagt ze voor een rekening op eigen naam:</p>
          <ol>
            <li><strong>Je nationaal identificatienummer</strong> van het land waarvan je de nationaliteit hebt (voor Belgen: je rijksregisternummer).</li>
            <li><strong>Je fiscaal identificatienummer</strong> van het land waar je woont. In België is dat ook je rijksregisternummer.</li>
            <li><strong>Een identiteitsbewijs</strong> (identiteitskaart, paspoort of rijbewijs) en een selfie.</li>
            <li><strong>Een bewijs van adres</strong>, bijvoorbeeld een recente energiefactuur of bankafschrift.</li>
          </ol>
          <p>
            Met itsme of je eID gaat de identificatie het snelst. Hou ook je eigen bankrekeningnummer (IBAN) bij de hand: van
            daaruit stort je straks.
          </p>

          <h2 id="stappen">In 3 stappen</h2>
          <ol>
            <li>
              <strong>Aanvraag en verificatie.</strong> Je vult je gegevens in, kiest het soort rekening en bevestigt je identiteit
              met itsme of eID. Volgens Saxo worden de meeste individuele aanvragen binnen enkele minuten goedgekeurd; anders
              binnen 2 werkdagen als je documenten in orde zijn.
            </li>
            <li>
              <strong>Geld storten.</strong> Je krijgt per e-mail de gegevens van je Saxo-rekening. Je doet een gewone
              overschrijving, <strong>zonder minimumbedrag</strong>. Stort vanaf de IBAN die je bij de opening opgaf; wil je een
              andere rekening gebruiken, meld die dan eerst aan Saxo.
            </li>
            <li>
              <strong>Eerste aankoop.</strong> Staat het geld op je rekening, dan kan je kopen in de app of op het webplatform.
              Wil je maandelijks automatisch beleggen, dan stel je AutoInvest in (€2 per maand voor tot 10 ETF&apos;s, meer uitleg
              in de <Link href="/reviews/saxo-bank-belgie#autoinvest" className="text-accent underline">Saxo-review</Link>).
            </li>
          </ol>

          <h2 id="soort">Welke rekening kies je?</h2>
          <ul>
            <li><strong>Op eigen naam:</strong> de gewone rekening, volledig online.</li>
            <li>
              <strong>Gezamenlijk:</strong> voor twee personen van minstens 18 jaar: je partner (gehuwd of wettelijk samenwonend),
              een ouder, broer of zus, of je meerderjarig kind. Beiden kunnen storten en opnemen. Deze rekening open je met een
              openingsformulier van Saxo.
            </li>
            <li><strong>Bedrijf:</strong> voor een vennootschap met zetel in België. Goedkeuring duurt volgens Saxo ongeveer een week.</li>
            <li><strong>Kind:</strong> niet mogelijk bij Saxo. Bekijk dan andere brokers in de <Link href="/beste-broker-belgie" className="text-accent underline">vergelijking van de beste brokers</Link>.</li>
          </ul>
          <p>
            Iedereen start op het niveau <strong>Bronze</strong>. Vanaf €200.000 aan cash en effecten word je Silver (0,05% per
            order), vanaf €1.000.000 Gold (0,03%). Het minimum van €2 per order blijft op elk niveau.
          </p>
        </div>

        <section className="card mb-10 max-w-3xl" aria-labelledby="eerste-aankoop">
          <h2 id="eerste-aankoop" className="font-display text-xl font-bold text-primary mb-2">Wat kost je eerste ETF-aankoop?</h2>
          <p className="text-sm text-gray-600 mb-4">
            Makelaarsloon bij Saxo (Bronze) plus beurstaks. De meeste ETF&apos;s hebben 0,12% beurstaks, sommige (zoals VWCE)
            1,32%. Saxo houdt die taks voor je in.
          </p>
          <table className="w-full text-sm table-fixed break-words">
            <thead className="border-b border-gray-100 text-gray-600">
              <tr>
                <th scope="col" className="text-left py-2 font-semibold w-[25%]">Aankoop</th>
                <th scope="col" className="text-right py-2 font-semibold pl-2">Saxo</th>
                <th scope="col" className="text-right py-2 font-semibold pl-2">Taks 0,12%</th>
                <th scope="col" className="text-right py-2 font-semibold pl-2">Taks 1,32%</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {eersteAankoop.map(({ bedrag, order, tobLaag, tobHoog }) => (
                <tr key={bedrag}>
                  <td className="py-2.5 font-medium">{eur(bedrag)}</td>
                  <td className="py-2.5 pl-2 text-right font-bold text-accent">{eur(order)}</td>
                  <td className="py-2.5 pl-2 text-right">{eur(tobLaag)}</td>
                  <td className="py-2.5 pl-2 text-right">{eur(tobHoog)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="text-xs text-gray-500 mt-3">
            Tot een order van {eur(omslag)} betaal je het minimum van €2. Bij {eur(100)} is dat 2% van je inleg; vanaf
            ±{eur(500)} weegt het minder door. Verkopen kost opnieuw 0,08% (min. €2) plus beurstaks. Meer over de taks:{' '}
            <Link href="/belgie/tob-uitleg" className="text-accent underline">beurstaks (TOB) uitgelegd</Link>.
          </p>
        </section>

        <div className="prose-custom max-w-3xl mb-10">
          <h2 id="overstappen">Je beleggingen meenemen naar Saxo</h2>
          <p>
            Heb je al aandelen, ETF&apos;s, obligaties of fondsen bij een andere bank, dan kan je ze overzetten zonder te verkopen.
            Je stuurt een overdrachtsformulier en een recent portefeuilleoverzicht naar Saxo. Saxo vergoedt de kosten die je
            vorige bank aanrekent <strong>tot €1.000, als tegoed voor transactiekosten</strong> (dus niet in cash). Een deel
            overzetten mag ook.
          </p>
          <ul>
            <li>Een overdracht duurt gemiddeld 1 tot 2 maanden, vanuit een buitenlandse bank 3 tot 6 maanden.</li>
            <li>Zolang je effecten onderweg zijn, kan je ze niet verkopen. Het koersrisico draag je zelf.</li>
            <li>Wil je later van Saxo weg, dan betaal je <strong>€75 per lijn</strong>. Bij vier ETF&apos;s is dat €300. Alle andere tarieven: <Link href="/belgie/saxo-kosten" className="text-accent underline">Saxo kosten</Link>.</li>
          </ul>
          <p>Wat je vorige bank aanrekent om te vertrekken, staat in de reviews van <Link href="/reviews/bolero" className="text-accent underline">Bolero</Link> en <Link href="/reviews/degiro-belgie" className="text-accent underline">DEGIRO</Link>.</p>

          <h2 id="demo">Eerst proberen zonder geld?</h2>
          <p>
            Saxo heeft een gratis demo van 20 dagen met een virtuele portefeuille van 100.000 dollar. Je oefent er op het
            platform zonder echt geld. Wie enkel ETF&apos;s wil kopen, heeft dat meestal niet nodig, maar het toont wel hoe
            uitgebreid het platform is.
          </p>

          <h2 id="taksen">Na de opening: taksen en aangifte</h2>
          <p>
            Je rekening loopt via het Belgische bijkantoor van Saxo Bank. Saxo houdt de beurstaks, de roerende voorheffing, de
            Reynderstaks en de meerwaardebelasting voor je in, en je hoeft de rekening <strong>niet te melden bij de Nationale
            Bank</strong>. Let wel: de inhouding van 10% meerwaardebelasting houdt geen rekening met je vrijstelling van €10.000
            per jaar. Hoe dat zit en hoe je het terugkrijgt, lees je in de{' '}
            <Link href="/reviews/saxo-bank-belgie#meerwaardebelasting" className="text-accent underline">Saxo-review</Link> en in{' '}
            <Link href="/belgie/meerwaardebelasting-2026-uitleg" className="text-accent underline">meerwaardebelasting uitgelegd</Link>.
          </p>

          <h2 id="twijfel">Twijfel je nog?</h2>
          <p>
            Saxo is niet voor iedereen de beste keuze. Koop je kleine bedragen (bv. €50 per maand), dan weegt het minimum van €2
            zwaar door; MeDirect rekent €0 op ETF&apos;s. Wil je fracties of een kinderrekening, dan kan dat bij Saxo niet.
            Vergelijk eerst:{' '}
            <Link href="/vergelijking/bolero-vs-saxo" className="text-accent underline">Bolero vs Saxo</Link>,{' '}
            <Link href="/vergelijking/saxo-vs-medirect" className="text-accent underline">Saxo vs MeDirect</Link>,{' '}
            <Link href="/vergelijking/saxo-vs-degiro" className="text-accent underline">Saxo vs DEGIRO</Link> of{' '}
            <Link href="/vergelijking/saxo-vs-trade-republic" className="text-accent underline">Saxo vs Trade Republic</Link>.
            Dit is algemene informatie, geen persoonlijk advies.
          </p>
        </div>

        {broker.affiliateUrl && (
          <div className="bg-teal-50 border border-teal-200 rounded-xl p-6 mb-8 flex flex-col sm:flex-row items-start justify-between gap-4">
            <div>
              <p className="font-semibold text-primary mb-1">Klaar om te openen?</p>
              <p className="text-sm text-gray-600">Online met itsme of eID, zonder minimale storting.</p>
            </div>
            <div className="w-full sm:w-auto flex-shrink-0">
              <SaxoKnop bron="saxo-openen-einde" />
            </div>
          </div>
        )}

        <section className="mb-10">
          <h2 className="font-display text-2xl font-bold text-primary mb-5">Veelgestelde vragen</h2>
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
              { href: '/reviews/saxo-bank-belgie', label: 'Saxo Bank review', sub: 'Kosten, AutoInvest en de inhouding' },
              { href: '/vergelijking/bolero-vs-saxo', label: 'Bolero vs Saxo', sub: 'KBC-dochter vs Deense bank' },
              { href: '/vergelijking/saxo-vs-medirect', label: 'Saxo vs MeDirect', sub: 'AutoInvest vs gratis ETF’s' },
              { href: '/beste-etf-broker-belgie', label: 'Beste ETF-broker', sub: 'Broker en beurstaks samen' },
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
