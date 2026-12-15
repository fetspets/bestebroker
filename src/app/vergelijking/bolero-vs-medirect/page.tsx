import type { Metadata } from 'next'
import Link from 'next/link'
import { getBrokerById, transactiekost, aandelenKost } from '@/data/brokers'
import { LastUpdated } from '@/components/ui/LastUpdated'
import { BreadcrumbNav, breadcrumbJsonLd } from '@/components/layout/BreadcrumbNav'
import { RekeningOpenen } from '@/components/broker/RekeningOpenen'
import { Bronnen, articleJsonLd, type Bron } from '@/components/ui/Bronnen'

const bolero = getBrokerById('bolero')!
const medirect = getBrokerById('medirect')!

const NAGEKEKEN = '2026-12-15'
const URL = 'https://www.bestebroker.be/vergelijking/bolero-vs-medirect'
const TITLE = 'Bolero vs MeDirect 2026: €0 per ETF, maar waar wint Bolero?'
const DESCRIPTION =
  'Voor ETF’s rekent MeDirect niets. Toch is Bolero soms goedkoper, zelfs op Amerikaanse aandelen. Nagerekend per orderbedrag met beide tarieflijsten.'
const H1 = 'Bolero vs MeDirect: kosten, taksen en overstappen vergeleken'

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  openGraph: { title: TITLE, description: DESCRIPTION, url: URL, locale: 'nl_BE', type: 'article' },
  alternates: { canonical: URL },
}

const BRON = {
  boTarieven: 'https://www.bolero.be/uploads/media/667ecf0aabd9a/101-tarieven-nl.pdf',
  boTaksen: 'https://www.bolero.be/uploads/media/674f2a91307aa/beurstaksen-nl.pdf',
  boPeriodiek: 'https://www.bolero.be/nl/support/veelgestelde-vragen/hoe-weet-ik-hoeveel-mijn-periodiek-order-zal-kosten',
  boTransfer: 'https://www.bolero.be/nl/support/veelgestelde-vragen/betaal-ik-kosten-voor-het-transfereren-van-mijn-effecten-naar-bolero',
  meTarieven: 'https://www.medirect.be/wp-content/uploads/Tariffs-charges-EN.pdf',
  mePlannen: 'https://www.medirect.be/nl-be/beleggingsplannen-2/',
  meAandelen: 'https://www.test-aankoop.be/invest/beleggen/aandelen/artikels/2026/06/medirect-verlaagt-transactiekosten-aandelen',
  meEtf: 'https://www.test-aankoop.be/invest/beleggen/etf/artikels/2025/08/medirect-etf-0-commissie',
  curvo: 'https://curvo.eu/nl/artikel/bolero-vs-medirect',
  curvoBolero: 'https://curvo.eu/nl/artikel/bolero-review',
  curvoMedirect: 'https://curvo.eu/nl/artikel/medirect-review',
}

const fmt = (n: number, teken = '€') =>
  teken + n.toLocaleString('nl-BE', { minimumFractionDigits: n % 1 === 0 ? 0 : 2, maximumFractionDigits: 2 })

// Euronext: ETF's en aandelen, uit brokers.ts (zonder beurstaks: die is bij beide gelijk)
const orderRijen = [250, 1000, 2500, 5000, 10000, 50000].map(bedrag => ({
  bedrag,
  bolero: transactiekost(bolero.fees, bedrag),
  meEtf: transactiekost(medirect.fees, bedrag),
  meAandeel: aandelenKost(medirect.fees, bedrag),
}))

