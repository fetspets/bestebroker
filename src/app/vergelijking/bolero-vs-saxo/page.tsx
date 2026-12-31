import type { Metadata } from 'next'
import Link from 'next/link'
import { aandelenKost, getBrokerById, transactiekost } from '@/data/brokers'
import { LastUpdated } from '@/components/ui/LastUpdated'
import { BreadcrumbNav, breadcrumbJsonLd } from '@/components/layout/BreadcrumbNav'
import { goLink, knopNaam } from '@/lib/affiliateLinks'
import { AffiliateLabel } from '@/components/ui/AffiliateLabel'
import { RekeningOpenen } from '@/components/broker/RekeningOpenen'
import { Bronnen, articleJsonLd, type Bron } from '@/components/ui/Bronnen'
import { SaxoRekenhulp } from '@/components/tools/SaxoRekenhulp'
import { KrososBlok } from '@/components/partners/KrososBlok'

const bolero = getBrokerById('bolero')!
const saxo = getBrokerById('saxo')!
const medirect = getBrokerById('medirect')!

const NAGEKEKEN = '2026-12-03'
const URL = 'https://www.bestebroker.be/vergelijking/bolero-vs-saxo'
const TITLE = 'Bolero vs Saxo (2026): wie is voor jou goedkoper?'
const DESCRIPTION =
  'Saxo of Bolero? Reken uit wat jij per jaar betaalt. Plus: bij welke orders Bolero toch goedkoper is en wat vertrekken kost. Nagekeken november 2026.'

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  openGraph: { title: TITLE, description: DESCRIPTION, url: URL, locale: 'nl_BE', type: 'article' },
  alternates: { canonical: URL },
}

const BRON = {
  boleroTarieven: 'https://www.bolero.be/uploads/media/667ecf0aabd9a/101-tarieven-nl.pdf',
  boleroReview: 'https://curvo.eu/nl/artikel/bolero-review',
  boleroPers: 'https://www.kbc.com/content/dam/kbccom/doc/newsroom/pressreleases/2025/20250516%20Bolero%20Tarieven%20persbericht%20NL.pdf',
  saxoRekening: 'https://www.home.saxo/nl-be/accounts/individual',
  vergelijkingCurvo: 'https://curvo.eu/nl/artikel/bolero-vs-saxo',
  autoInvestTA: 'https://www.test-aankoop.be/invest/beleggen/aandelen/analysis/2025/06/bolero-verlaagt-tarieven-kleine-orders',
  saxoAutoInvest: 'https://www.home.saxo/nl-be/products/autoinvest',
  saxoReview: 'https://curvo.eu/nl/artikel/saxo-bank-review',
  spaarplannen: 'https://curvo.eu/article/best-etf-savings-plan-belgium',
  boleroMwb: 'https://www.bolero.be/nl/meerwaardebelasting',
  boleroOptOut: 'https://www.bolero.be/nl/lp/meerwaardebelasting/bronheffing-en-opt-out',
  boleroVrijstelling: 'https://www.bolero.be/nl/lp/meerwaardebelasting/vrijstelling-en-minderwaarde',
  saxoOptOut: 'https://www.help.saxo/hc/nl-be/articles/36192904266525-Meerwaardebelasting-en-opt-out-hoe-maak-ik-een-keuze',
  saxoMwb: 'https://www.home.saxo/nl-be/campaigns/meerwaardebelasting-arizona-regering',
  saxoTarieven: 'https://www.home.saxo/nl-be/rates-and-conditions/commissions-charges-and-margin-schedule',
  saxoOverstap: 'https://www.home.saxo/nl-be/accounts/switch-to-saxo',
}

const rows: { label: string; bolero: string; saxo: string }[] = [
  { label: 'Wie is het?', bolero: 'Online broker van KBC Bank (Belgische bank)', saxo: 'Belgisch bijkantoor van Saxo Bank A/S (Denemarken)' },
  { label: 'Transactiekost aandelen en ETF’s op Euronext', bolero: '€2,50 tot €250 · €5 tot €1.000 · €7,50 tot €2.500 · daarboven €15 per €10.000 (max. €50 tot €70.000)', saxo: '0,08% met minimum €2 (standaardniveau Bronze). Vanaf €200.000 vermogen 0,05%, vanaf €1 miljoen 0,03% (minimum blijft €2)' },
  { label: 'Transactiekost Amerikaanse aandelen', bolero: '$2,50 tot $250 · $5 tot $1.000 · daarboven zie tarievenlijst', saxo: '0,08% met minimum $1 (Bronze)' },
  { label: 'Automatisch spaarplan', bolero: 'Periodiek beleggen, enkel hele stuks; je stort zelf het geld vooraf', saxo: 'AutoInvest: €2 per maand voor alle aankopen samen, uit een selectie ETF’s, enkel hele stuks; je stort zelf het geld vooraf' },
  { label: 'Bewaarloon', bolero: 'Geen', saxo: 'Geen' },
  { label: 'Belgische taksen (TOB, roerende voorheffing, Reynders, meerwaardebelasting)', bolero: 'Ingehouden door Bolero', saxo: 'Ingehouden door Saxo' },
  { label: 'Inhouding meerwaardebelasting uitzetten (opt-out) en zelf aangeven', bolero: 'Kan, per rekening, in de app of op het platform', saxo: 'Kan, per rekening, online; je kiest voor een heel jaar (termijn voor 2027: t.e.m. 31/12/2026)' },
  { label: 'Securities lending (effecten uitlenen)', bolero: 'Nee', saxo: 'Enkel als je er zelf voor kiest (opt-in)' },
  { label: 'Bescherming effecten / cash', bolero: '€20.000 / €100.000', saxo: '€20.000 / €100.000 (Deens garantiefonds)' },
  { label: 'Effecten overzetten naar een andere bank', bolero: '€50 per lijn (gratis naar KBC/CBC)', saxo: '€75 per lijn' },
  { label: 'Toezicht', bolero: 'Belgische vergunning (KBC Bank): FSMA en NBB', saxo: 'Deense toezichthouder; in België geregistreerd bij de NBB, gedragsregels onder de FSMA' },
  { label: 'Publieke sanctie (laatste 5 jaar)', bolero: 'Geen gevonden', saxo: 'DKK 313 miljoen boete (Deense toezichthouder, januari 2026) voor tekortkomingen in de antiwitwascontroles' },
  { label: 'Rekening openen', bolero: 'Met itsme; volgens Curvo met een Belgisch gsm-nummer en soms enkele dagen wachten', saxo: 'Met itsme; volgens Saxo meestal binnen enkele minuten tot 2 werkdagen' },
]

