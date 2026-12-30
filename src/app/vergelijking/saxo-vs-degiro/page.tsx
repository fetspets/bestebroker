import type { Metadata } from 'next'
import Link from 'next/link'
import { getBrokerById, transactiekost } from '@/data/brokers'
import { LastUpdated } from '@/components/ui/LastUpdated'
import { BreadcrumbNav, breadcrumbJsonLd } from '@/components/layout/BreadcrumbNav'
import { goLink, knopNaam } from '@/lib/affiliateLinks'
import { AffiliateLabel } from '@/components/ui/AffiliateLabel'
import { RekeningOpenen } from '@/components/broker/RekeningOpenen'
import { Bronnen, articleJsonLd, type Bron } from '@/components/ui/Bronnen'
import { SaxoDegiroRekenhulp } from '@/components/tools/SaxoDegiroRekenhulp'
import { KrososBlok } from '@/components/partners/KrososBlok'
import { EindejaarTip } from '@/components/partners/EindejaarTip'

const saxo = getBrokerById('saxo')!
const degiro = getBrokerById('degiro')!

const NAGEKEKEN = '2026-11-23'
const URL = 'https://www.bestebroker.be/vergelijking/saxo-vs-degiro'
const TITLE = 'Saxo vs DEGIRO (2026): het verschil zit niet in de orderkost'
const DESCRIPTION =
  '€1 of €2 per order lijkt een duidelijke winnaar. Tot je ziet wat je bij DEGIRO zelf aangeeft. Reken je eigen bedrag na met onze rekenhulp. Nagekeken november 2026.'

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  openGraph: { title: TITLE, description: DESCRIPTION, url: URL, locale: 'nl_BE', type: 'article' },
  alternates: { canonical: URL },
}

const BRON = {
  degiroReview: 'https://curvo.eu/nl/artikel/degiro-review',
  tobDegiro: 'https://www.test-aankoop.be/invest/fiscaliteit-en-wetgeving/belastingheffing/dossiers/taks-op-beursverrichtingen-tob',
  saxoRekening: 'https://www.home.saxo/nl-be/accounts/individual',
  saxoAutoInvest: 'https://www.home.saxo/nl-be/products/autoinvest',
  medirectVsSaxo: 'https://curvo.eu/nl/artikel/medirect-vs-saxo',
  spaarplannen: 'https://curvo.eu/article/best-etf-savings-plan-belgium',
  degiroVsSaxo: 'https://curvo.eu/nl/artikel/degiro-vs-saxo',
  saxoTarieven: 'https://www.home.saxo/nl-be/campaigns/invest-for-less',
  saxoReview: 'https://curvo.eu/nl/artikel/saxo-bank-review',
  degiroKostenEtf: 'https://curvo.eu/nl/artikel/degiro-kosten-etf',
  saxoOverstap: 'https://www.home.saxo/nl-be/accounts/switch-to-saxo',
  degiroKostenQr: 'https://quantroutine.com/brokers/degiro-fees-explained/',
}

