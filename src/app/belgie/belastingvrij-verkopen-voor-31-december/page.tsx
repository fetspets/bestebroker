import type { Metadata } from 'next'
import Link from 'next/link'
import { LastUpdated } from '@/components/ui/LastUpdated'
import { BreadcrumbNav, breadcrumbJsonLd } from '@/components/layout/BreadcrumbNav'
import { Bronnen, type Bron } from '@/components/ui/Bronnen'
import { partners } from '@/data/partners'
import { goLink } from '@/lib/affiliateLinks'
import { brokers, type Broker } from '@/data/brokers'
import { BrokerSnelkeuze } from '@/components/broker/BrokerSnelkeuze'

const GEPUBLICEERD = '2026-11-26'
const NAGEKEKEN = '2026-12-31'
const URL = 'https://www.bestebroker.be/belgie/belastingvrij-verkopen-voor-31-december'
const TITLE = 'Belastingvrij verkopen: wat neem je mee van 2026 naar 2027?'
const DESCRIPTION =
  'Je vrijstelling van €10.000 meerwaarde schuift amper door naar het volgende jaar. Zo werkt ze voor alleenstaanden en koppels, en dit doet je broker níet.'

const BRON = {
  bolero: 'https://www.bolero.be/nl/lp/meerwaardebelasting/vrijstelling-en-minderwaarde',
  belfius: 'https://www.belfius.be/retail/nl/producten/sparen-beleggen/info-publicaties/meerwaardebelasting/index.aspx',
  argenta: 'https://www.argenta.be/nl/beleggen/nieuws-over-beleggen/2026/meerwaardebelasting.html',
  kpmg: 'https://kpmg.com/be/nl/insights/my-tax-compass-de-trends-die-op-uw-fiscale-radar-moeten-staan/people-services-updates/meerwaardebelasting-goedgekeurd-door-het-parlement.html',
  saxoOptOut: 'https://www.help.saxo/hc/nl-be/articles/36192904266525-Meerwaardebelasting-en-opt-out-hoe-maak-ik-een-keuze',
  boleroOptOut: 'https://www.bolero.be/nl/lp/meerwaardebelasting/bronheffing-en-opt-out',
  curvoSaxo: 'https://curvo.eu/nl/artikel/saxo-bank-review',
  wikifin: 'https://www.wikifin.be/nl/de-meerwaardebelasting',
  testAankoop: 'https://www.test-aankoop.be/invest/beleggen/fiscaliteit-and-rechten/artikels/2026/12/meerwaardebelasting-2027-keuze-opt-in-opt-out',
  fod: 'https://fin.belgium.be/nl/particulieren/belastingaangifte/inkomsten/meerwaardebelasting',
}