// Kosten van één aankoop per maand, zonder beurstaks (die is bij beide gelijk en hangt af van de ETF).
const bedrag = (n: number) => `€${n.toLocaleString('nl-BE')}`
const kosten = [150, 300, 1000, 2000, 5000].map(b => ({
  bedrag: bedrag(b),
  bolero: transactiekost(bolero.fees, b),
  saxoAuto: saxo.fees.autoinvestMonthly ?? 0,
  saxoLos: transactiekost(saxo.fees, b),
}))
// Eén grote order: hier kantelt het verschil, omdat Bolero tot €70.000 op €50 afgetopt is en Saxo een percentage rekent.
const groteOrders = [2500, 10000, 25000, 50000, 62500, 70000]
const eur = (n: number) => `€${n.toFixed(2).replace('.', ',')}`

// Rekenvoorbeeld per beleggersprofiel: makelaarsloon voor één jaar, berekend uit brokers.ts (zonder beurstaks, zonder verkopen).
// Amerikaanse aandelen: Bolero $5 per order tot $1.000 (KBC-persbericht 11/06/2025), Saxo 0,08% met minimum $1 (Saxo nl-be, 03/12/2026).
const BOLERO_VS_TOT_1000 = 5
const saxoVs = (bedrag: number) => Math.max(1, bedrag * 0.0008)
const usd = (n: number) => `$${n.toFixed(2).replace('.', ',')}`
type Profiel = { naam: string; wat: string; bolero: number; saxo: number; saxoUitleg: string; munt?: 'usd' }
const profielen: Profiel[] = [
  {
    naam: 'Maandelijks in één ETF',
    wat: '€100 per maand in 1 ETF op Euronext',
    bolero: 12 * transactiekost(bolero.fees, 100),
    saxo: 12 * Math.min(saxo.fees.autoinvestMonthly ?? Infinity, transactiekost(saxo.fees, 100)),
    saxoUitleg: 'AutoInvest of losse order',
  },
  {
    naam: 'Twee keer per jaar een grotere som',
    wat: '2 × per jaar €5.000 in ETF’s op Euronext',
    bolero: 2 * transactiekost(bolero.fees, 5000),
    saxo: 2 * transactiekost(saxo.fees, 5000),
    saxoUitleg: 'losse orders, 0,08% met minimum €2',
  },
  {
    naam: 'Losse aandelen op Euronext Brussel',
    wat: '6 aandelenorders per jaar van €2.000',
    bolero: 6 * aandelenKost(bolero.fees, 2000),
    saxo: 6 * aandelenKost(saxo.fees, 2000),
    saxoUitleg: '0,08% met minimum €2',
  },
  {
    naam: 'Amerikaanse aandelen',
    wat: '6 orders per jaar van $1.000 op NYSE of Nasdaq',
    bolero: 6 * BOLERO_VS_TOT_1000,
    saxo: 6 * saxoVs(1000),
    saxoUitleg: '0,08% met minimum $1, plus wisselkoerskost',
    munt: 'usd',
  },
  {
    naam: 'Eén grote order',
    wat: '1 order van €65.000 op Euronext',
    bolero: aandelenKost(bolero.fees, 65000),
    saxo: aandelenKost(saxo.fees, 65000),
    saxoUitleg: 'losse order, niveau Bronze',
  },
]
const OVERSTAP_LIJNEN = 5
const boleroVertrek = OVERSTAP_LIJNEN * 50 // Bolero S101: €50 per lijn naar een andere bank
const SAXO_OVERSTAP_MAX = 1000 // Saxo België, overstappen naar Saxo: tot €1.000 als transactietegoed

