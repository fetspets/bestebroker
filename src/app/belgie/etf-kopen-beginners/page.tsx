import type { Metadata } from 'next'
import Link from 'next/link'
import { BreadcrumbNav, breadcrumbJsonLd } from '@/components/layout/BreadcrumbNav'
import { LastUpdated } from '@/components/ui/LastUpdated'
import { Bronnen, type Bron } from '@/components/ui/Bronnen'
import { BrokerSnelkeuze } from '@/components/broker/BrokerSnelkeuze'
import { brokers } from '@/data/brokers'

const NAGEKEKEN = '2026-12-29'

/** Scorevolgorde (methodologie), nooit op commissie. */
const opScore = [...brokers].sort((a, b) => b.rating - a.rating)

const bronnen: Bron[] = [
  { staaft: 'VWCE: ISIN, lopende kosten 0,14%, aantal aandelen, noteringen', label: 'Vanguard, FTSE All-World UCITS ETF (USD) Accumulating (gelezen 23/10/2026)', href: 'https://nl.vanguard/professional/product/etf/equity/9679/ftse-all-world-ucits-etf-usd-accumulating' },
  { staaft: 'TOB VWCE 1,32% en IWDA 0,12%; TER IWDA 0,20%', label: 'Curvo, VWCE vs IWDA (22/10/2026, gelezen 23/10/2026)', href: 'https://curvo.eu/nl/artikel/vwce-vs-iwda' },
  { staaft: 'TOB-tarieven en maxima voor ETF’s', label: 'Curvo, beurstaks ETF (08/10/2026, gelezen 23/10/2026)', href: 'https://curvo.eu/nl/artikel/hoe-je-de-beurstaks-van-een-etf-berekent' },
  { staaft: 'Spaarplannen Saxo, Trade Republic en Bolero', label: 'Curvo, beste ETF-spaarplan België (22/10/2026, gelezen 23/10/2026)', href: 'https://curvo.eu/article/best-etf-savings-plan-belgium' },
  { staaft: 'Meerwaardebelasting: broker houdt 10% in op de volledige meerwaarde, vrijstelling enkel via je aangifte', label: 'Bolero, vrijstelling en minderwaarde', href: 'https://www.bolero.be/nl/lp/meerwaardebelasting/vrijstelling-en-minderwaarde' },
]

export const metadata: Metadata = {
  title: 'ETF kopen in België — Stap voor stap (2026)',
  description:
    'ETF kopen als Belgische belegger? Stap-voor-stap gids: wat is een ETF, VWCE of IWDA, hoe koop je via Saxo of Bolero, TOB en je eerste aankoop.',
  openGraph: {
    title: 'ETF kopen in België — Stap voor stap voor beginners (2026)',
    description: 'Stap-voor-stap gids om je eerste ETF te kopen als Belgische belegger: welke ETF, welke broker, en hoe zit het met de TOB.',
    url: 'https://www.bestebroker.be/belgie/etf-kopen-beginners',
    locale: 'nl_BE',
    type: 'article',
  },
  alternates: { canonical: 'https://www.bestebroker.be/belgie/etf-kopen-beginners' },
}

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Welke ETF’s kopen Belgische beginners vaak?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Twee veelgekochte wereld-ETF’s zijn VWCE (Vanguard FTSE All-World) en IWDA (iShares Core MSCI World). Beide zijn breed gespreid en kapitaliserend. Let op de beurstaks: op VWCE betaal je als Belg 1,32% per aankoop en verkoop, op IWDA 0,12%. Dit is geen persoonlijk advies.',
      },
    },
    {
      '@type': 'Question',
      name: 'Hoeveel TOB betaal ik op een ETF-aankoop?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Op een ETF die in de EER maar niet in België geregistreerd is (zoals IWDA) betaal je 0,12% TOB bij aankoop én verkoop (max. €1.300). Een in België geregistreerde kapitaliserende ETF (zoals VWCE) kost 1,32% (max. €4.000). Belgische brokers en ook DEGIRO houden de TOB in. Houdt je broker ze niet in, dan geef je ze zelf aan.',
      },
    },
    {
      '@type': 'Question',
      name: 'Wat is het verschil tussen VWCE en IWDA?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'VWCE belegt wereldwijd inclusief opkomende markten (∼90% ontwikkeld, ∼10% emerging markets). IWDA belegt enkel in ontwikkelde landen. VWCE heeft lagere lopende kosten (0,14% tegenover 0,20%), maar een hogere beurstaks voor Belgen (1,32% tegenover 0,12%).',
      },
    },
    {
      '@type': 'Question',
      name: 'Welke brokers houden alle Belgische taksen in?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Saxo, Bolero, MeDirect, Keytrade en de Belgische rekening van Trade Republic houden de TOB en de roerende voorheffing in. De meerwaardebelasting houden ze ook in; bij Trade Republic enkel als je daarvoor kiest. DEGIRO houdt enkel de TOB in. Kosten en spaarplannen per broker staan op /beste-etf-broker-belgie.',
      },
    },
  ],
}