// Rekenvoorbeeld per beleggersprofiel: makelaarsloon voor één jaar aankopen, zonder beurstaks (bij beide gelijk) en zonder verkopen.
// Enkel ETF's: voor aandelen spreken de bronnen elkaar tegen over het DEGIRO-tarief voor Belgen (€2 tot €3 per order, al dan niet + 0,03%;
// Curvo 03/11/2026, HelloSafe 08/10/2026, Quantroutine 08/2026) en de officiële Belgische tarievenlijst vonden we niet (8/12/2026).
const eur = (n: number) => `€${n.toFixed(2).replace('.', ',')}`
const DEGIRO_KERN = degiro.fees.transactionFeeFixed // €1 per order, ETF uit de kernselectie via Tradegate
const DEGIRO_ANDERE = degiro.fees.etfStandard ?? 3 // €3 per order, andere ETF's
const saxoMaand = (bedrag: number) => Math.min(saxo.fees.autoinvestMonthly ?? Infinity, transactiekost(saxo.fees, bedrag))
type Profiel = { naam: string; wat: string; saxo: number; degiro: number; saxoUitleg: string; degiroUitleg: string }
const profielen: Profiel[] = [
  {
    naam: 'Maandelijks in één ETF uit de kernselectie',
    wat: '€200 per maand in 1 ETF',
    saxo: 12 * saxoMaand(200),
    degiro: 12 * DEGIRO_KERN,
    saxoUitleg: 'AutoInvest €2 per maand',
    degiroUitleg: '12 orders van €1',
  },
  {
    naam: 'Maandelijks in één ETF buiten de kernselectie',
    wat: '€200 per maand in 1 ETF',
    saxo: 12 * saxoMaand(200),
    degiro: 12 * DEGIRO_ANDERE,
    saxoUitleg: 'AutoInvest €2 per maand',
    degiroUitleg: '12 orders van €3',
  },
  {
    naam: 'Maandelijks gespreid over drie ETF’s',
    wat: '€600 per maand, €200 in elk van 3 ETF’s uit de kernselectie',
    saxo: 12 * (saxo.fees.autoinvestMonthly ?? 0),
    degiro: 12 * 3 * DEGIRO_KERN,
    saxoUitleg: 'AutoInvest €2 per maand',
    degiroUitleg: '36 orders van €1',
  },
  {
    naam: 'Twee keer per jaar een grotere som',
    wat: '2 × per jaar €5.000 in 1 ETF uit de kernselectie',
    saxo: 2 * transactiekost(saxo.fees, 5000),
    degiro: 2 * DEGIRO_KERN,
    saxoUitleg: 'losse orders, 0,08% met minimum €2',
    degiroUitleg: '2 orders van €1',
  },
  {
    naam: 'Eén grote aankoop',
    wat: '1 order van €50.000 in een ETF uit de kernselectie',
    saxo: transactiekost(saxo.fees, 50000),
    degiro: DEGIRO_KERN,
    saxoUitleg: 'losse order, niveau Bronze',
    degiroUitleg: 'vast €1, ook bij een groot bedrag',
  },
]
const lijnenVoorbeeld = [1, 3, 5]
const OVERSTAP_LIJNEN = 3
const SAXO_OVERSTAP_MAX = 1000 // Saxo België, overstappen naar Saxo (gelezen 03/12/2026): tot €1.000 als transactietegoed

const rows: { label: string; saxo: string; degiro: string }[] = [
  { label: 'Wie is het?', saxo: 'Belgisch bijkantoor van Saxo Bank A/S (Denemarken)', degiro: 'flatexDEGIRO (Duitsland), toezicht BaFin; buitenlandse rekening, openen via degiro.nl' },
  { label: 'ETF-transactiekost', saxo: '0,08% met minimum €2 per order', degiro: '€1 voor ETF’s uit de kernselectie (via Tradegate) · €3 voor andere ETF’s' },
  { label: 'Automatisch spaarplan', saxo: 'AutoInvest: €2 per maand voor de aankopen; verkopen min. €2 per ETF; je stort zelf het geld', degiro: 'Nee, je plaatst elke order zelf' },
  { label: 'Beurstaks (TOB)', saxo: 'Ingehouden door Saxo', degiro: 'Ingehouden door DEGIRO' },
  { label: 'Roerende voorheffing op buitenlandse dividenden, Reynderstaks', saxo: 'Ingehouden door Saxo', degiro: 'Zelf aangeven' },
  { label: 'Meerwaardebelasting (sinds 2026)', saxo: 'Ingehouden door Saxo', degiro: 'Zelf berekenen en aangeven' },
  { label: 'Inhouding meerwaardebelasting weigeren en zelf aangeven', saxo: 'Kan (opt-out)', degiro: 'Niet van toepassing: je geeft altijd zelf aan' },
  { label: 'Melding bij de Nationale Bank (NBB)', saxo: 'Niet nodig', degiro: 'Verplicht (buitenlandse rekening) + vermelden in je aangifte' },
  { label: 'Bewaarloon', saxo: 'Geen', degiro: 'Geen' },
  { label: 'Rekening openen met itsme', saxo: 'Ja', degiro: 'Nee' },
  { label: 'Soorten rekeningen', saxo: 'Individueel, gezamenlijk en voor bedrijven; geen kinderrekening', degiro: 'Enkel een individueel Basis-account (geen gezamenlijke, kinder- of bedrijfsrekening)' },
  { label: 'Securities lending (effecten uitlenen)', saxo: 'Enkel als je er zelf voor kiest (opt-in)', degiro: 'Enkel als je je er zelf voor aanmeldt (opt-in)' },
  { label: 'Bescherming effecten / cash', saxo: '€20.000 / €100.000 (Deens garantiefonds)', degiro: '€20.000 / €100.000 (Duitse stelsels)' },
  { label: 'Effecten overzetten naar een andere bank', saxo: '€75 per lijn', degiro: '€20 per lijn (plus externe kosten). ETF’s gekocht via Tradegate: volgens Curvo bij de meeste brokers niet over te zetten' },
]