const faq = [
  {
    q: 'Is Bolero of Saxo goedkoper?',
    a: 'Voor één aankoop per maand is Saxo goedkoper: AutoInvest kost €2 per maand en een losse order 0,08% met minimum €2. Bolero rekent €2,50 tot €250, €5 tot €1.000 en €7,50 tot €2.500. Het verschil loopt van €6 per jaar (bij €150 per maand) tot €66 per jaar (bij €2.000 per maand). Enkel bij één order tussen €62.500 en €70.000 is Bolero goedkoper. De beurstaks is bij beide gelijk.',
  },
  {
    q: 'Wat is het verschil tussen Saxo AutoInvest en het spaarplan van Bolero?',
    a: 'Bij beide stort je zelf het geld op je beleggingsrekening, bijvoorbeeld met een doorlopende overschrijving; geen van beide werkt met een domiciliëring. Saxo AutoInvest kost €2 per maand voor de aankopen. Bij Bolero betaal je het gewone makelaarsloon per order. Bij beide koop je enkel hele stuks van een ETF.',
  },
  {
    q: 'Houden Bolero en Saxo de Belgische belastingen in?',
    a: 'Ja. Beide houden de beurstaks (TOB), de roerende voorheffing op dividenden, de Reynderstaks en sinds 2026 de meerwaardebelasting in. Je hoeft je rekening niet bij de Nationale Bank te melden. Bij de meerwaardebelasting houden ze 10% in zonder rekening te houden met je vrijstelling van €10.000; die vraag je zelf terug via je aangifte.',
  },
  {
    q: 'Heb ik bij Bolero en Saxo samen twee keer €10.000 vrijstelling?',
    a: 'Nee. Volgens Bolero geldt de vrijstelling per persoon, niet per rekening: €10.000 per jaar, samen voor al je rekeningen bij alle banken en brokers. Gehuwden onder het wettelijk stelsel hebben samen €20.000.',
  },
  {
    q: 'Kan ik de inhouding van de meerwaardebelasting bij Bolero of Saxo uitzetten?',
    a: 'Ja, bij beide kan een opt-out. Bij Bolero vraag je die per rekening aan in de app of op het platform (Instellingen, Opt-out meerwaardebelasting). Ze gaat meteen in, maar als je dit jaar al transacties deed pas op 1 januari van het volgende jaar. Bij Saxo loopt de termijn voor 2027 tot en met 31 december 2026; vanaf 1 januari 2027 ligt je keuze vast voor heel 2027. Met opt-out houdt de broker niets in en geef je je meerwaarden zelf aan in je personenbelasting.',
  },
  {
    q: 'Leent Saxo mijn aandelen uit?',
    a: 'Enkel als je daar zelf voor kiest: securities lending is bij Saxo opt-in. Bolero leent geen effecten uit.',
  },
  {
    q: 'Heeft Saxo een boete gekregen?',
    a: 'Ja. De Deense toezichthouder legde Saxo Bank in januari 2026 een administratieve boete van DKK 313 miljoen op voor tekortkomingen in de antiwitwascontroles (2021–2023); Saxo aanvaardde die. Bij Bolero vonden we geen publieke sanctie in de laatste 5 jaar. De boete weegt mee in onze veiligheidsscore; hoe, staat op de methodologiepagina.',
  },
  {
    q: 'Wat kost het om van Bolero of Saxo weg te gaan?',
    a: 'Bolero rekent €50 per lijn om effecten naar een andere bank over te zetten (gratis naar KBC of CBC). Saxo rekent €75 per lijn. Met 5 verschillende ETF’s is dat €250 bij Bolero en €375 bij Saxo.',
  },
  {
    q: 'Wat kost overstappen van Bolero naar Saxo?',
    a: 'Bolero rekent €50 per lijn om effecten naar een andere bank over te zetten (gratis enkel naar KBC of CBC); met 5 lijnen is dat €250. Saxo vergoedt de kosten van je vorige bank tot €1.000, maar als tegoed voor transactiekosten, niet in cash. Een overdracht duurt volgens Saxo gemiddeld 1 tot 2 maanden, en in die tijd kan je de effecten niet verkopen.',
  },
]