const bronnen: Bron[] = [
  { staaft: 'Ongebruikt deel van de eerste schijf van €1.000 schuift door, vijf jaar, tot €15.000; voorbeeld: €200 meerwaarde in 2026 = €800 overdracht; bedragen gelden voor inkomsten van 2026', label: 'Wikifin (FSMA), de meerwaardebelasting (aangepast 15/12/2026, gelezen 31/12/2026)', href: BRON.wikifin },
  { staaft: 'Bedrag van €10.000 geldt in 2026 en wordt elk jaar geïndexeerd; opt-in of opt-out geldt voor een heel jaar; banken hebben eigen termijnen', label: 'Test-Aankoop, meerwaardebelasting 2027: opt-in of opt-out? (15/12/2026)', href: BRON.testAankoop },
  { staaft: 'Vrijstelling €10.000 per persoon, enkel via je eigen aangifte; gehuwden onder het wettelijk stelsel €20.000; enkel het ongebruikte deel van de eerste schijf van €1.000 is overdraagbaar, maximaal vijf jaar, tot €15.000; minderwaarden niet overdraagbaar, enkel vanaf 2026; startwaarde 31/12/2025, hogere aankoopprijs tot 31/12/2030; de bank houdt geen rekening met minderwaarden', label: 'Bolero, vrijstelling en minderwaarde (gelezen 26/11/2026)', href: BRON.bolero },
  { staaft: '€10.000 in 2026, jaarlijks geïndexeerd; eerst de overgedragen vrijstelling, dan die van het jaar; wie een deel van de eerste €1.000 gebruikt, schuift niets meer door; elke echtgenoot een eigen vrijstelling, voor de helft van de meerwaarden; bank rekent op het totaal van een gezamenlijke rekening; bank houdt in zonder vrijstelling, minderwaarden of hogere historische waarde; opt-out per jaar', label: 'Belfius, meerwaardebelasting (laatste update 15/06/2026)', href: BRON.belfius },
  { staaft: 'Vrijstelling per persoon via de aangifte, ook bij opt-in; gehuwd onder een gemeenschapsstelsel: elk een vrijstelling, ook als de rekening op één naam staat; minderwaarden enkel in hetzelfde jaar; terugkrijgen van te veel ingehouden taks kan tot 2 jaar duren', label: 'Argenta, meerwaardebelasting (laatste update 23/04/2026)', href: BRON.argenta },
  { staaft: 'Jaarlijkse vrijstelling €10.000 met overdraagbaarheid van maximaal €5.000 over vijf jaar; wet gestemd op 3 april 2026', label: 'KPMG, meerwaardebelasting goedgekeurd door het parlement', href: BRON.kpmg },
  { staaft: 'Saxo: keuze opt-out voor 2027 wijzigen tot en met 31 december 2026', label: 'Saxo België, opt-in en opt-out (bijgewerkt 11/12/2026, gelezen 31/12/2026)', href: BRON.saxoOptOut },
  { staaft: 'Bolero: opt-out gaat meteen in als je dat jaar nog geen transactie deed, anders op 1 januari van het volgende jaar', label: 'Bolero, bronheffing en opt-out (gelezen 31/12/2026)', href: BRON.boleroOptOut },
  { staaft: 'Terugbetaling van de ingehouden meerwaardebelasting kan tot 2,5 jaar duren (Saxo)', label: 'Curvo, Saxo review (24/11/2026)', href: BRON.curvoSaxo },
]

const eur = (n: number) =>
  new Intl.NumberFormat('nl-BE', { style: 'currency', currency: 'EUR', minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(n)

const opScore = [...brokers].sort((a, b) => b.rating - a.rating)
/** Wat elke broker met de meerwaardebelasting doet: stand volgens brokers.ts en de bronnen onderaan. */
const mwbFeit = (b: Broker) => {
  if (!b.taxes.capitalGainsTax) return 'Houdt geen meerwaardebelasting in: je geeft ze zelf aan.'
  if (b.id === 'trade-republic') return 'Houdt enkel 10% in als je dat zelf aanzet (opt-in).'
  if (b.id === 'saxo') return 'Houdt 10% in. Uitzetten kan per kalenderjaar; de termijn voor 2027 loopt tot en met 31/12/2026.'
  if (b.id === 'bolero') return 'Houdt 10% in. Uitzetten kan, vóór je eerste transactie van het jaar.'
  return 'Houdt 10% in; uitzetten (opt-out) kan.'
}

const TARIEF = 0.1
const VRIJ = 10000 // bedrag 2026 (Belfius); vanaf 2027 geïndexeerd, bedrag 2027 niet gevonden op 31/12/2026
const OVERDRACHT_MAX = 1000

// Voorbeeld 1: alleenstaande met €14.000 meerwaarde sinds 31/12/2025
const MW1 = 14000
const taksAlles2026 = Math.max(0, MW1 - VRIJ) * TARIEF
const helft = MW1 / 2
const taksGespreid = Math.max(0, helft - VRIJ) * TARIEF * 2
// Enkel het ongebruikte deel van de eerste schijf van €1.000 schuift door (Bolero, Belfius)
const overgedragen = Math.max(0, OVERDRACHT_MAX - helft)

// Voorbeeld 2: gehuwd koppel, gezamenlijke rekening, €18.000 meerwaarde in 2026
const MW2 = 18000
const perPartner = MW2 / 2
const ingehouden2 = MW2 * TARIEF
const EXTRA = 3000 // An verkocht daarnaast nog iets met winst op haar eigen rekening

const faq = [
  {
    q: 'Hoeveel meerwaarde is belastingvrij in 2026 en 2027?',
    a: `In 2026: €10.000 per persoon, voor al je rekeningen samen. Voor gehuwden onder het wettelijk stelsel is dat samen €20.000. Voor 2027 wordt het bedrag geïndexeerd; het nieuwe bedrag vonden we op 31 december 2026 nog niet. Daar komt maximaal €1.000 bij die je in 2026 niet gebruikte.`,
  },
  {
    q: 'Wat gebeurt er met de vrijstelling die ik niet gebruik?',
    a: `Enkel wat je van de eerste schijf van €1.000 niet gebruikt, schuift door naar het volgende jaar. De rest vervalt. Realiseer je in 2026 bijvoorbeeld €200 meerwaarde, dan gaat er €800 mee naar 2027. Realiseer je €1.000 of meer, dan schuift er niets door. Wie vijf jaar na elkaar niets realiseert, komt zo op maximaal €15.000.`,
  },
  {
    q: 'Houdt mijn bank of broker rekening met de vrijstelling?',
    a: 'Nee. Belgische banken en brokers houden standaard 10% in op elke meerwaarde, zonder rekening te houden met je vrijstelling of met verliezen. De vrijstelling vraag je zelf aan in je belastingaangifte; wat te veel is ingehouden, krijg je zo terug. Volgens Argenta kan dat tot 2 jaar duren, volgens Curvo bij Saxo tot 2,5 jaar.',
  },
  {
    q: 'Heeft een koppel twee vrijstellingen?',
    a: 'Gehuwden hebben elk een eigen vrijstelling van €10.000. Volgens Argenta geldt dat bij een gemeenschapsstelsel ook als de rekening op naam van één partner staat. Bij een gezamenlijke rekening telt de meerwaarde volgens Belfius voor elk voor de helft.',
  },
  {
    q: 'Mag ik verliezen meenemen naar volgend jaar?',
    a: 'Nee. Minderwaarden mag je enkel aftrekken van meerwaarden uit hetzelfde jaar, en enkel als je ze vanaf 1 januari 2026 realiseerde. Verliezen overdragen naar een volgend jaar kan niet.',
  },
]

const articleJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: TITLE,
  description: DESCRIPTION,
  inLanguage: 'nl-BE',
  datePublished: GEPUBLICEERD,
  dateModified: NAGEKEKEN,
  mainEntityOfPage: URL,
  author: { '@type': 'Person', name: 'Stef', url: 'https://www.bestebroker.be/over-mij' },
  publisher: { '@type': 'Organization', name: 'BesteBroker.be', url: 'https://www.bestebroker.be' },
}

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faq.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
}

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  openGraph: { title: TITLE, description: DESCRIPTION, url: URL, locale: 'nl_BE', type: 'article' },
  alternates: { canonical: URL },
}

