import type { Metadata } from 'next'
import Link from 'next/link'
import { getBrokerById, transactiekost } from '@/data/brokers'
import { LastUpdated } from '@/components/ui/LastUpdated'
import { BreadcrumbNav, breadcrumbJsonLd } from '@/components/layout/BreadcrumbNav'
import { RekeningOpenen } from '@/components/broker/RekeningOpenen'
import { Bronnen, articleJsonLd, type Bron } from '@/components/ui/Bronnen'

const saxo = getBrokerById('saxo')!

const NAGEKEKEN = '2026-12-08'
const URL = 'https://www.bestebroker.be/vergelijking/mexem-vs-saxo'
const TITLE = 'Mexem vs Saxo (2026): goedkoper per order, maar wie doet je aangifte?'
const DESCRIPTION =
  'Mexem rekent minder per order en bij het wisselen. Saxo houdt wel alle Belgische taksen in. Wat dat in euro en in papierwerk betekent, december 2026.'
const H1 = 'Mexem vs Saxo: kosten, taksen en aangifte voor Belgische beleggers'

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  openGraph: { title: TITLE, description: DESCRIPTION, url: URL, locale: 'nl_BE', type: 'article' },
  alternates: { canonical: URL },
}

const BRON = {
  mexemTarieven: 'https://nl.mexem.com/tarieven',
  mexemReview: 'https://curvo.eu/nl/artikel/mexem-review',
  saxoVsMexem: 'https://curvo.eu/nl/artikel/saxo-vs-mexem',
  mexemAangifte: 'https://curvo.eu/nl/artikel/mexem-aangeven-belgie',
  saxoAandelen: 'https://www.home.saxo/nl-be/rates-and-conditions/stocks/commissions',
  saxoSchema: 'https://www.home.saxo/nl-be/rates-and-conditions/commissions-charges-and-margin-schedule',
  saxoNiveaus: 'https://www.home.saxo/nl-be/accounts/account-levels',
  saxoAutoInvest: 'https://www.home.saxo/nl-be/products/autoinvest',
  saxoReview: 'https://curvo.eu/nl/artikel/saxo-bank-review',
}

const rows: { label: string; mexem: string; saxo: string }[] = [
  { label: 'Wie is het?', mexem: 'MEXEM Ltd (Cyprus, toezicht CySEC), introducing broker van Interactive Brokers', saxo: 'Belgisch bijkantoor van Saxo Bank A/S (Denemarken)' },
  { label: 'Order in euro (aandelen en ETF’s)', mexem: '0,06% met minimum €1, plus beurs- en regelgevingskosten op o.a. Euronext Brussel', saxo: '0,08% met minimum €2 (Bronze)' },
  { label: 'Voorbeeld: €1.000 in IWDA', mexem: '€1,95 (Curvo)', saxo: '€2' },
  { label: 'Order in de VS', mexem: '$0,005 per aandeel, minimum $1 (max. 2% van de order)', saxo: '0,08% met minimum $1' },
  { label: 'Munt omwisselen', mexem: '0,005% met minimum €5 / $5 per omzetting; niet automatisch, je wisselt zelf', saxo: 'Middenkoers ± 0,25%, automatisch bij de order' },
  { label: 'Bewaarloon, rekening, dividenden innen', mexem: 'Gratis', saxo: 'Gratis' },
  { label: 'Effecten overzetten naar een andere bank', mexem: 'Gratis', saxo: '€75 per lijn' },
  { label: 'Geld opnemen', mexem: 'Eerste opname per 30 dagen gratis, daarna €1 (SEPA)', saxo: 'Niet vermeld als kost' },
  { label: 'Beurstaks (TOB)', mexem: 'Ingehouden', saxo: 'Ingehouden' },
  { label: 'Roerende voorheffing op dividenden', mexem: 'Niet ingehouden: zelf aangeven', saxo: 'Ingehouden' },
  { label: 'Reynderstaks', mexem: 'Niet ingehouden: zelf aangeven', saxo: 'Ingehouden' },
  { label: 'Meerwaardebelasting (sinds 2026)', mexem: 'Niet ingehouden: zelf aangeven', saxo: 'Ingehouden; opt-out mogelijk' },
  { label: 'Melding bij de Nationale Bank (NBB)', mexem: 'Ja, buitenlandse rekening melden', saxo: 'Niet nodig' },
  { label: 'Automatisch beleggen', mexem: 'Spaarplan; je stelt de portefeuille zelf samen', saxo: 'AutoInvest: €2 per maand voor de aankopen' },
  { label: 'Fracties', mexem: 'Ja', saxo: 'Nee' },
  { label: 'Effecten uitlenen', mexem: 'Opt-in', saxo: 'Opt-in' },
  { label: 'Bescherming effecten / cash', mexem: '€20.000 / €100.000 (Cyprus)', saxo: '€20.000 / €100.000 (Denemarken)' },
  { label: 'Rekening openen met itsme', mexem: 'Nee (identiteitskaart of paspoort + adresbewijs)', saxo: 'Ja' },
]