const bronnen: Bron[] = [
  { staaft: 'Transactiekosten, bewaarloon en overdracht Bolero', label: 'Bolero, tarievenlijst S101, geldig vanaf 11/06/2025 (gelezen 22/10/2026)', href: BRON.boleroTarieven },
  { staaft: 'Tarief tot $1.000 op Amerikaanse beurzen, Bolero', label: 'KBC, persbericht Bolero-tarieven, 11/06/2025 (gelezen 06/11/2026)', href: BRON.boleroPers },
  { staaft: 'Spaarplan, taksen, bescherming en securities lending Bolero', label: 'Curvo, Bolero review, 08/10/2026 (gelezen 22/10/2026)', href: BRON.boleroReview },
  { staaft: 'Transactiekosten, niveaus, bewaarloon, openen en toezicht Saxo', label: 'Saxo België, individuele rekening (gelezen 03/12/2026)', href: BRON.saxoRekening },
  { staaft: 'AutoInvest-kost Saxo', label: 'Saxo België, AutoInvest (gelezen 03/12/2026)', href: BRON.saxoAutoInvest },
  { staaft: 'Selectie ETF’s bij AutoInvest', label: 'Test-Aankoop, verwijzing naar artikel van 15/05/2025 op deze pagina (gelezen 06/11/2026; het aanbod kan intussen gewijzigd zijn)', href: BRON.autoInvestTA },
  { staaft: 'Overdrachtkost, securities lending, bescherming en hele stuks bij AutoInvest, Saxo', label: 'Curvo, Saxo Bank review, 03/09/2026 (gelezen 22/10/2026)', href: BRON.saxoReview },
  { staaft: 'Rekening openen, itsme, overdrachtkosten beide', label: 'Curvo, Bolero vs Saxo Bank, 03/09/2026 (gelezen 06/11/2026)', href: BRON.vergelijkingCurvo },
  { staaft: 'Inhouding 10% standaard, opt-out per rekening via app of platform, ingang (meteen of 1 januari volgend jaar), keuze loopt door, zelf aangeven bij opt-out', label: 'Bolero, bronheffing en opt-out (gelezen 31/12/2026)', href: BRON.boleroOptOut },
  { staaft: 'Inhouding vanaf 1/6/2026, vrijstelling zelf aanvragen in de aangifte, terugvragen in de aangifte van midden 2027', label: 'Bolero, meerwaardebelasting (laatste update 20/11/2026, gelezen 24/11/2026)', href: BRON.boleroMwb },
  { staaft: 'Vrijstelling €10.000 per persoon (niet per rekening), €20.000 voor gehuwden, overdracht max. €1.000 per jaar tot €15.000, minderwaarden enkel in de aangifte, hogere aankoopwaarde vóór 2026 zelf opgeven tot 31/12/2030', label: 'Bolero, vrijstelling en minderwaarde (gelezen 24/11/2026)', href: BRON.boleroVrijstelling },
  { staaft: 'Saxo: opt-out per rekening, waar je ze aanvraagt, deadline 31 december 2026 voor 2027', label: 'Saxo België, opt-in en opt-out (bijgewerkt 11/12/2026, gelezen 31/12/2026)', href: BRON.saxoOptOut },
  { staaft: 'Saxo houdt standaard in; opt-out-keuze geldt in principe voor het volledige jaar; vrijstelling terugvorderen via de aangifte', label: 'Saxo België, meerwaardebelasting (FAQ op basis van info van 31/03/2026, gelezen 24/11/2026)', href: BRON.saxoMwb },
  { staaft: 'Storting bij AutoInvest en Bolero-spaarplan', label: 'Curvo, ETF-spaarplannen in België, 27/07/2026 (gelezen 22/10/2026)', href: BRON.spaarplannen },
  { staaft: 'Overstappen naar Saxo: kosten van de vorige bank vergoed tot €1.000 als transactietegoed, 1 tot 2 maanden (buitenland 3 tot 6), effecten onderweg niet verkopen', label: 'Saxo België, overstappen naar Saxo (gelezen 03/12/2026)', href: BRON.saxoOverstap },
  { staaft: 'Wisselkoerskost Saxo: middenkoers plus of min 0,25%', label: 'Saxo België, commissies, kosten en margeschema (gelezen 03/12/2026)', href: BRON.saxoTarieven },
  ...saxo.veiligheid!.sancties.map(s => ({ staaft: 'Boete Saxo', label: `${s.bron.label} (gelezen 23/10/2026)`, href: s.bron.href })),
]