const faq = [
  {
    q: 'Is Saxo duurder dan DEGIRO?',
    a: 'Per order meestal wel. Een ETF uit de kernselectie van DEGIRO kost €1 per order via Tradegate, een andere ETF €3. Bij Saxo kost AutoInvest €2 per maand, een losse order 0,08% met minimum €2. Bij één aankoop per maand betaal je bij DEGIRO €12 tot €36 per jaar, bij Saxo met AutoInvest €24. Koop je ETF’s buiten de kernselectie, of drie of meer ETF’s per maand, dan is Saxo met AutoInvest goedkoper. Bij DEGIRO geef je wel meer taksen zelf aan.',
  },
  {
    q: 'Krijg ik de meerwaardebelasting terug die Saxo inhoudt?',
    a: 'Saxo houdt bij elke verkoop met meerwaarde 10% in. Blijft je totale meerwaarde dat jaar onder de vrijstelling van €10.000, dan recupereer je wat te veel ingehouden is via je belastingaangifte. Je kan bij Saxo ook kiezen voor opt-out: dan houdt Saxo niets in en geef je de meerwaarde zelf aan, zoals bij DEGIRO.',
  },
  {
    q: 'Houdt DEGIRO de beurstaks in?',
    a: 'Ja. DEGIRO houdt de beurstaks (TOB) in en stort ze door aan de Belgische fiscus. De meerwaardebelasting, de Reynderstaks en de roerende voorheffing op buitenlandse dividenden geef je zelf aan. Saxo houdt al die taksen in.',
  },
  {
    q: 'Moet ik een DEGIRO-rekening melden bij de Nationale Bank?',
    a: 'Ja. Een DEGIRO-rekening is een buitenlandse rekening: je meldt ze bij het Centraal Aanspreekpunt van de NBB en vermeldt ze in je belastingaangifte. Voor een rekening bij het Belgische bijkantoor van Saxo hoeft dat niet.',
  },
  {
    q: 'Kan ik bij DEGIRO een gezamenlijke of bedrijfsrekening openen?',
    a: 'Nee. DEGIRO biedt in België enkel een individueel Basis-account. Saxo heeft een gezamenlijke rekening en een bedrijfsrekening, maar geen kinderrekening. Een rekening openen met itsme kan bij Saxo, niet bij DEGIRO.',
  },
  {
    q: 'Zijn Saxo en DEGIRO veilig?',
    a: 'Beide bewaren je effecten apart van hun eigen vermogen. Gaat de bank failliet, dan is cash beschermd tot €100.000 en zijn effecten gedekt tot €20.000, bij beide. Die bescherming dekt geen koersverliezen. Saxo en DEGIRO lenen je effecten enkel uit als je daar zelf voor kiest.',
  },
]