// VS: makelaarsloon in dollar plus wisselkoersmarge, betaald vanuit euro
// Bolero S101: $2,50 / $5 / $15 / $20 per begonnen $10.000 (max. $50); marge 0,60% (beurstaksen 04-2026)
// MeDirect 01/07/2026: 0,15% min. $2,50; marge 0,8%
const boleroVs = (b: number) => (b <= 250 ? 2.5 : b <= 1000 ? 5 : b <= 2500 ? 15 : Math.min(50, Math.ceil(b / 10000) * 20))
const medirectVs = (b: number) => Math.max(2.5, b * 0.0015)
const vsRijen = [250, 1000, 2000, 5000, 10000].map(bedrag => {
  const b = { loon: boleroVs(bedrag), wissel: bedrag * 0.006 }
  const m = { loon: medirectVs(bedrag), wissel: bedrag * 0.008 }
  return { bedrag, b, m, bTotaal: b.loon + b.wissel, mTotaal: m.loon + m.wissel }
})

const maand = (bedrag: number) => fmt(transactiekost(bolero.fees, bedrag) * 12)

const rows: { label: string; bo: string; me: string }[] = [
  { label: 'Wie is het?', bo: 'Merk van KBC Bank', me: 'MeDirect Bank SA, bank naar Belgisch recht' },
  { label: 'ETF kopen op Euronext', bo: '€2,50 tot €250 · €5 tot €1.000 · €7,50 tot €2.500 · daarna €15 per €10.000 (max. €50 tot €70.000)', me: '€0' },
  { label: 'Aandeel kopen op Euronext Brussel', bo: 'Zelfde staffel als voor ETF’s', me: '0,15%, minimum €2,50' },
  { label: 'Amerikaans aandeel', bo: '$2,50 tot $250 · $5 tot $1.000 · $15 tot $2.500 · daarna $20 per $10.000 (max. $50 tot $70.000)', me: '0,15%, minimum $2,50' },
  { label: 'Wisselkoersmarge', bo: '0,60%', me: '0,80%' },
  { label: 'Automatisch maandelijks beleggen', bo: 'Invest & Repeat: periodieke orders in ETF’s uit de Playlist', me: 'Enkel in fondsen (beleggingsplannen, MeManaged)' },
  { label: 'Dividend innen', bo: 'Belgisch gratis; buitenlands 2% (max. €125)', me: 'Gratis' },
  { label: 'Bewaarloon', bo: 'Geen', me: 'Geen' },
  { label: 'Beurstaks, roerende voorheffing, Reynderstaks', bo: 'Ingehouden', me: 'Ingehouden' },
  { label: 'Meerwaardebelasting (sinds 2026)', bo: 'Ingehouden; opt-out mogelijk', me: 'Ingehouden; opt-out mogelijk' },
  { label: 'Effecten uitlenen', bo: 'Nooit', me: 'Nooit' },
  { label: 'Fracties', bo: 'Nee', me: 'Nee' },
  { label: 'Bescherming effecten / cash', bo: '€20.000 / €100.000', me: '€20.000 / €100.000' },
  { label: 'Zakelijke rekening', bo: 'Ja', me: 'Nee' },
  { label: 'Overstap naar deze broker', bo: '€20 gratis makelaarsloon per lijn vanaf €500 (max. €400)', me: 'Kosten terugbetaald tot €100 per lijn vanaf €500 (max. €500)' },
  { label: 'Effecten overzetten naar een andere bank', bo: '€50 per lijn (gratis naar KBC en CBC)', me: '€50 per lijn' },
]