const breadcrumbs = breadcrumbJsonLd([
  { label: 'België', href: '/belgie/tob-uitleg' },
  { label: 'ETF kopen beginners' },
])

export default function EtfKopenBeginnersPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }} />

      <div className="section-container py-10">
        <BreadcrumbNav items={[{ label: 'België', href: '/belgie/tob-uitleg' }, { label: 'ETF kopen beginners' }]} />

        <header className="mb-8">
          <h1 className="font-display text-3xl md:text-4xl font-bold text-primary mb-3">
            ETF kopen in België — Stap voor stap voor beginners (2026)
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl mb-4">
            Je wilt beginnen met beleggen via een ETF, maar weet niet waar te starten. In deze gids leggen we
            uit wat een ETF is, welke je kiest als Belgische belegger, hoe je ze koopt en wat je fiscaal moet weten.
          </p>
          <LastUpdated date={NAGEKEKEN} />
        </header>

        <section className="card mb-10 max-w-3xl" aria-labelledby="broker">
          <h2 id="broker" className="font-display text-xl font-bold text-primary mb-2">Eerst een broker: hier koop je je ETF</h2>
          <p className="text-sm text-gray-600 mb-3">
            Een ETF koop je via een broker. Per broker: wat een order van €1.000 kost, en wie de taksen regelt. De beurstaks komt
            er overal bij.
          </p>
          <BrokerSnelkeuze brokers={opScore} bron="etf-beginners" reviewLink />
          <p className="text-xs text-gray-500 mt-3">Volgorde: onze score, niet of een broker ons betaalt.</p>
        </section>

        <div className="prose-custom max-w-3xl">
          <h2>Wat is een ETF?</h2>
          <p>
            Een ETF (<em>Exchange Traded Fund</em>) is een fonds dat je koopt en verkoopt op de beurs, net zoals
            een aandeel. Een ETF bundelt honderden of duizenden individuele aandelen in één instrument. Koop je
            één ETF zoals VWCE, dan beleg je meteen in ruim 3.800 bedrijven wereldwijd.
          </p>
          <p>
            De grote voordelen van ETFs voor beginners:
          </p>
          <ul>
            <li><strong>Brede spreiding</strong> — één aankoop, duizenden bedrijven</li>
            <li><strong>Lage kosten</strong> — bij brede wereld-ETF’s zoals VWCE en IWDA 0,14% tot 0,20% per jaar</li>
            <li><strong>Transparantie</strong> — je weet precies wat erin zit</li>
            <li><strong>Belastingvriendelijk</strong> — accumulerende ETFs keren geen dividend uit, wat de fiscale administratie vereenvoudigt</li>
          </ul>

          <h2>Welke ETF kiezen als Belgische belegger?</h2>
          <p>
            Twee veelgekochte wereld-ETF’s zijn VWCE en IWDA. Dit zijn voorbeelden, geen advies:
          </p>

          <h3>VWCE — Vanguard FTSE All-World UCITS ETF</h3>
          <ul>
            <li><strong>ISIN:</strong> IE00BK5BQT80</li>
            <li><strong>TER:</strong> 0,14% per jaar</li>
            <li><strong>Spreiding:</strong> 3.821 bedrijven (30/09/2026), ook in opkomende landen</li>
            <li><strong>Accumulerend:</strong> dividenden worden automatisch herbelegd</li>
            <li><strong>TOB bij aankoop/verkoop:</strong> 1,32% (in België geregistreerd, max. €4.000)</li>
          </ul>
          <p>
            Met VWCE beleg je in ontwikkelde landen (VS, Europa, Japan) én in opkomende landen (China, India,
            Brazilië). De lopende kosten zijn laag, maar de beurstaks is voor Belgen elf keer hoger dan bij IWDA.
          </p>

          <h3>IWDA — iShares Core MSCI World UCITS ETF</h3>
          <ul>
            <li><strong>ISIN:</strong> IE00B4L5Y983</li>
            <li><strong>TER:</strong> 0,20% per jaar</li>
            <li><strong>Spreiding:</strong> ±1.500 bedrijven, enkel ontwikkelde landen</li>
            <li><strong>Accumulerend:</strong> ja</li>
            <li><strong>TOB bij aankoop/verkoop:</strong> 0,12%</li>
          </ul>
          <p>
            IWDA heeft een lage beurstaks maar bevat geen opkomende landen. Wie die erbij wil, combineert IWDA vaak met
            een opkomende-landen-ETF zoals EMIM (iShares Core MSCI EM IMI, TOB 0,12%).
          </p>
          <p>
            Lees onze volledige vergelijking:{' '}
            <Link href="/belgie/vwce-vs-iwda" className="text-accent underline">VWCE vs IWDA voor Belgische beleggers</Link>.
          </p>

          <h2>Stap 1 — Kies je broker</h2>
          <p>
            De kost per order en de knoppen staan <a href="#broker" className="text-accent underline">bovenaan deze pagina</a>.
            Let bij je keuze op drie verschillen:
          </p>
          <ul>
            <li>
              <strong>Automatisch elke maand kopen:</strong> kan bij Saxo (AutoInvest, €2 per maand) en Trade Republic (spaarplan
              zonder orderkost, ook in fracties). Bij Bolero herhaal je orders in hele stuks en zorg je zelf voor geld op je rekening.
            </li>
            <li>
              <strong>Zelf kopen zonder orderkost:</strong> kan bij MeDirect. Er is geen automatisch spaarplan voor ETF’s.
            </li>
            <li>
              <strong>Taksen:</strong> bij DEGIRO geef je alles behalve de beurstaks zelf aan, en meld je je rekening bij de
              Nationale Bank.
            </li>
          </ul>
          <p>
            Je eigen maandbedrag narekenen? Zie <Link href="/beste-etf-broker-belgie" className="text-accent underline">ETF-brokers vergeleken</Link>.
          </p>
          <p>
            Twijfel je tussen twee brokers? Lees{' '}
            <Link href="/vergelijking/bolero-vs-saxo" className="text-accent underline">Bolero vs Saxo</Link> of{' '}
            <Link href="/vergelijking/saxo-vs-medirect" className="text-accent underline">Saxo vs MeDirect</Link>.
          </p>

          <h2>Stap 2 — Account openen</h2>
          <p>
            Bij Belgische brokers verloopt het openen van een account volledig online:
          </p>
          <ol>
            <li>Ga naar de website van de broker</li>
            <li>Klik op &quot;Account openen&quot; of &quot;Registreren&quot;</li>
            <li>Identificeer je via itsme (Bolero), eID-kaartlezer of paspoort</li>
            <li>Vul je financieel profiel in (MiFID-vragenlijst)</li>
            <li>Stort geld op je broker-rekening</li>
          </ol>
          <p>
            Doorlooptijd: 1–3 werkdagen bij Belgische brokers. Bolero ondersteunt itsme voor snelle identificatie.
            Bij Saxo kan het met itsme of eID en is je rekening meestal binnen enkele minuten klaar, anders binnen
            2 werkdagen (Saxo, gelezen 30/11/2026). Alle stappen:{' '}
            <Link href="/belgie/saxo-rekening-openen" className="text-accent underline">Saxo-rekening openen, stap voor stap</Link>.
          </p>

          <h2>Stap 3 — Je eerste ETF aankopen</h2>
          <p>
            Eenmaal je account gevuld is, zoek je de ETF op via de zoekbalk. Typ de naam (VWCE) of de ISIN-code
            (IE00BK5BQT80). Let op:
          </p>
          <ul>
            <li>Kies altijd de <strong>EUR-variant</strong> op een Europese beurs (Amsterdam/Xetra)</li>
            <li>Kies de <strong>kapitaliserende versie</strong> (Acc). Op een uitkerende versie (Dist/Inc, bij Vanguard VWRL) betaal je 30% roerende voorheffing op elk dividend</li>
            <li>Kies bij voorkeur een <strong>limietorder</strong> boven een marktorder om de prijs te controleren</li>
          </ul>

          <h2>TOB — De taks op beursverrichtingen</h2>
          <p>
            Bij elke aankoop én verkoop van een ETF betaal je TOB: <strong>0,12%</strong> voor een ETF die in de EER maar
            niet in België geregistreerd is (zoals IWDA), <strong>1,32%</strong> voor een in België geregistreerde
            kapitaliserende ETF (zoals VWCE).
            Belgische brokers en ook DEGIRO houden dit automatisch in. Houdt je broker de TOB niet in, dan geef je
            ze zelf aan via MyMinfin.be.
          </p>
          <p>
            Meer over TOB:{' '}
            <Link href="/belgie/tob-uitleg" className="text-accent underline">TOB uitgelegd voor Belgische beleggers</Link>.
          </p>

          <h2>De meerwaardebelasting (2026)</h2>
          <p>
            Vanaf 2026 geldt een meerwaardebelasting van <strong>10% op gerealiseerde meerwaarden</strong> boven
            €10.000 vrijstelling per jaar. Je broker houdt 10% in op de volledige meerwaarde bij verkoop, zonder rekening te houden
            met die vrijstelling. Wat je te veel betaalde, vraag je terug via je aangifte.
          </p>
          <p>
            Meer info:{' '}
            <Link href="/belgie/meerwaardebelasting-2026-uitleg" className="text-accent underline">Meerwaardebelasting 2026 uitgelegd</Link>.
          </p>

          <h2>Praktisch voorbeeld: eerste aankoop</h2>
          <p>
            Je hebt €500 gestort op je Saxo-rekening en wil VWCE kopen:
          </p>
          <ol>
            <li>Zoek &quot;VWCE&quot; in het handelsplatform</li>
            <li>Kies de notering op <strong>Euronext Amsterdam</strong> in EUR</li>
            <li>Stel een limietorder in op de huidige marktprijs (voorbeeldprijs: €132)</li>
            <li>Aantal: 3 stuks × €132 = €396 (je kunt geen fractionele stuks kopen bij de meeste brokers)</li>
            <li>Bevestig — Saxo houdt automatisch de TOB in: voor VWCE 1,32%, dus ±€5,23 op €396 (bij IWDA zou het 0,12% zijn)</li>
          </ol>

          <h2>Veelgestelde vragen</h2>

          <h3>Kan ik maandelijks een klein bedrag beleggen?</h3>
          <p>
            Ja. Saxo AutoInvest (€2 per maand) heeft geen minimumbedrag en Trade Republic heeft een gratis spaarplan vanaf €1.
            Bij Bolero kan periodiek beleggen enkel in hele stuks. MeDirect heeft geen spaarplan maar
            transacties zijn gratis, dus €50/maand beleggen is kosteloos.
          </p>

          <h3>Moet ik zelf belastingen aangeven?</h3>
          <p>
            Bij Belgische brokers (Saxo, Bolero, MeDirect, Keytrade) en op een Belgische rekening bij Trade Republic
            (sinds 15/09/2026) houdt de broker ze in; bij Trade Republic de meerwaardebelasting enkel als je daarvoor kiest. Je
            aangifte blijft nodig om de vrijstelling van €10.000 te krijgen. Bij DEGIRO: de beurstaks wordt ingehouden, maar meerwaardebelasting, Reynderstaks
            en roerende voorheffing op buitenlandse dividenden geef je zelf aan.
          </p>

          <h3>Is beleggen in ETFs riskant?</h3>
          <p>
            Ja. Een ETF kan sterk in waarde dalen, en ook na tien jaar kan je met verlies zitten. Rendementen uit het verleden
            bieden geen garantie voor de toekomst. Beleg enkel geld dat je lang kunt missen. Spreiden in de tijd verkleint het
            risico dat je alles op een duur moment koopt, maar neemt het niet weg.
          </p>
        </div>

        <div className="mt-10">
          <Bronnen bronnen={bronnen} nagekeken={NAGEKEKEN} datumPerBron />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            { href: '/belgie/vwce-vs-iwda', label: 'VWCE vs IWDA — welke ETF kies je?' },
            { href: '/beste-etf-broker-belgie', label: 'ETF-brokers in België vergeleken' },
            { href: '/belgie/tob-uitleg', label: 'TOB uitgelegd' },
            { href: '/belgie/meerwaardebelasting-2026-uitleg', label: 'Meerwaardebelasting 2026' },
          ].map(({ href, label }) => (
            <Link key={href} href={href} className="card hover:shadow-md transition-shadow group">
              <p className="font-semibold text-primary group-hover:text-accent transition-colors">{label} →</p>
            </Link>
          ))}
        </div>
      </div>
    </>
  )
}