const faqOverstap = [
  {
    q: 'Wat kost overstappen van DEGIRO naar Saxo?',
    a: 'DEGIRO rekent €20 per lijn om effecten over te zetten, plus eventuele externe kosten: €60 voor 3 ETF’s. Saxo vergoedt de kosten van je vorige bank tot €1.000, maar als tegoed voor transactiekosten bij Saxo, niet in cash. De overdracht vanuit het buitenland duurt volgens Saxo 3 tot 6 maanden; in die tijd kan je de effecten niet verkopen.',
  },
  {
    q: 'Wat kost overstappen van Saxo naar DEGIRO?',
    a: 'Saxo rekent €75 per lijn: €225 voor 3 ETF’s. Of DEGIRO die kosten vergoedt, staat niet in onze bronnen. Je kan je bestaande effecten ook laten staan en enkel nieuwe aankopen bij de andere broker doen, maar dan beheer je twee rekeningen.',
  },
]
const alleFaq = [...faq, ...faqOverstap]

const bronnen: Bron[] = [
  { staaft: 'DEGIRO leent effecten enkel uit na je uitdrukkelijke aanmelding (opt-in)', label: 'DEGIRO, "Leent DEGIRO mijn effecten standaard uit?" (gelezen 30/12/2026)', href: 'https://www.degiro.nl/helpdesk/securities-lending/leent-degiro-mijn-effecten-standaard-uit' },
  { staaft: 'Kosten, taksen, NBB-melding, securities lending, bescherming en overdracht DEGIRO', label: 'Curvo, DEGIRO review (03/11/2026)', href: BRON.degiroReview },
  { staaft: 'DEGIRO houdt de beurstaks in', label: 'Test-Aankoop, taks op beursverrichtingen (gelezen 23/10/2026)', href: BRON.tobDegiro },
  { staaft: 'Transactiekosten, bewaarloon en toezicht Saxo', label: 'Saxo België, individuele rekening (gelezen 06/11/2026)', href: BRON.saxoRekening },
  { staaft: 'AutoInvest: €2 per maand voor aankopen, verkopen min. €2 per ETF', label: 'Saxo België, AutoInvest (gelezen 23/11/2026)', href: BRON.saxoAutoInvest },
  { staaft: 'Overdrachtkosten, securities lending en bescherming Saxo', label: 'Curvo, MeDirect vs Saxo (03/09/2026)', href: BRON.medirectVsSaxo },
  { staaft: 'Storting bij AutoInvest', label: 'Curvo, ETF-spaarplannen in België (27/07/2026)', href: BRON.spaarplannen },
  { staaft: 'Saxo Bronze: aandelen en ETF’s Euronext 0,08% met minimum €2, exclusief beurstaks', label: 'Saxo België, tarieven "Tot 70% goedkoper" (gelezen 23/11/2026)', href: BRON.saxoTarieven },
  { staaft: 'Taksen per broker, inhouding en recuperatie meerwaardebelasting bij Saxo, itsme, soorten rekeningen, overdracht', label: 'Curvo, DEGIRO vs Saxo (03/09/2026)', href: BRON.degiroVsSaxo },
  { staaft: 'Opt-out meerwaardebelasting bij Saxo', label: 'Curvo, Saxo Bank review (03/09/2026)', href: BRON.saxoReview },
  { staaft: 'DEGIRO €1 enkel via Tradegate; anders €2 + €1 behandelingskosten', label: 'Curvo, DEGIRO-kosten voor ETF’s (22/10/2026)', href: BRON.degiroKostenEtf },
  { staaft: 'Overstappen naar Saxo: kosten van de vorige bank vergoed tot €1.000 als transactietegoed, 1 tot 2 maanden (buitenland 3 tot 6), effecten onderweg niet verkopen', label: 'Saxo België, overstappen naar Saxo (gelezen 03/12/2026)', href: BRON.saxoOverstap },
  { staaft: 'DEGIRO: €1 per ETF-order in de kernselectie, €3 (= €2 + €1) voor andere ETF’s, overdracht €20 per positie plus externe kosten, wisselkoerskost AutoFX 0,25%', label: 'Quantroutine, DEGIRO fees explained (bijgewerkt augustus 2026, gelezen 08/12/2026)', href: BRON.degiroKostenQr },
]