const fmt = (n: number) => '€' + n.toLocaleString('nl-BE', { minimumFractionDigits: n % 1 === 0 ? 0 : 2, maximumFractionDigits: 2 })

const faq = [
  {
    q: 'Is Mexem goedkoper dan Saxo?',
    a: `Per order meestal wel: Mexem rekent 0,06% met minimum €1, Saxo 0,08% met minimum €2. Op Euronext Brussel komen er bij Mexem wel beurs- en regelgevingskosten bij; voor €1.000 in IWDA rekent Curvo €1,95 bij Mexem tegenover €2 bij Saxo. Bij grotere orders groeit het verschil: €10.000 kost bij Saxo ${fmt(transactiekost(saxo.fees, 10000))}, bij Mexem €6 commissie plus beurskosten.`,
  },
  {
    q: 'Houdt Mexem de Belgische taksen in?',
    a: 'Enkel de beurstaks. Roerende voorheffing op dividenden, Reynderstaks en meerwaardebelasting houdt Mexem niet in: die geef je zelf aan in je belastingaangifte. Je meldt de rekening ook bij de Nationale Bank. Saxo houdt alles in en een melding bij de NBB is niet nodig.',
  },
  {
    q: 'Wat kost dollars wisselen bij Mexem en Saxo?',
    a: 'Mexem rekent 0,005% met minimum $5 per omzetting, en je wisselt zelf. Saxo wisselt automatisch tegen de middenkoers plus 0,25%. Tot ongeveer $2.000 kost het ongeveer hetzelfde ($5); bij grotere bedragen is Mexem veel goedkoper.',
  },
  {
    q: 'Is mijn geld veilig bij Mexem?',
    a: 'Mexem staat onder toezicht van de Cypriotische CySEC en werkt als introducing broker van Interactive Brokers. Je effecten zijn beschermd tot €20.000 en je cash tot €100.000, dezelfde bedragen als bij Saxo. Geen enkele bescherming dekt koersverliezen.',
  },
]

const bronnen: Bron[] = [
  { staaft: 'Mexem: aandelen/ETF’s EUR 0,06% min. €1, USD $0,005 per aandeel min. $1 (max. 2%); beurs- en regelgevingskosten o.a. ENEXT.BE; valuta-omzetting 0,005% min. 5; rekening, bewaarloon, dividenden, externe overdracht gratis; opname eerste per 30 dagen gratis, daarna €1 SEPA / €8 SWIFT; MEXEM Ltd, CySEC 325/17, introducing broker van Interactive Brokers (tarieftabel bijgewerkt 22/7/2026)', label: 'MEXEM, tarieven (gelezen 8/12/2026)', href: BRON.mexemTarieven },
  { staaft: 'Mexem: TOB ingehouden; roerende voorheffing, Reynderstaks en meerwaardebelasting niet; NBB-melding; €20.000/€100.000; uitlenen opt-in; spaarplan; fracties; geen itsme; geen kinderrekening', label: 'Curvo, MEXEM review (3/11/2026)', href: BRON.mexemReview },
  { staaft: 'Voorbeeld €1.000 IWDA: Mexem €1,95, Saxo €2; overdracht Mexem gratis, Saxo €75', label: 'Curvo, Saxo vs MEXEM (24/11/2026)', href: BRON.saxoVsMexem },
  { staaft: 'Zelf aangeven en NBB-melding bij een Mexem-rekening', label: 'Curvo, MEXEM aangeven in België', href: BRON.mexemAangifte },
  { staaft: 'Saxo Bronze: Euronext 0,08% min. €2, VS 0,08% min. $1', label: 'Saxo België, tarieven aandelen (gelezen 8/12/2026)', href: BRON.saxoAandelen },
  { staaft: 'Saxo: wisselkoers middenkoers ± 0,25%, overdracht €75 per lijn', label: 'Saxo België, commissies, kosten en margeschema (gelezen 8/12/2026)', href: BRON.saxoSchema },
  { staaft: 'Saxo: geen bewaarloon, geen inactiviteitskost', label: 'Saxo België, rekeningniveaus (gelezen 8/12/2026)', href: BRON.saxoNiveaus },
  { staaft: 'Saxo AutoInvest €2 per maand', label: 'Saxo België, AutoInvest (gelezen 8/12/2026)', href: BRON.saxoAutoInvest },
  { staaft: 'Saxo: inhouding taksen, opt-out meerwaardebelasting, uitlenen opt-in, bescherming, itsme', label: 'Curvo, Saxo Bank review (24/11/2026)', href: BRON.saxoReview },
]