const faq = [
  {
    q: 'Is MeDirect goedkoper dan Bolero?',
    a: 'Voor ETF’s wel, bij elk bedrag: MeDirect rekent geen makelaarsloon, Bolero minstens €2,50 per order. Voor aandelen op Euronext Brussel is MeDirect goedkoper of even duur tot ongeveer €33.000 per order; daarboven wint Bolero door zijn maximum van €50. Voor Amerikaanse aandelen hangt het af van het orderbedrag, omdat MeDirect meer rekent om euro’s te wisselen.',
  },
  {
    q: 'Kan ik bij Bolero of MeDirect automatisch elke maand in ETF’s beleggen?',
    a: 'Bij Bolero kan dat met Invest & Repeat, voor ETF’s uit de Playlist. Elke uitvoering kost het gewone makelaarsloon en je zet zelf op tijd geld op je rekening. Bij MeDirect koop je ETF’s telkens zelf; automatisch kan daar enkel in fondsen.',
  },
  {
    q: 'Houden Bolero en MeDirect de Belgische taksen in?',
    a: 'Ja, allebei: beurstaks, roerende voorheffing, Reynderstaks en meerwaardebelasting. Voor de meerwaardebelasting kan je bij beide kiezen voor opt-out en ze zelf aangeven. Een melding bij de Nationale Bank is niet nodig.',
  },
  {
    q: 'Wat kost overstappen van Bolero naar MeDirect?',
    a: 'Bolero rekent €50 per lijn om effecten naar MeDirect te sturen. MeDirect betaalt overdrachtskosten terug tot €100 per lijn en €500 in totaal, voor lijnen van minstens €500. Tot 10 zulke lijnen kan de overstap je dus niets kosten. Vraag MeDirect vooraf hoe je die terugbetaling aanvraagt.',
  },
  {
    q: 'Is mijn geld veilig bij Bolero en MeDirect?',
    a: 'Beide vallen onder Belgisch toezicht en lenen je effecten niet uit. Bij een faillissement is cash beschermd tot €100.000 en zijn effecten die de bank niet kan teruggeven gedekt tot €20.000. Koersverliezen zijn nooit beschermd.',
  },
]

const bronnen: Bron[] = [
  { staaft: 'Bolero: staffel Euronext en VS, geen bewaarloon, 2% (max. €125) op buitenlandse dividenden, overdracht €50 per lijn (gratis naar KBC, KBC Brussels en CBC), opties €3 per contract', label: 'Bolero, tarieflijst S101 (gelezen 15/12/2026)', href: BRON.boTarieven },
  { staaft: 'Bolero: wisselkoersmarge 0,60%', label: 'Bolero, beurstaksen en wisselkoersmarge (versie 04-2026, gelezen 8/12/2026)', href: BRON.boTaksen },
  { staaft: 'Bolero: periodieke orders enkel op ETF’s uit de Playlist', label: 'Bolero, FAQ periodiek order (gelezen 8/12/2026)', href: BRON.boPeriodiek },
  { staaft: 'Bolero: €20 gratis makelaarsloon per overgezette lijn vanaf €500, max. 20 lijnen, 3 maanden geldig', label: 'Bolero, FAQ transfereren naar Bolero (gelezen 8/12/2026)', href: BRON.boTransfer },
  { staaft: 'MeDirect: ETF’s €0, aandelen Euronext Brussel 0,15% (min. €2,50), VS min. $2,50, wisselmarge 0,8%, dividenden innen gratis, overdracht €50 per effect, terugbetaling bij overstap tot €500 (max. €100 per lijn, lijnen vanaf €500)', label: 'MeDirect, Tariffs & charges (geldig vanaf 1/7/2026, gelezen 15/12/2026)', href: BRON.meTarieven },
  { staaft: 'MeDirect: minimum per aandelenorder verlaagd naar 2,50 in euro, dollar, pond of frank', label: 'Test-Aankoop Invest (29/06/2026)', href: BRON.meAandelen },
  { staaft: 'MeDirect: ETF-transacties blijvend zonder makelaarsloon', label: 'Test-Aankoop Invest (26/08/2025)', href: BRON.meEtf },
  { staaft: 'MeDirect: beleggingsplannen in fondsen, vanaf €100 en daarna €25 per maand', label: 'MeDirect, Beleggingsplannen (gelezen 7/12/2026)', href: BRON.mePlannen },
  { staaft: 'Beide: geen uitlenen, geen fracties, taksen ingehouden, bescherming €20.000/€100.000; zakelijke rekening enkel bij Bolero', label: 'Curvo, Bolero vs MeDirect (4/11/2026)', href: BRON.curvo },
  { staaft: 'Bolero: opt-out meerwaardebelasting, merk van KBC Bank', label: 'Curvo, Bolero review (8/10/2026)', href: BRON.curvoBolero },
  { staaft: 'MeDirect: opt-out meerwaardebelasting, geen ETF-spaarplan', label: 'Curvo, MeDirect review (3/11/2026)', href: BRON.curvoMedirect },
]