export default function BoleroVsSaxoPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd([{ label: 'Vergelijkingen', href: '/beste-broker-belgie' }, { label: 'Bolero vs Saxo' }])) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd({ headline: 'Bolero vs Saxo: kosten, spaarplan en belastingen vergeleken', description: DESCRIPTION, url: URL, datePublished: '2026-04-18', dateModified: NAGEKEKEN })) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faq.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
      }) }} />

      <div className="section-container py-10">
        <BreadcrumbNav items={[{ label: 'Vergelijkingen', href: '/beste-broker-belgie' }, { label: 'Bolero vs Saxo' }]} />

        <header className="mb-8">
          <h1 className="font-display text-3xl md:text-4xl font-bold text-primary mb-3">
            Bolero vs Saxo: kosten, spaarplan en belastingen vergeleken
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl mb-4">
            Bolero en Saxo houden allebei alle Belgische taksen voor je in en rekenen geen bewaarloon. De verschillen
            zitten in de transactiekosten, het spaarplan, het uitlenen van effecten, het toezicht en wat het kost om later te vertrekken.
            Vul hieronder je eigen bedragen in.
          </p>
          <LastUpdated date={NAGEKEKEN} label="Laatst nagekeken" />
        </header>

        <section className="card mb-10 border-l-4 border-l-accent" aria-labelledby="kort">
          <h2 id="kort" className="font-display text-xl font-bold text-primary mb-3">In het kort</h2>
          <ul className="text-sm text-gray-700 space-y-2 list-disc pl-5">
            <li><strong>Kosten:</strong> Saxo rekent 0,08% (minimum €2) per order of €2 per maand met AutoInvest. Bolero rekent €2,50 tot €7,50 per order tot €2.500. Bij één aankoop per maand is Saxo €6 tot €66 per jaar goedkoper. Enkel bij één order tussen €62.500 en €70.000 is Bolero goedkoper.</li>
            <li><strong>Spaarplan:</strong> bij beide stort je zelf het geld. AutoInvest kost een vaste €2 per maand; bij Bolero betaal je per order. Bij beide koop je enkel hele stuks.</li>
            <li><strong>Uitlenen van effecten:</strong> Bolero doet het niet; bij Saxo enkel als je zelf opt-in kiest.</li>
            <li><strong>Meerwaardebelasting:</strong> beide houden 10% in, maar zonder rekening te houden met je vrijstelling van €10.000; die geldt één keer voor al je rekeningen samen. Uitzetten (opt-out) kan bij beide. <a href="#meerwaardebelasting" className="text-accent hover:underline">Lees de drie valkuilen</a>.</li>
            <li><strong>Vertrekken:</strong> overzetten kost €50 per lijn bij Bolero en €75 per lijn bij Saxo.</li>
            <li><strong>Toezicht:</strong> Bolero is een merk van KBC Bank, met Belgische vergunning. Saxo is een Deense bank met een Belgisch bijkantoor en kreeg in januari 2026 een boete van de Deense toezichthouder.</li>
          </ul>
          <RekeningOpenen brokers={[bolero, saxo]} bron="bolero-vs-saxo-kort" className="mt-5" />
        </section>

        <section className="card mb-10" aria-labelledby="rekenhulp">
          <h2 id="rekenhulp" className="font-display text-xl font-bold text-primary mb-2">Reken het zelf na: wat betaal jij bij Bolero en bij Saxo?</h2>
          <p className="text-sm text-gray-600 mb-4">
            Met de Euronext-tarieven uit de tabel hieronder. Je gegevens blijven in je browser. Dit is een rekenvoorbeeld, geen advies.
          </p>
          <SaxoRekenhulp saxo={saxo} ander={bolero} anderKleur="text-red-600" bron="bolero-vs-saxo-reken" />
        </section>

        <section className="card mb-10">
          <h2 className="font-display text-xl font-bold text-primary mb-4">Vergelijkingstabel Bolero en Saxo</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="border-b border-gray-100">
                <tr>
                  <th scope="col" className="w-1/2 text-left py-3 pr-2 font-semibold text-red-600">Bolero</th>
                  <th scope="col" className="w-1/2 text-left py-3 pl-2 font-semibold text-blue-700">Saxo</th>
                </tr>
              </thead>
              {rows.map(({ label, bolero: vb, saxo: vs }) => (
                <tbody key={label} className="border-b border-gray-50">
                  <tr>
                    <th scope="rowgroup" colSpan={2} className="pt-3 pb-1 text-left font-medium text-gray-700">{label}</th>
                  </tr>
                  <tr>
                    <td className="pb-3 pr-2 text-gray-600 align-top">{vb}</td>
                    <td className="pb-3 pl-2 text-gray-600 align-top">{vs}</td>
                  </tr>
                </tbody>
              ))}
            </table>
          </div>
          <p className="text-xs text-gray-400 mt-3">Tarieven exclusief beurstaks. Bronnen onderaan deze pagina, met de datum waarop we ze lazen. Wisselkoerskosten vergelijken we hier niet.</p>
          <RekeningOpenen brokers={[bolero, saxo]} bron="bolero-vs-saxo-tabel" className="mt-5" />
        </section>

        <section className="card mb-10">
          <h2 className="font-display text-xl font-bold text-primary mb-2">Wat kost één aankoop per maand?</h2>
          <p className="text-sm text-gray-600 mb-4">Makelaarsloon voor één ETF-aankoop per maand op Euronext, zonder beurstaks (die is bij beide brokers gelijk).</p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="border-b border-gray-100">
                <tr>
                  <th scope="col" className="text-left py-3 text-gray-600 font-semibold">Per maand</th>
                  <th scope="col" className="text-center py-3 font-semibold text-red-600">Bolero</th>
                  <th scope="col" className="text-center py-3 font-semibold text-blue-700">Saxo Auto&shy;Invest</th>
                  <th scope="col" className="text-center py-3 font-semibold text-blue-700">Saxo order</th>
                  <th scope="col" className="text-center py-3 text-gray-600 font-semibold">Per jaar*</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {kosten.map(k => (
                  <tr key={k.bedrag}>
                    <th scope="row" className="py-2.5 text-left font-medium text-gray-700">{k.bedrag}</th>
                    <td className="py-2.5 text-center text-gray-600">{eur(k.bolero)}</td>
                    <td className="py-2.5 text-center text-gray-600">{eur(k.saxoAuto)}</td>
                    <td className="py-2.5 text-center text-gray-600">{eur(k.saxoLos)}</td>
                    <td className="py-2.5 text-center text-gray-700 font-medium">{eur((k.bolero - Math.min(k.saxoAuto, k.saxoLos)) * 12)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-gray-400 mt-3">* Verschil per jaar: Bolero min de goedkoopste Saxo-optie, × 12 maanden. Saxo order = losse order, 0,08% met minimum €2. Verkopen kost bij AutoInvest het gewone tarief (minimum €2 per ETF).</p>
        </section>

        <section className="card mb-10">
          <h2 className="font-display text-xl font-bold text-primary mb-2">Bij grote orders: wanneer is Bolero goedkoper?</h2>
          <p className="text-sm text-gray-600 mb-4">
            Bolero rekent per schijf en stopt tot €70.000 op €50. Saxo rekent een percentage. Daardoor kantelt het verschil net boven €62.500.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="border-b border-gray-100">
                <tr>
                  <th scope="col" className="text-left py-3 text-gray-600 font-semibold">Eén order van</th>
                  <th scope="col" className="text-center py-3 font-semibold text-red-600">Bolero</th>
                  <th scope="col" className="text-center py-3 font-semibold text-blue-700">Saxo</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {groteOrders.map(b => (
                  <tr key={b}>
                    <th scope="row" className="py-2.5 text-left font-medium text-gray-700">{bedrag(b)}</th>
                    <td className="py-2.5 text-center text-gray-600">{eur(aandelenKost(bolero.fees, b))}</td>
                    <td className="py-2.5 text-center text-gray-600">{eur(aandelenKost(saxo.fees, b))}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-gray-400 mt-3">Aandelen en ETF’s op Euronext, zonder beurstaks, Saxo op niveau Bronze. Op Silver (vanaf €200.000 vermogen) rekent Saxo 0,05%, en is Saxo ook bij deze orders goedkoper.</p>
        </section>

        <section className="card mb-10" aria-labelledby="profielen">
          <h2 id="profielen" className="font-display text-xl font-bold text-primary mb-2">Rekenvoorbeeld: welk beleggersprofiel ben jij?</h2>
          <p className="text-sm text-gray-600 mb-4">
            Wat je in een jaar aan makelaarsloon betaalt, hangt minder af van hoeveel je belegt dan van hoe je het doet: hoeveel orders,
            hoeveel verschillende ETF’s, en hoe groot elke order is. Vijf voorbeelden, berekend met de tarieven uit de vergelijkingstabel.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm table-fixed break-words hyphens-auto">
              <thead className="border-b border-gray-100">
                <tr>
                  <th scope="col" className="w-[46%] text-left py-3 pr-2 text-gray-600 font-semibold">Profiel</th>
                  <th scope="col" className="text-center py-3 font-semibold text-red-600">Bolero per jaar</th>
                  <th scope="col" className="text-center py-3 font-semibold text-blue-700">Saxo per jaar</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {profielen.map(p => (
                  <tr key={p.naam}>
                    <th scope="row" className="py-2.5 pr-2 text-left align-top">
                      <span className="block font-medium text-gray-700">{p.naam}</span>
                      <span className="block text-xs font-normal text-gray-500">{p.wat}</span>
                    </th>
                    <td className={`py-2.5 text-center align-top ${p.bolero < p.saxo ? 'font-semibold text-gray-800' : 'text-gray-600'}`}>{p.munt === 'usd' ? usd(p.bolero) : eur(p.bolero)}</td>
                    <td className={`py-2.5 text-center align-top ${p.saxo < p.bolero ? 'font-semibold text-gray-800' : 'text-gray-600'}`}>
                      {p.munt === 'usd' ? usd(p.saxo) : eur(p.saxo)}
                      <span className="block text-xs font-normal text-gray-500">{p.saxoUitleg}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-gray-400 mt-3">
            Makelaarsloon per jaar voor aankopen, zonder beurstaks (bij beide gelijk) en zonder verkopen. Saxo op niveau Bronze.
            Amerikaanse aandelen in dollar; daar komt bij Saxo een wisselkoerskost van 0,25% bij als je euro’s omzet (die van Bolero
            vergelijken we hier niet). Bij AutoInvest en bij Bolero koop je enkel hele stuks: de ETF-prijs moet onder je maandbedrag liggen.
            Tarieven Saxo nagelezen op 03/12/2026. Tarieven Bolero uit de tarievenlijst S101 (geldig vanaf 11/06/2025, gelezen 22/10/2026)
            en het KBC-persbericht (gelezen 06/11/2026); bolero.be konden we op 03/12/2026 niet opnieuw openen.
            Rekenvoorbeeld, geen advies.
          </p>

          <h3 className="font-semibold text-primary mt-6 mb-2">Ben je al klant bij Bolero en wil je overstappen?</h3>
          <p className="text-sm text-gray-700">
            Bolero rekent {eur(50)} per lijn om je effecten naar een andere bank over te zetten (gratis enkel naar KBC of CBC). Met{' '}
            {OVERSTAP_LIJNEN} verschillende ETF’s of aandelen is dat {eur(boleroVertrek)}. Saxo vergoedt de kosten van je vorige bank tot{' '}
            {eur(SAXO_OVERSTAP_MAX)}, maar <strong>als tegoed voor transactiekosten, niet in cash</strong>. Dat tegoed gebruik je dus enkel
            als je daarna bij Saxo orders plaatst. Reken ook op 1 tot 2 maanden overdrachtstijd, waarin je de effecten niet kan verkopen.
            Of Bolero een gelijkaardige vergoeding geeft voor wie van Saxo naar Bolero gaat, staat niet in onze bronnen.
            Wie wil vertrekken bij Saxo, betaalt daar {eur(75)} per lijn.
          </p>
          <p className="text-sm text-gray-700 mt-2">
            Hoe de overstap praktisch verloopt, lees je op{' '}
            <Link href="/belgie/saxo-rekening-openen#overstappen" className="text-accent hover:underline">Saxo-rekening openen: je beleggingen meenemen</Link>.
          </p>
          <RekeningOpenen brokers={[bolero, saxo]} bron="bolero-vs-saxo-profielen" className="mt-5" />
        </section>

        <section className="card mb-10 border-l-4 border-l-accent" aria-labelledby="alternatief">
          <h2 id="alternatief" className="font-display text-xl font-bold text-primary mb-2">Koop je enkel ETF’s en plaats je zelf je orders?</h2>
          <p className="text-sm text-gray-700 mb-3">
            Dan is er een derde optie: MeDirect rekent {eur(medirect.fees.etfStandard ?? 0)} makelaarsloon per ETF-aankoop. Daar staat tegenover
            dat MeDirect geen ETF-spaarplan heeft en dat aandelen minimaal €2,50 per order kosten. Vergelijk het in{' '}
            <Link href="/vergelijking/saxo-vs-medirect" className="text-accent hover:underline">Saxo vs MeDirect</Link> of lees de{' '}
            <Link href="/reviews/medirect" className="text-accent hover:underline">review van MeDirect</Link>.
          </p>
          <a href={goLink(medirect.id, 'bolero-vs-saxo-alternatief')} target="_blank" rel="sponsored nofollow noopener" className="btn-outline justify-center text-center py-3">Naar MeDirect →</a>
          <AffiliateLabel broker={medirect} />
          <p className="text-xs text-gray-400 mt-2">MeDirect en Saxo zijn betaalde samenwerkingen; Bolero is dat op dit moment niet. Geen gekochte posities: de volgorde op deze site volgt onze vaste score, ook bij brokers waarmee we samenwerken.</p>
        </section>

        <div className="prose-custom max-w-3xl mb-10">
          <h2>Spaarplan: Saxo AutoInvest of periodiek beleggen bij Bolero</h2>
          <p>
            Bij <strong>Saxo AutoInvest</strong> kies je een of meer ETF’s en een maandbedrag. Saxo koopt elke maand op een vaste dag,
            als er genoeg geld op je rekening staat. Je betaalt €2 per maand voor die aankopen, ongeacht het bedrag en het aantal ETF’s.
            Je kiest uit een selectie: Test-Aankoop noemde er in mei 2025 een 80-tal, dus kijk vooraf na of jouw ETF erbij zit.
          </p>
          <p>
            Bij <strong>Bolero</strong> plan je een herhalende order (maandelijks tot jaarlijks). Je koopt enkel hele stuks van een ETF
            en betaalt het gewone makelaarsloon per order. Ook hier zet je het geld zelf op je rekening.
          </p>
          <p>
            Vooral bij meerdere ETF’s telt dat: €300 per maand verdeeld over 3 ETF’s kost bij Bolero 3 × €2,50 = €90 per jaar,
            bij Saxo AutoInvest €24 per jaar. En omdat je bij beide enkel hele stuks koopt, moet je maandbedrag per ETF minstens de prijs van één stuk halen.
          </p>
          <p>
            Geen van beide trekt het geld automatisch van je gewone bankrekening via een domiciliëring. Een doorlopende overschrijving
            bij je eigen bank lost dat op.
          </p>

          <h2>Belastingen: wat regelen ze voor jou?</h2>
          <p>
            Beide brokers houden de <Link href="/belgie/tob-uitleg">beurstaks (TOB)</Link>, de roerende voorheffing, de Reynderstaks en de
            meerwaardebelasting in. Je rekening is Belgisch, dus je hoeft ze niet bij de Nationale Bank te melden. Meer over de nieuwe taks:
            {' '}<Link href="/broker-meerwaardebelasting-2026">meerwaardebelasting 2026 bij brokers</Link>.
          </p>

          <h2 id="meerwaardebelasting">Meerwaardebelasting: laten inhouden of zelf aangeven?</h2>
          <p>
            Hier lijken Bolero en Saxo op elkaar, maar er zitten drie valkuilen in die je bij geen van beide vanzelf opgelost krijgt.
          </p>
          <ul>
            <li>
              <strong>De inhouding kent je vrijstelling niet.</strong> Beide houden standaard 10% in op elke meerwaarde, ook als je
              onder de vrijstelling van €10.000 per jaar blijft. Wat te veel is ingehouden, vraag je zelf terug via je
              belastingaangifte; voor 2026 is dat de aangifte van midden 2027.
            </li>
            <li>
              <strong>Twee brokers, één vrijstelling.</strong> Heb je zowel Bolero als Saxo, dan heb je niet twee keer €10.000: de
              vrijstelling geldt per persoon, voor al je rekeningen samen (gehuwden onder het wettelijk stelsel: €20.000). Wat je
              niet gebruikt, schuift grotendeels niet door (enkel het ongebruikte deel van de eerste €1.000):{' '}
              <Link href="/belgie/belastingvrij-verkopen-voor-31-december">zo werkt de vrijstelling per jaar</Link>.
            </li>
            <li>
              <strong>Minderwaarden en oude aankopen regel je zelf.</strong> Verliezen verrekenen gebeurt enkel in je aangifte, niet bij de
              broker. En kocht je vóór 2026 en was je belegging op 31 december 2025 minder waard dan je aankoopprijs, dan geef je die hogere
              aankoopprijs zelf op (kan voor verkopen tot eind 2030), ook als de broker inhoudt.
            </li>
          </ul>
          <p>
            <strong>Wil je de inhouding uitzetten?</strong> Dat heet opt-out en kan bij beide. Bij Bolero vraag je het per rekening aan in de
            app of op het platform (Instellingen, Opt-out meerwaardebelasting). De opt-out gaat meteen in; deed je dit jaar al
            transacties, dan pas op 1 januari van het volgende jaar. De keuze loopt door tot je ze zelf wijzigt. Bij Saxo kies je ook per
            rekening (mannetje, Producten en diensten, Meerwaardebelasting), maar telkens voor een heel jaar: de termijn voor 2027 loopt
            tot en met 31 december 2026. Vanaf 1 januari 2027 ligt je keuze vast voor heel 2027.
          </p>
          <p>
            Met opt-out houdt de broker niets in en geef je je meerwaarden zelf aan. Beide geven je een overzicht van je gerealiseerde
            meer- en minderwaarden, maar de berekening per verkoop (en de vrijstelling over meerdere rekeningen) doe je dan zelf.
            Wie dat niet met de hand wil doen, kan een rekentool gebruiken, zoals die hieronder.
          </p>
          <KrososBlok bron="bolero-vs-saxo" />

          <h2>Securities lending en bescherming</h2>
          <p>
            Bolero leent geen effecten uit. Bij Saxo gebeurt dat enkel als je er zelf voor kiest. Bij beide is je cash beschermd tot
            €100.000 en zijn je effecten via een beleggersbeschermingsfonds gedekt tot €20.000 als de broker failliet gaat. Die
            bescherming dekt geen koersverliezen.
          </p>

          <h2>Voor wie is welk verschil belangrijk?</h2>
          <ul>
            <li><strong>Je belegt een vast bedrag per maand:</strong> het kostenverschil hierboven is het belangrijkste. Saxo is bij elk maandbedrag in de tabel goedkoper.</li>
            <li><strong>Je plaatst af en toe één grote order:</strong> tussen €62.500 en €70.000 is Bolero goedkoper; bij kleinere orders is dat Saxo.</li>
            <li><strong>Je hecht aan een Belgische vergunning:</strong> Bolero is een merk van KBC Bank. Saxo is een Deense bank met een Belgisch bijkantoor, en kreeg in 2026 een boete van de Deense toezichthouder.</li>
            <li><strong>Je wil geen uitlening van je effecten:</strong> bij Bolero is dat uitgesloten; bij Saxo laat je de opt-in gewoon uit.</li>
            <li><strong>Je bent al klant bij KBC of CBC:</strong> effecten overzetten naar KBC/CBC is bij Bolero gratis.</li>
            <li><strong>Je wil de meerwaardebelasting zelf aangeven:</strong> bij Bolero zet je de inhouding per rekening uit in de app; bij Saxo kan het ook. Kijk dan wel <a href="#meerwaardebelasting">de drie valkuilen</a> na.</li>
            <li><strong>Je wil later misschien overstappen:</strong> reken met €50 (Bolero) of €75 (Saxo) per lijn.</li>
          </ul>
          <RekeningOpenen brokers={[bolero, saxo]} bron="bolero-vs-saxo-conclusie" className="my-6" />
          <p>
            Meer details: <Link href="/reviews/bolero">review van Bolero</Link>, <Link href="/belgie/bolero-kosten">alle kosten van Bolero</Link>, <Link href="/reviews/saxo-bank-belgie">review van Saxo</Link>,{' '}
            <Link href="/belgie/saxo-kosten">alle kosten van Saxo</Link>{' '}
            en <Link href="/vergelijking/saxo-vs-medirect">Saxo vs MeDirect</Link>.
          </p>
          <p>
            Kies je voor Saxo? Op <Link href="/belgie/saxo-rekening-openen">Saxo-rekening openen, stap voor stap</Link> lees je
            wat je nodig hebt, hoe lang het duurt en wat je eerste aankoop kost.
          </p>
        </div>

        <section className="mb-10">
          <h2 className="font-display text-2xl font-bold text-primary mb-5">Veelgestelde vragen over Bolero en Saxo</h2>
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

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          {[bolero, saxo].map(broker => (
            broker.affiliateUrl && (
              <div key={broker.id} className="card flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="font-semibold text-primary">{broker.name}</p>
                  <p className="text-sm text-gray-500">{broker.tagline}</p>
                  <AffiliateLabel broker={broker} />
                </div>
                <a href={goLink(broker.id, 'bolero-vs-saxo')} target="_blank" rel="sponsored nofollow noopener" className="btn-primary flex-shrink-0 text-sm py-2">Rekening openen bij {knopNaam(broker)} →</a>
              </div>
            )
          ))}
        </div>
      </div>
    </>
  )
}