const crumbs = [{ label: 'Vergelijkingen', href: '/beste-broker-belgie' }, { label: 'Mexem vs Saxo' }]

export default function MexemVsSaxoPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd(crumbs)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd({ headline: H1, description: DESCRIPTION, url: URL, datePublished: NAGEKEKEN, dateModified: NAGEKEKEN })) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faq.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
      }) }} />

      <div className="section-container py-10">
        <BreadcrumbNav items={crumbs} />

        <header className="mb-8">
          <h1 className="font-display text-3xl md:text-4xl font-bold text-primary mb-3">{H1}</h1>
          <p className="text-lg text-gray-600 max-w-3xl mb-4">
            Mexem is een Cypriotische broker die je orders via Interactive Brokers uitvoert. Per order en bij het wisselen van munt is
            Mexem goedkoper dan Saxo. Het grote verschil zit in de taksen: Saxo houdt alles voor je in, bij Mexem geef je dividenden,
            de Reynderstaks en de meerwaardebelasting zelf aan, en meld je de rekening bij de Nationale Bank.
          </p>
          <LastUpdated date={NAGEKEKEN} label="Laatst nagekeken" />
        </header>

        <section className="card mb-10 border-l-4 border-l-accent" aria-labelledby="kort">
          <h2 id="kort" className="font-display text-xl font-bold text-primary mb-3">In het kort</h2>
          <ul className="text-sm text-gray-700 space-y-2 list-disc pl-5">
            <li><strong>Kosten:</strong> Mexem 0,06% met minimum €1 (plus beurskosten), Saxo 0,08% met minimum €2. Voor €1.000 in IWDA: €1,95 tegenover €2.</li>
            <li><strong>Wisselen:</strong> Mexem 0,005% met minimum $5, Saxo 0,25%. Bij grote bedragen is Mexem veel goedkoper.</li>
            <li><strong>Taksen:</strong> Saxo houdt alles in. Mexem enkel de beurstaks; de rest geef je zelf aan, en je meldt de rekening bij de NBB.</li>
            <li><strong>Vertrekken:</strong> gratis bij Mexem, €75 per lijn bij Saxo.</li>
          </ul>
          <RekeningOpenen brokers={[saxo]} bron="mexem-vs-saxo-kort" className="mt-5" />
        </section>

        <section className="card mb-10">
          <h2 className="font-display text-xl font-bold text-primary mb-4">Vergelijkingstabel Mexem en Saxo</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm table-fixed break-words hyphens-auto">
              <thead className="border-b border-gray-100">
                <tr>
                  <th scope="col" className="w-[34%] text-left py-3 pr-3 text-gray-600 font-semibold">Criterium</th>
                  <th scope="col" className="text-left py-3 px-2 font-semibold text-emerald-700">Mexem</th>
                  <th scope="col" className="text-left py-3 pl-2 font-semibold text-blue-700">Saxo</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {rows.map(({ label, mexem, saxo: vs }) => (
                  <tr key={label}>
                    <th scope="row" className="py-2.5 pr-3 text-left font-medium text-gray-700 align-top">{label}</th>
                    <td className="py-2.5 px-2 text-gray-600 align-top">{mexem}</td>
                    <td className="py-2.5 pl-2 text-gray-600 align-top">{vs}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-gray-400 mt-3">Tarieven exclusief beurstaks; Saxo op niveau Bronze. Bronnen onderaan deze pagina, nagekeken op 8 december 2026.</p>
          <RekeningOpenen brokers={[saxo]} bron="mexem-vs-saxo-tabel" className="mt-5" />
        </section>

        <div className="prose-custom max-w-3xl mb-10">
          <h2 id="kosten">Hoeveel scheelt het in euro?</h2>
          <p>
            Bij kleine orders is het verschil klein. Voor {fmt(1000)} in een wereld-ETF (IWDA) betaal je bij Mexem €1,95 en bij Saxo €2,
            volgens Curvo. Mexem rekent €1 commissie (het minimum), de rest zijn beurs- en regelgevingskosten van Euronext Brussel.
            Bij grotere orders telt het percentage: {fmt(10000)} kost bij Saxo {fmt(transactiekost(saxo.fees, 10000))}, bij Mexem €6
            commissie plus die beurskosten.
          </p>
          <p>
            Het grootste verschil zit bij Amerikaanse aandelen. Mexem rekent $0,005 per aandeel (minimum $1) en 0,005% om te wisselen
            (minimum $5); Saxo rekent 0,08% en 0,25% wisselkost. Wie €20.000 in dollar omzet, betaalt bij Saxo ongeveer €50 wisselkost,
            bij Mexem het minimum van $5. Let op: bij Mexem wordt je geld niet automatisch omgezet. Koop je in dollar zonder dollars op
            je rekening, dan ontstaat een negatief saldo waarop je rente betaalt.
          </p>

          <h2 id="taksen">Het echte verschil: taksen en aangifte</h2>
          <p>
            Saxo is een Belgisch bijkantoor en werkt als een Belgische bank: beurstaks, roerende voorheffing, Reynderstaks en
            meerwaardebelasting worden ingehouden. Je hoeft niets te melden bij de Nationale Bank.
          </p>
          <p>
            Mexem houdt enkel de beurstaks in. Je moet dus zelf:
          </p>
          <ul>
            <li>dividenden aangeven en daarop 30% belasting betalen via je aangifte;</li>
            <li>de Reynderstaks berekenen als je obligatie-ETF&apos;s of gemengde fondsen verkoopt;</li>
            <li>de meerwaardebelasting (10% boven de vrijstelling) zelf aangeven;</li>
            <li>de rekening melden bij het Centraal Aanspreekpunt van de Nationale Bank, en elk jaar aankruisen in je aangifte.</li>
          </ul>
          <p>
            Voor wie dat graag zelf doet, is Mexem goedkoper. Wie er geen tijd in wil steken, betaalt bij Saxo iets meer per order om
            dat werk kwijt te zijn. Meer uitleg: <Link href="/belgie/buitenlandse-broker-nbb-aangifte">NBB-aangifte bij een buitenlandse broker</Link>{' '}
            en <Link href="/broker-meerwaardebelasting-2026">welke broker regelt de meerwaardebelasting?</Link>
          </p>

          <h2 id="voor-wie">Voor wie is welk verschil belangrijk?</h2>
          <ul>
            <li><strong>Je wil geen papierwerk:</strong> Saxo, omdat het alle Belgische taksen inhoudt.</li>
            <li><strong>Je koopt veel Amerikaanse aandelen of grote orders:</strong> Mexem is goedkoper, zeker bij het wisselen.</li>
            <li><strong>Je belegt maandelijks kleine bedragen in een ETF:</strong> het verschil per order is klein (€1,95 tegenover €2 voor €1.000); Saxo heeft AutoInvest voor €2 per maand.</li>
            <li><strong>Je wil later misschien overstappen:</strong> vertrekken is gratis bij Mexem, €75 per lijn bij Saxo.</li>
            <li><strong>Je wil openen met itsme:</strong> dat kan enkel bij Saxo.</li>
          </ul>
          <RekeningOpenen brokers={[saxo]} bron="mexem-vs-saxo-conclusie" className="my-6" />
          <p>
            Alle tarieven van Saxo staan op <Link href="/belgie/saxo-kosten">Saxo kosten</Link>. Meer vergelijkingen:{' '}
            <Link href="/vergelijking/saxo-vs-degiro">Saxo vs DEGIRO</Link> en{' '}
            <Link href="/vergelijking/saxo-vs-keytrade">Saxo vs Keytrade</Link>. Mexem bekijken? Ga naar{' '}
            <a href="https://nl.mexem.com/tarieven" rel="nofollow noopener" target="_blank">de tarieven van Mexem</a>.
            Dit is algemene informatie, geen persoonlijk advies.
          </p>
        </div>

        <section className="mb-10">
          <h2 className="font-display text-2xl font-bold text-primary mb-5">Veelgestelde vragen over Mexem en Saxo</h2>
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
      </div>
    </>
  )
}