const krosos = partners.find(p => p.id === 'krosos-eindejaar')

function KrososEindejaar() {
  if (!krosos || !krosos.affiliateActive) return null
  return (
    <aside className="not-prose my-6 rounded-xl border border-gray-200 bg-white p-4 sm:p-5 text-sm" aria-label="Betaalde samenwerking: Krosos">
      <p className="mb-2">
        <span className="inline-block rounded bg-gray-100 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-gray-600">
          Betaalde samenwerking
        </span>
      </p>
      <p className="font-semibold text-primary text-base mb-1">Reken uit hoeveel je nog belastingvrij kan verkopen</p>
      <p className="text-gray-700 leading-relaxed mb-2">
        <strong>Krosos</strong> heeft een gratis rekenhulp die uitrekent hoeveel meerwaarde je dit jaar nog kan realiseren
        binnen je vrijstelling. De knop opent eerst een ingevuld voorbeeld; vervang de bedragen daarna door je eigen cijfers.
        Wie de berekening per verkoop wil laten bijhouden voor de aangifte, kan de betalende app van Krosos gebruiken.
      </p>
      {krosos.kortingscode && (
        <p className="text-gray-700 leading-relaxed mb-3">
          De app kost €60 per jaar of €6 per maand (btw inbegrepen), met 14 dagen gratis proef. Met de code{' '}
          <strong className="font-mono">{krosos.kortingscode}</strong> krijg je de eerste 12 maanden 20% korting. Prijs en
          voorwaarden volgens Krosos op 16/11/2026; de actuele stand staat op hun site.
        </p>
      )}
      <a
        href={goLink(krosos.id, 'eindejaar')}
        target="_blank"
        rel="sponsored nofollow noopener"
        className="btn-primary text-sm py-2 min-h-[44px] inline-flex items-center justify-center w-full sm:w-auto"
      >
        Naar de gratis rekenhulp van Krosos →
      </a>
      <p className="text-[11px] leading-tight text-gray-500 mt-2">
        Affiliate-link · betaalde samenwerking: neem je via deze link een betalend abonnement, dan krijgt BesteBroker.be een
        deel van wat je het eerste jaar betaalt. Jij betaalt daardoor niets extra.{' '}
        <Link href="/disclaimer#affiliate" className="underline hover:text-accent">Wat betekent dit?</Link>{' '}
        Geen fiscaal advies: kijk de berekening na of vraag raad aan een boekhouder.
      </p>
    </aside>
  )
}