const crumbs = [{ label: 'Vergelijkingen', href: '/beste-broker-belgie' }, { label: 'Bolero vs MeDirect' }]

const thL = 'text-left py-3 px-2 font-semibold'
const laagste = (a: number, b: number) => (a < b ? 'font-bold text-primary' : 'text-gray-600')

export default function BoleroVsMeDirectPage() {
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
            Bolero en MeDirect zijn allebei Belgisch, houden alle taksen voor je in en lenen je effecten niet uit. Het verschil zit
            in de kosten en in wat je automatisch kan doen. MeDirect is goedkoper voor ETF&apos;s. Bolero is het voor grote
            aandelenorders, en rekent minder om euro&apos;s te wisselen.
          </p>
          <LastUpdated date={NAGEKEKEN} label="Laatst nagekeken" />
        </header>

        <section className="card mb-10 border-l-4 border-l-accent" aria-labelledby="kort">
          <h2 id="kort" className="font-display text-xl font-bold text-primary mb-3">In het kort</h2>
          <ul className="text-sm text-gray-700 space-y-2 list-disc pl-5">
            <li><strong>ETF&apos;s:</strong> €0 bij MeDirect. Bij Bolero €2,50 tot €250, €5 tot €1.000 en €7,50 tot €2.500.</li>
            <li><strong>Automatisch in ETF&apos;s:</strong> kan bij Bolero (Invest &amp; Repeat), niet bij MeDirect.</li>
            <li><strong>Amerikaanse aandelen:</strong> de wisselkoers weegt zwaar. Wie goedkoper is, <a href="#vs" className="text-accent hover:underline">hangt af van je orderbedrag</a>.</li>
            <li><strong>Taksen en bescherming:</strong> gelijk bij beide.</li>
            <li><strong>Overstappen:</strong> MeDirect betaalt overdrachtskosten terug, Bolero geeft tegoed. <a href="#overstappen" className="text-accent hover:underline">Rekenvoorbeeld</a>.</li>
          </ul>
          <RekeningOpenen brokers={[bolero, medirect]} bron="bolero-vs-medirect-kort" className="mt-5" />
        </section>

        <section className="card mb-10" aria-labelledby="per-order">
          <h2 id="per-order" className="font-display text-xl font-bold text-primary mb-2">Wat kost één order op Euronext?</h2>
          <p className="text-sm text-gray-600 mb-4">
            Makelaarsloon zonder beurstaks: die is bij beide gelijk. Bolero rekent voor ETF&apos;s en aandelen hetzelfde.
          </p>
          <table className="w-full text-sm table-fixed break-words">
            <thead className="border-b border-gray-100">
              <tr>
                <th scope="col" className="text-left py-3 pr-2 text-gray-600 font-semibold">Order</th>
                <th scope="col" className={`${thL} text-red-700`}>Bolero</th>
                <th scope="col" className="text-left py-3 pl-1 font-semibold text-xs sm:text-sm text-green-700">MeDirect ETF</th>
                <th scope="col" className="text-left py-3 pl-1 font-semibold text-xs sm:text-sm text-green-700">MeDirect aandeel</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {orderRijen.map(r => (
                <tr key={r.bedrag}>
                  <th scope="row" className="py-2.5 pr-2 text-left font-medium text-gray-700">{fmt(r.bedrag)}</th>
                  <td className="py-2.5 px-2 text-gray-600">{fmt(r.bolero)}</td>
                  <td className="py-2.5 px-2 text-gray-600">{fmt(r.meEtf)}</td>
                  <td className="py-2.5 px-2 text-gray-600">{fmt(r.meAandeel)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="text-sm text-gray-600 mt-4">
            Koop je elke maand één ETF, dan betaal je bij Bolero {maand(100)} per jaar voor €100 per maand en {maand(500)} voor
            €500 per maand. Bij MeDirect is dat €0, maar je plaatst elke aankoop zelf. Voor aandelen draait het om bij
            ongeveer €33.000 per order: vanaf daar is het maximum van Bolero (€50) lager dan 0,15%.
          </p>
        </section>

        <section className="card mb-10" aria-labelledby="vs">
          <h2 id="vs" className="font-display text-xl font-bold text-primary mb-2">Amerikaanse aandelen: de wisselkoers telt mee</h2>
          <p className="text-sm text-gray-600 mb-4">
            Je betaalt in euro, dus je broker wisselt eerst naar dollar. Bolero rekent daar 0,60% op, MeDirect 0,80%. In deze
            tabel staan makelaarsloon en wisselkost samen, voor één aankoop. De laagste kost staat vet.
          </p>
          <table className="w-full text-sm table-fixed break-words">
            <thead className="border-b border-gray-100">
              <tr>
                <th scope="col" className="w-[28%] text-left py-3 pr-2 text-gray-600 font-semibold">Aankoop</th>
                <th scope="col" className={`${thL} text-red-700`}>Bolero</th>
                <th scope="col" className={`${thL} text-green-700`}>MeDirect</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {vsRijen.map(r => (
                <tr key={r.bedrag}>
                  <th scope="row" className="py-2.5 pr-2 text-left font-medium text-gray-700 align-top">{fmt(r.bedrag, '$')}</th>
                  <td className="py-2.5 px-2 align-top">
                    <span className={laagste(r.bTotaal, r.mTotaal)}>{fmt(r.bTotaal, '$')}</span>
                    <span className="block text-xs text-gray-500">{fmt(r.b.loon, '$')} loon + {fmt(r.b.wissel, '$')} wissel</span>
                  </td>
                  <td className="py-2.5 px-2 align-top">
                    <span className={laagste(r.mTotaal, r.bTotaal)}>{fmt(r.mTotaal, '$')}</span>
                    <span className="block text-xs text-gray-500">{fmt(r.m.loon, '$')} loon + {fmt(r.m.wissel, '$')} wissel</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="text-sm text-gray-600 mt-4">
            Zonder beurstaks (0,35%, bij beide gelijk). Verkoop je en wissel je terug naar euro, dan betaal je de wisselkost
            opnieuw. Bij Bolero kan je gratis een dollarrekening openen, zodat je niet bij elke order opnieuw wisselt. Krijg je
            dividend van een buitenlands aandeel, dan houdt Bolero 2% in (max. €125); bij MeDirect is dat gratis.
          </p>
        </section>

        <section className="card mb-10" aria-labelledby="tabel">
          <h2 id="tabel" className="font-display text-xl font-bold text-primary mb-4">Bolero en MeDirect naast elkaar</h2>
          <table className="w-full text-sm table-fixed break-words hyphens-auto">
            <thead className="border-b border-gray-100">
              <tr>
                <th scope="col" className="w-[34%] text-left py-3 pr-3 text-gray-600 font-semibold">Criterium</th>
                <th scope="col" className={`${thL} text-red-700`}>Bolero</th>
                <th scope="col" className={`${thL} text-green-700`}>MeDirect</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {rows.map(({ label, bo, me }) => (
                <tr key={label}>
                  <th scope="row" className="py-2.5 pr-3 text-left font-medium text-gray-700 align-top">{label}</th>
                  <td className="py-2.5 px-2 text-gray-600 align-top">{bo}</td>
                  <td className="py-2.5 px-2 text-gray-600 align-top">{me}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="text-xs text-gray-500 mt-3">Tarieven zonder beurstaks. Bronnen met datum staan onderaan deze pagina.</p>
          <RekeningOpenen brokers={[bolero, medirect]} bron="bolero-vs-medirect-tabel" className="mt-5" />
        </section>

        <div className="prose-custom max-w-3xl mb-10">
          <h2 id="automatisch">Automatisch beleggen: hier verschillen ze het meest</h2>
          <p>
            Met <strong>Invest &amp; Repeat</strong> herhaalt Bolero je ETF-order op vaste momenten. Dat kan enkel met ETF&apos;s
            uit de Playlist en elke uitvoering kost het gewone makelaarsloon. Bolero haalt het geld niet van je zichtrekening: je
            zorgt zelf dat er genoeg op je Bolero-rekening staat, bv. met een doorlopende opdracht.
          </p>
          <p>
            MeDirect heeft geen automatisch plan voor ETF&apos;s. Het heeft wel <strong>beleggingsplannen in fondsen</strong>, vanaf
            €100 en daarna €25 per maand. Fondsen hebben jaarlijkse kosten, en bij de verkoop van een kapitaliserend fonds betaal
            je 1,32% beurstaks. Meer daarover in de <Link href="/reviews/medirect">review van MeDirect</Link>.
          </p>

          <h2 id="overstappen">Overstappen: wat kost het in elke richting?</h2>
          <p>Voorbeeld: je zet 5 lijnen over (5 verschillende ETF&apos;s of aandelen), elk meer dan €500 waard.</p>
          <ul>
            <li><strong>Van Bolero naar MeDirect:</strong> Bolero rekent 5 × €50 = €250. MeDirect betaalt overdrachtskosten terug tot €100 per lijn en €500 in totaal. Dat dekt de €250.</li>
            <li><strong>Van MeDirect naar Bolero:</strong> MeDirect rekent 5 × €50 = €250. Bolero geeft 5 × €20 = €100 gratis makelaarsloon, 3 maanden geldig. Dat is tegoed voor orders, geen geld.</li>
          </ul>
          <p>Vraag de voorwaarden na voor je de overdracht start: de terugbetaling kan stoppen of veranderen.</p>

          <h2 id="voor-wie">Wanneer speelt welk verschil?</h2>
          <ul>
            <li><strong>Je koopt vooral ETF&apos;s en plaatst zelf je orders:</strong> MeDirect is goedkoper, bij elk bedrag.</li>
            <li><strong>Je wil je ETF-aankopen laten herhalen:</strong> dat kan van deze twee enkel bij Bolero. Saxo en Trade Republic hebben ook een ETF-plan; zie <Link href="/beste-etf-broker-belgie">de beste ETF-broker</Link>.</li>
            <li><strong>Je koopt Belgische aandelen tussen €250 en €10.000:</strong> MeDirect is goedkoper.</li>
            <li><strong>Je koopt vaak Amerikaanse aandelen:</strong> allebei vrij duur door de wisselmarge. Saxo rekent 0,25%; zie <Link href="/vergelijking/bolero-vs-saxo">Bolero vs Saxo</Link> en <Link href="/vergelijking/saxo-vs-medirect">Saxo vs MeDirect</Link>.</li>
            <li><strong>Je belegt met een vennootschap:</strong> MeDirect heeft geen zakelijke rekening, Bolero wel.</li>
          </ul>
          <RekeningOpenen brokers={[bolero, medirect]} bron="bolero-vs-medirect-conclusie" className="my-6" />
          <p>
            Alle tarieven van Bolero staan op <Link href="/belgie/bolero-kosten">Bolero kosten</Link>. Andere bedragen of brokers
            reken je na met de <Link href="/tools/brokerkosten-calculator">brokerkosten-calculator</Link>. Dit is algemene
            informatie, geen persoonlijk advies.
          </p>
        </div>

        <section className="mb-10">
          <h2 className="font-display text-2xl font-bold text-primary mb-5">Veelgestelde vragen over Bolero en MeDirect</h2>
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