export default function SaxoVsDegiroPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd([{ label: 'Vergelijkingen', href: '/beste-broker-belgie' }, { label: 'Saxo vs DEGIRO' }])) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd({ headline: 'Saxo vs DEGIRO: kosten en taksen voor Belgische beleggers', description: DESCRIPTION, url: URL, datePublished: '2026-04-01', dateModified: NAGEKEKEN })) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: alleFaq.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
      }) }} />

      <div className="section-container py-10">
        <BreadcrumbNav items={[{ label: 'Vergelijkingen', href: '/beste-broker-belgie' }, { label: 'Saxo vs DEGIRO' }]} />

        <header className="mb-8">
          <h1 className="font-display text-3xl md:text-4xl font-bold text-primary mb-3">
            Saxo vs DEGIRO: kosten en taksen voor Belgische beleggers
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl mb-4">
            Per order is DEGIRO goedkoper, maar het verschil is klein: €1 tegen €2. Het echte verschil zit in wat je zelf doet. Bij
            DEGIRO geef je de meerwaardebelasting, de Reynderstaks en buitenlandse dividenden zelf aan en meld je de rekening bij de
            Nationale Bank. Saxo houdt alles in en heeft een automatisch spaarplan.
          </p>
          <LastUpdated date={NAGEKEKEN} label="Laatst nagekeken" />
        </header>

        <section className="card mb-10 border-l-4 border-l-accent" aria-labelledby="kort">
          <h2 id="kort" className="font-display text-xl font-bold text-primary mb-3">In het kort</h2>
          <ul className="text-sm text-gray-700 space-y-2 list-disc pl-5">
            <li><strong>Kosten:</strong> DEGIRO €1 (kernselectie) of €3 per ETF-order; Saxo €2 per maand met AutoInvest, of 0,08% met minimum €2 per order.</li>
            <li><strong>Belastingen:</strong> beide houden de beurstaks in. Meerwaardebelasting, Reynderstaks en buitenlandse dividenden: Saxo houdt ze in, bij DEGIRO geef je ze zelf aan.</li>
            <li><strong>Administratie:</strong> een DEGIRO-rekening meld je bij de Nationale Bank; bij Saxo hoeft dat niet.</li>
            <li><strong>Overstappen:</strong> effecten overzetten kost €20 per lijn bij DEGIRO en €75 bij Saxo.</li>
            <li><strong>Rekening:</strong> Saxo opent met itsme en heeft ook een gezamenlijke en bedrijfsrekening; DEGIRO enkel een individueel account.</li>
          </ul>
          <RekeningOpenen brokers={[saxo, degiro]} bron="saxo-vs-degiro-kort" className="mt-5" />
        </section>

        <section className="card mb-10">
          <h2 className="font-display text-xl font-bold text-primary mb-4">Vergelijkingstabel Saxo en DEGIRO</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm table-fixed break-words hyphens-auto">
              <thead className="border-b border-gray-100">
                <tr>
                  <th scope="col" className="w-[34%] text-left py-3 pr-3 text-gray-600 font-semibold">Criterium</th>
                  <th scope="col" className="text-left py-3 px-2 font-semibold text-blue-700">Saxo</th>
                  <th scope="col" className="text-left py-3 pl-2 font-semibold text-orange-600">DEGIRO</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {rows.map(({ label, saxo: vs, degiro: vd }) => (
                  <tr key={label}>
                    <th scope="row" className="py-2.5 pr-3 text-left font-medium text-gray-700 align-top">{label}</th>
                    <td className="py-2.5 px-2 text-gray-600 align-top">{vs}</td>
                    <td className="py-2.5 pl-2 text-gray-600 align-top">{vd}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-gray-400 mt-3">Tarieven exclusief beurstaks. Bronnen onderaan deze pagina, nagekeken op 23 november 2026.</p>
          <RekeningOpenen brokers={[saxo, degiro]} bron="saxo-vs-degiro-tabel" className="mt-5" />
        </section>

        <section className="card mb-10" aria-labelledby="rekenhulp">
          <h2 id="rekenhulp" className="font-display text-xl font-bold text-primary mb-2">Rekenhulp: wat kost jouw maandelijkse ETF-aankoop?</h2>
          <p className="text-sm text-gray-600 mb-4">
            Vul je eigen bedrag in. Bij één ETF uit de kernselectie wint DEGIRO (€12 per jaar tegen €24). Koop je een ETF buiten de
            kernselectie, of spreid je over drie of meer ETF’s, dan kantelt het naar Saxo met AutoInvest. Makelaarsloon zonder beurstaks.
          </p>
          <SaxoDegiroRekenhulp saxo={saxo} degiro={degiro} />
          <p className="text-xs text-gray-400 mt-4">
            Tarieven uit onze brokerdata, nagekeken op 23 november 2026 (bronnen onderaan). Ook aandelen of meer brokers? Gebruik de{' '}
            <Link href="/tools/brokerkosten-calculator" className="text-accent hover:underline">brokerkosten-calculator</Link>.
          </p>
        </section>

        <section className="card mb-10" aria-labelledby="profielen">
          <h2 id="profielen" className="font-display text-xl font-bold text-primary mb-2">Rekenvoorbeeld: welk ETF-profiel ben jij?</h2>
          <p className="text-sm text-gray-600 mb-4">
            Of Saxo of DEGIRO goedkoper is, hangt af van hoe vaak je koopt, in hoeveel ETF’s en of je ETF in de kernselectie van DEGIRO
            zit. Vijf voorbeelden, berekend met de tarieven uit de vergelijkingstabel.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm table-fixed break-words hyphens-auto">
              <thead className="border-b border-gray-100">
                <tr>
                  <th scope="col" className="w-[44%] text-left py-3 pr-2 text-gray-600 font-semibold">Profiel</th>
                  <th scope="col" className="text-center py-3 px-1 font-semibold text-blue-700">Saxo per jaar</th>
                  <th scope="col" className="text-center py-3 pl-1 font-semibold text-orange-600">DEGIRO per jaar</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {profielen.map(p => (
                  <tr key={p.naam}>
                    <th scope="row" className="py-2.5 pr-2 text-left align-top">
                      <span className="block font-medium text-gray-700">{p.naam}</span>
                      <span className="block text-xs font-normal text-gray-500">{p.wat}</span>
                    </th>
                    <td className={`py-2.5 px-1 text-center align-top ${p.saxo < p.degiro ? 'font-semibold text-gray-800' : 'text-gray-600'}`}>
                      {eur(p.saxo)}
                      <span className="block text-xs font-normal text-gray-500">{p.saxoUitleg}</span>
                    </td>
                    <td className={`py-2.5 pl-1 text-center align-top ${p.degiro < p.saxo ? 'font-semibold text-gray-800' : 'text-gray-600'}`}>
                      {eur(p.degiro)}
                      <span className="block text-xs font-normal text-gray-500">{p.degiroUitleg}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-gray-600 mt-4">
            DEGIRO is goedkoper zolang je één ETF uit de kernselectie koopt, en zeker bij grote bedragen: daar blijft het €1 per order,
            terwijl Saxo 0,08% rekent. Saxo wint als je ETF buiten de kernselectie valt of als je elke maand over drie of meer ETF’s spreidt (bij twee is het gelijk: €24 per jaar).
            Wat de tabel niet toont: bij DEGIRO reken je de meerwaardebelasting zelf uit en meld je de rekening bij de Nationale Bank.
          </p>
          <p className="text-xs text-gray-400 mt-3">
            Makelaarsloon per jaar voor aankopen, zonder beurstaks (bij beide gelijk) en zonder verkopen. Saxo op niveau Bronze.
            AutoInvest koopt enkel hele stuks, dus je maandbedrag per ETF moet hoger zijn dan de koers van één stuk. Koop je in een andere
            munt dan de euro, dan komt er een wisselkoerskost bij: 0,25% bij beide. Losse aandelen staan niet in dit voorbeeld: voor het
            DEGIRO-tarief op aandelen voor Belgische klanten spreken onze bronnen elkaar tegen (€2 tot €3 per order) en een officiële
            Belgische tarievenlijst vonden we niet. Tarieven nagelezen tot 08/12/2026 (bronnen onderaan). Rekenvoorbeeld, geen advies.
          </p>
          <RekeningOpenen brokers={[saxo, degiro]} bron="saxo-vs-degiro-profielen" className="mt-5" />
        </section>

        <section className="card mb-10" id="overstappen">
          <h2 className="font-display text-xl font-bold text-primary mb-2">Wat kost overstappen tussen Saxo en DEGIRO?</h2>
          <p className="text-sm text-gray-600 mb-4">Effecten overzetten naar een andere bank kost per lijn. Eén lijn is één soort ETF of aandeel, ongeacht hoeveel stuks je hebt.</p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="border-b border-gray-100">
                <tr>
                  <th scope="col" className="text-left py-3 text-gray-600 font-semibold">Aantal lijnen</th>
                  <th scope="col" className="text-center py-3 font-semibold text-blue-700">Weg bij Saxo</th>
                  <th scope="col" className="text-center py-3 font-semibold text-orange-600">Weg bij DEGIRO*</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {lijnenVoorbeeld.map(n => (
                  <tr key={n}>
                    <th scope="row" className="py-2.5 text-left font-medium text-gray-700">{n}</th>
                    <td className="py-2.5 text-center text-gray-600">{eur(n * (saxo.transferOutFee ?? 0))}</td>
                    <td className="py-2.5 text-center text-gray-600">{eur(n * (degiro.transferOutFee ?? 0))}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-gray-600 mt-4">
            <strong>Van DEGIRO naar Saxo:</strong> wie {OVERSTAP_LIJNEN} ETF’s overzet, betaalt {eur(OVERSTAP_LIJNEN * (degiro.transferOutFee ?? 0))} bij DEGIRO,
            plus eventuele externe kosten. Let op: ETF’s die je bij DEGIRO via Tradegate kocht (de kernselectie aan €1), kan je volgens Curvo
            (3/11/2026) bij de meeste brokers niet binnenbrengen; vraag het vooraf aan Saxo. Saxo vergoedt de kosten van je vorige bank tot €{SAXO_OVERSTAP_MAX.toLocaleString('nl-BE')}, maar{' '}
            <strong>als tegoed voor transactiekosten, niet in cash</strong>: je hebt er dus enkel iets aan als je daarna bij Saxo orders plaatst.
            DEGIRO is een buitenlandse broker; voor een overdracht vanuit het buitenland rekent Saxo op 3 tot 6 maanden, en in die tijd kan je
            de effecten niet verkopen. Hoe dat praktisch gaat:{' '}
            <Link href="/belgie/saxo-rekening-openen#overstappen" className="text-accent hover:underline">Saxo-rekening openen: je beleggingen meenemen</Link>.
          </p>
          <p className="text-sm text-gray-600 mt-2">
            <strong>Van Saxo naar DEGIRO:</strong> Saxo rekent {eur(OVERSTAP_LIJNEN * (saxo.transferOutFee ?? 0))} voor {OVERSTAP_LIJNEN} lijnen. Of DEGIRO
            de kosten van je vorige bank vergoedt, staat niet in onze bronnen.
          </p>
          <p className="text-sm text-gray-600 mt-2">
            Je kan ook alles laten staan en enkel nieuwe aankopen bij de andere broker doen. Verkopen en opnieuw kopen is iets anders: dan betaal je beurstaks en mogelijk meerwaardebelasting.
          </p>
          <p className="text-xs text-gray-400 mt-3">* Plus eventuele externe kosten, die DEGIRO niet vooraf publiceert. Tarieven: bronnen onderaan.</p>
        </section>

        <div className="prose-custom max-w-3xl mb-10">
          <h2>Belastingen: wat doe je zelf bij DEGIRO?</h2>
          <p>
            DEGIRO houdt de <Link href="/belgie/tob-uitleg">beurstaks (TOB)</Link> in. De meerwaardebelasting (10% boven een vrijstelling van
            €10.000 per jaar, op meerwaarden vanaf 2026), de Reynderstaks op obligatie-ETF’s en de roerende voorheffing op buitenlandse
            dividenden geef je zelf aan. Je meldt de rekening ook bij de Nationale Bank. Zie{' '}
            <Link href="/belgie/buitenlandse-broker-nbb-aangifte">NBB-aangifte bij een buitenlandse broker</Link> en{' '}
            <Link href="/broker-meerwaardebelasting-2026">meerwaardebelasting 2026 bij brokers</Link>.
          </p>

          <h2 id="meerwaardebelasting">Meerwaardebelasting: inhouden of zelf aangeven?</h2>
          <p>
            Saxo houdt bij elke verkoop met meerwaarde 10% in. Blijft je meerwaarde over het hele jaar onder de vrijstelling van
            €10.000, dan heb je te veel betaald en recupereer je dat via je belastingaangifte. Wil je dat geld niet voorschieten, dan kan je
            bij Saxo kiezen voor opt-out en geef je de meerwaarde zelf aan.
          </p>
          <p>
            Bij DEGIRO houdt niemand iets in. Je houdt zelf je aankoopprijzen en verkopen bij en rekent de belastbare meerwaarde uit voor je
            aangifte. Wie weinig verkoopt, heeft daar weinig werk aan; wie vaak verkoopt of meerdere ETF’s heeft, best wel.
          </p>
          <KrososBlok bron="saxo-vs-degiro" />
          <EindejaarTip />

          <h2>Voor wie is welk verschil belangrijk?</h2>
          <ul>
            <li><strong>Je wil zo weinig mogelijk administratie:</strong> Saxo houdt alle taksen in en een NBB-melding is niet nodig.</li>
            <li><strong>Je wil elke maand automatisch kopen:</strong> Saxo heeft AutoInvest; bij DEGIRO plaats je elke order zelf.</li>
            <li><strong>Je koopt vooral ETF’s uit de kernselectie:</strong> dan is DEGIRO met €1 per order het goedkoopst per order.</li>
            <li><strong>Je wil later misschien overstappen:</strong> overzetten kost €20 per lijn bij DEGIRO en €75 bij Saxo (zie <a href="#overstappen">overstappen</a>).</li>
          </ul>
          <RekeningOpenen brokers={[saxo, degiro]} bron="saxo-vs-degiro-conclusie" className="my-6" />
          <p>
            Meer details: <Link href="/reviews/saxo-bank-belgie">review van Saxo</Link>, <Link href="/belgie/saxo-kosten">alle kosten van Saxo</Link>,{' '}
            <Link href="/reviews/degiro-belgie">review van DEGIRO</Link>{' '}
            en <Link href="/vergelijking/degiro-vs-bolero">DEGIRO vs Bolero</Link>.
          </p>
          <p>
            Kies je voor Saxo? Op <Link href="/belgie/saxo-rekening-openen">Saxo-rekening openen, stap voor stap</Link> lees je
            wat je nodig hebt, hoe lang het duurt en wat je eerste aankoop kost.
          </p>
        </div>

        <section className="mb-10">
          <h2 className="font-display text-2xl font-bold text-primary mb-5">Veelgestelde vragen over Saxo en DEGIRO</h2>
          <div className="space-y-4">
            {alleFaq.map(({ q, a }) => (
              <div key={q} className="card">
                <h3 className="font-semibold text-primary mb-2">{q}</h3>
                <p className="text-sm text-gray-600">{a}</p>
              </div>
            ))}
          </div>
        </section>

        <Bronnen bronnen={bronnen} nagekeken={NAGEKEKEN} datumPerBron />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          {[saxo, degiro].map(broker => (
            broker.affiliateUrl && (
              <div key={broker.id} className="card flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="font-semibold text-primary">{broker.name}</p>
                  <p className="text-sm text-gray-500">{broker.tagline}</p>
                  <AffiliateLabel broker={broker} />
                </div>
                <a href={goLink(broker.id, 'saxo-vs-degiro')} target="_blank" rel="sponsored nofollow noopener" className="btn-primary flex-shrink-0 text-sm py-2">Rekening openen bij {knopNaam(broker)} →</a>
              </div>
            )
          ))}
        </div>
      </div>
    </>
  )
}