export default function BelastingvrijVerkopenPage() {
  const crumbs = [{ label: 'België fiscaal', href: '/belgie/meerwaardebelasting-2026-uitleg' }, { label: 'Belastingvrij verkopen' }]
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd(crumbs)) }} />

      <div className="section-container py-10">
        <BreadcrumbNav items={crumbs} />

        <header className="mb-8">
          <h1 className="font-display text-3xl md:text-4xl font-bold text-primary mb-3">
            Belastingvrij verkopen: hoe werkt de vrijstelling van €10.000?
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl mb-4">
            Sinds 2026 betaal je 10% meerwaardebelasting, maar de eerste €10.000 meerwaarde per persoon per jaar is vrijgesteld.
            Wat je in een jaar niet gebruikt, gaat op 31 december grotendeels verloren. Hieronder lees je wat je van 2026 naar 2027
            meeneemt, wat je broker wel en niet doet, en twee rekenvoorbeelden.
          </p>
          <LastUpdated date={NAGEKEKEN} label="Laatst nagekeken" />
        </header>

        <section className="card mb-8 border-l-4 border-l-accent max-w-3xl" aria-labelledby="kort">
          <h2 id="kort" className="font-display text-xl font-bold text-primary mb-3">In het kort</h2>
          <ul className="text-sm text-gray-700 space-y-2 list-disc pl-5">
            <li><strong>€10.000 per persoon per jaar</strong>, voor al je rekeningen samen. Gehuwden: elk €10.000.</li>
            <li><strong>Niet gebruikt = grotendeels weg:</strong> enkel het ongebruikte deel van de eerste €1.000 schuift door. Realiseer je €1.000 of meer, dan schuift er niets door.</li>
            <li><strong>Je broker kent je vrijstelling niet.</strong> Hij houdt 10% in; je vraagt het terug via je aangifte. <a href="#broker" className="text-accent hover:underline">Wat elke broker doet</a>.</li>
            <li>Dit is uitleg over de regel, <strong>geen advies om te verkopen</strong>. Verkopen kost ook beurstaks en makelaarsloon.</li>
          </ul>
        </section>

        <div className="prose-custom max-w-3xl mb-10">
          <h2 id="regel">De regel: €10.000 per persoon, per kalenderjaar</h2>
          <p>
            Op meerwaarden op financiële activa (aandelen, ETF&apos;s, fondsen, obligaties, crypto) betaal je sinds 1 januari 2026
            10% belasting. De eerste <strong>€10.000 meerwaarde per jaar</strong> is vrijgesteld. Dat bedrag geldt voor 2026 en wordt
            elk jaar geïndexeerd; het bedrag voor 2027 vonden we op 31 december 2026 nog niet. Het geldt <strong>per persoon</strong>, niet per rekening: heb je een rekening bij twee brokers,
            dan heb je samen één keer €10.000.
          </p>
          <p>
            De meerwaarde reken je vanaf de slotkoers van 31 december 2025 voor wat je vóór 2026 kocht. Was je echte aankoopprijs
            hoger, dan mag je die gebruiken voor verkopen tot 31 december 2030, als je ze kan bewijzen.
          </p>

          <h2 id="overdracht">Wat neem je mee van 2026 naar 2027?</h2>
          <p>
            Van je vrijstelling is enkel de <strong>eerste schijf van €1.000</strong> overdraagbaar. Wat je daarvan in een jaar
            niet gebruikt, neem je mee naar het volgende jaar. Realiseer je €200 meerwaarde, dan schuift €800 door. Realiseer je
            €1.000 of meer, dan schuift er niets door, ook al blijf je ver onder €10.000. Dat kan vijf jaar na elkaar, tot een
            vrijstelling van maximaal €15.000. Het volgende jaar gebruik je eerst het overgedragen bedrag, en pas daarna de
            vrijstelling van dat jaar.
          </p>
          <table className="w-full text-sm">
            <thead>
              <tr>
                <th scope="col" className="text-left p-2">Meerwaarde in 2026</th>
                <th scope="col" className="text-left p-2">Extra vrijstelling in 2027</th>
              </tr>
            </thead>
            <tbody>
              {[0, 200, 600, 1000, 8000].map(m => (
                <tr key={m} className="border-t border-gray-100">
                  <td className="p-2">{eur(m)}</td>
                  <td className="p-2">{eur(Math.max(0, OVERDRACHT_MAX - m))}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p>
            2026 is het eerste jaar van de taks, dus daarvoor kon je nog niets meenemen. Verkocht je in 2026 niets met winst, dan
            heb je in 2027 de vrijstelling van 2027 plus €1.000, niet plus €10.000.
          </p>

          <h2 id="broker">Wat doet je broker, en wat doe je zelf?</h2>
          <p>
            Een broker die de meerwaardebelasting inhoudt, neemt standaard 10% van elke meerwaarde. Hij houdt daarbij{' '}
            <strong>geen rekening</strong> met je vrijstelling, met verliezen of met een hogere historische aankoopprijs. Bij een
            opt-out, of bij een buitenlandse broker zoals DEGIRO, wordt niets ingehouden en geef je alles zelf aan. Zo zit het per broker:
          </p>
        </div>

        <div className="max-w-3xl mb-8">
          <BrokerSnelkeuze brokers={opScore} bron="vrijstelling-broker" feit={mwbFeit} reviewLink className="mb-2" />
          <p className="text-xs text-gray-500">
            Volgorde: onze score, niet of een broker ons betaalt. Meer uitleg per broker:{' '}
            <Link href="/broker-meerwaardebelasting-2026" className="text-accent underline">wie houdt de meerwaardebelasting in?</Link>
          </p>
        </div>

        <div className="prose-custom max-w-3xl mb-10">
          <p>Welke broker je ook kiest, dit doe je zelf:</p>
          <ol>
            <li><strong>Optellen over al je rekeningen.</strong> Je vrijstelling geldt één keer voor alles samen.</li>
            <li><strong>De vrijstelling vragen in je aangifte.</strong> Ze wordt nooit automatisch toegepast. Voor verkopen in 2026 is dat de aangifte van 2027, voor verkopen in 2027 die van 2028.</li>
            <li><strong>Verliezen van hetzelfde jaar aftrekken.</strong> Dat kan enkel met minderwaarden die je vanaf 1 januari 2026 realiseerde.</li>
            <li><strong>Een hogere aankoopprijs bewijzen</strong> als je die wil gebruiken in plaats van de koers van 31/12/2025 (kan tot eind 2030).</li>
          </ol>
          <p>
            Wat te veel is ingehouden, krijg je terug na je aangifte. Volgens Argenta kan dat tot 2 jaar duren, volgens Curvo bij
            Saxo tot 2,5 jaar.
          </p>

          <h2 id="voorbeeld-alleen">Voorbeeld 1: alleenstaande</h2>
          <p>
            Lies heeft ETF&apos;s met een meerwaarde van {eur(MW1)} sinds 31 december 2025. Ze wil ze verkopen. Twee manieren, gerekend met de vrijstelling van 2026:
          </p>
          <ul>
            <li>
              <strong>Alles in hetzelfde jaar:</strong> {eur(MW1)} meerwaarde − {eur(VRIJ)} vrijstelling = {eur(MW1 - VRIJ)} belastbaar.
              Ze betaalt <strong>{eur(taksAlles2026)}</strong>.
            </li>
            <li>
              <strong>De helft in december, de helft in januari:</strong> twee keer {eur(helft)}, telkens onder de
              vrijstelling. Ze betaalt <strong>{eur(taksGespreid)}</strong> meerwaardebelasting. Er schuift {overgedragen === 0 ? 'niets' : eur(overgedragen)}{' '}
              door naar het tweede jaar: de eerste schijf van €1.000 is in het eerste jaar al gebruikt.
            </li>
          </ul>
          <p>
            Voorwaarden: de koers blijft gelijk (stijgt hij in januari, dan is de meerwaarde groter) en ze verkoopt in geen
            van beide jaren iets anders met winst. Bij een broker die inhoudt, wordt in beide gevallen wel eerst 10% ingehouden; dat vraagt ze terug via
            haar aangifte. Wanneer en of je verkoopt, hangt af van je eigen plannen en risico. Dit is geen advies.
          </p>

          <h2 id="voorbeeld-koppel">Voorbeeld 2: gehuwd koppel</h2>
          <p>
            Jan en An zijn gehuwd onder het wettelijk stelsel en hebben een gezamenlijke rekening. Ze verkopen in 2026 ETF&apos;s met
            een meerwaarde van {eur(MW2)}.
          </p>
          <ul>
            <li>De meerwaarde telt voor elk voor de helft: {eur(perPartner)} voor Jan en {eur(perPartner)} voor An.</li>
            <li>Elk heeft een eigen vrijstelling van {eur(VRIJ)}. Ze blijven er allebei onder: <strong>€0 meerwaardebelasting</strong>.</li>
            <li>
              De bank rekent wel op het totaal en houdt <strong>{eur(ingehouden2)}</strong> in. Dat vragen ze terug via hun
              gezamenlijke aangifte.
            </li>
            <li>
              Verkocht An in 2026 ook nog iets met {eur(EXTRA)} winst op een eigen rekening, dan komt zij op {eur(perPartner + EXTRA)}{' '}
              en betaalt ze 10% op {eur(perPartner + EXTRA - VRIJ)}: {eur((perPartner + EXTRA - VRIJ) * TARIEF)}.
            </li>
          </ul>
          <p>
            Volgens Argenta heeft elke echtgenoot onder een gemeenschapsstelsel een eigen vrijstelling, ook als de rekening op naam
            van één van beiden staat.
          </p>
        </div>

        <div className="max-w-3xl">
          <KrososEindejaar />
        </div>

        <div className="prose-custom max-w-3xl mb-10">
          <h2 id="valkuilen">Valkuilen</h2>
          <ul>
            <li><strong>Twee brokers, één vrijstelling.</strong> €10.000 bij Bolero én €10.000 bij Saxo bestaat niet.</li>
            <li><strong>Ingehouden is niet verschuldigd.</strong> Blijf je onder je vrijstelling, dan houdt je Belgische broker standaard toch 10% in. Je krijgt het pas na je aangifte terug.</li>
            <li><strong>Verliezen verlopen op 31 december.</strong> Ze schuiven niet door naar volgend jaar, en verliezen van vóór 2026 tellen niet.</li>
            <li><strong>Verkopen kost geld.</strong> Bij elke verkoop betaal je beurstaks (bv. 0,12% of 1,32% bij ETF&apos;s) en makelaarsloon. Zie <Link href="/belgie/tob-uitleg" className="text-accent underline">beurstaks uitgelegd</Link>.</li>
            <li>
              <strong>Welke datum telt?</strong> In de uitleg van Bolero, Belfius, Argenta en KPMG vonden we niet of de orderdatum of de
              afwikkelingsdatum bepaalt in welk jaar een verkoop valt. Vraag het je broker als je in de laatste dagen van december verkoopt.
            </li>
          </ul>
        </div>

        <section className="mb-10 max-w-3xl">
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

        <p className="text-sm text-gray-500 max-w-3xl mb-6">
          Algemene informatie, geen fiscaal of beleggingsadvies. De officiële uitleg van de FOD Financiën lees je op{' '}
          <a href={BRON.fod} target="_blank" rel="noopener noreferrer" className="text-accent underline">fin.belgium.be</a>.
        </p>

        <Bronnen bronnen={bronnen} nagekeken={NAGEKEKEN} datumPerBron />

        <section className="mt-8 mb-8">
          <h2 className="font-display text-xl font-bold text-primary mb-4">Gerelateerde pagina&apos;s</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { href: '/belgie/meerwaardebelasting-2026-uitleg', label: 'Meerwaardebelasting 2026 uitgelegd' },
              { href: '/broker-meerwaardebelasting-2026', label: 'Welke broker houdt de meerwaardebelasting in?' },
              { href: '/belgie/meerwaardebelasting-broker', label: 'Meerwaardebelasting en je broker' },
              { href: '/vergelijking/bolero-vs-saxo', label: 'Bolero vs Saxo: wie houdt wat in?' },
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
