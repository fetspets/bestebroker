import type { Metadata } from 'next'
import Link from 'next/link'
import { LastUpdated } from '@/components/ui/LastUpdated'
import { BreadcrumbNav, breadcrumbJsonLd } from '@/components/layout/BreadcrumbNav'
import { KrososBlok } from '@/components/partners/KrososBlok'
import { Bronnen, articleJsonLd } from '@/components/ui/Bronnen'
import { mwbBronnen, MWB_NAGEKEKEN } from '@/data/mwbBronnen'

export const metadata: Metadata = {
  title: 'Meerwaardebelasting in België — Uitleg voor Beleggers 2026',
  description:
    'Alles over de Belgische meerwaardebelasting (10%) voor beleggers in 2026: vrijstelling €10K, wie moet aangifte doen, welke broker regelt het automatisch.',
  openGraph: {
    title: 'Meerwaardebelasting België voor Beleggers 2026',
    url: 'https://www.bestebroker.be/belgie/meerwaardebelasting-broker',
    locale: 'nl_BE',
    type: 'article',
  },
  alternates: { canonical: 'https://www.bestebroker.be/belgie/meerwaardebelasting-broker' },
}

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Hoeveel bedraagt de meerwaardebelasting in België?',
      acceptedAnswer: { '@type': 'Answer', text: '10% op netto vermogenswinst boven een vrijstelling van €10.000 per jaar per persoon.' },
    },
    {
      '@type': 'Question',
      name: 'Geldt de meerwaardebelasting ook voor ETFs?',
      acceptedAnswer: { '@type': 'Answer', text: 'Ja. Accumulerende ETFs (die geen dividend uitkeren) vallen ook onder de meerwaardebelasting bij realisatie van winst.' },
    },
    {
      '@type': 'Question',
      name: 'Kan ik verliezen verrekenen met de meerwaardebelasting?',
      acceptedAnswer: { '@type': 'Answer', text: 'Ja, maar enkel binnen hetzelfde jaar: gerealiseerde verliezen mag je aftrekken van gerealiseerde winsten uit datzelfde jaar. Overdragen naar een volgend jaar kan niet. De bank houdt bij de inhouding geen rekening met je verliezen; je trekt ze af in je aangifte.' },
    },
    {
      '@type': 'Question',
      name: 'Moet ik de meerwaardebelasting zelf aangeven?',
      acceptedAnswer: { '@type': 'Answer', text: 'Belgische brokers (zoals Saxo en Bolero) houden de 10% in bij verkoop sinds 1 juni 2026, tenzij je kiest voor opt-out. De €10.000 vrijstelling en een eventuele overgedragen vrijstelling vraag je altijd zelf aan via je belastingaangifte. Bij DEGIRO, en bij een oude Duitse rekening van Trade Republic, bereken en geef je de meerwaarde zelf aan. Verkopen van 1 januari tot 31 mei 2026: het verschilt per bank of die later werden ingehouden.' },
    },
  ],
}

export default function MeerwaardebelastingBrokerPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            articleJsonLd({
              headline: 'Meerwaardebelasting in België — alles wat beleggers moeten weten',
              description: 'De Belgische meerwaardebelasting van 10%: vrijstelling, verliezen, welke activa, wat je broker inhoudt en wat je zelf aangeeft.',
              url: 'https://www.bestebroker.be/belgie/meerwaardebelasting-broker',
              dateModified: MWB_NAGEKEKEN,
            }),
          ),
        }}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd([{ label: 'België fiscaal', href: '/beste-broker-belgie' }, { label: 'Meerwaardebelasting' }])) }} />

      <div className="section-container py-10">
        <BreadcrumbNav items={[{ label: 'België fiscaal', href: '/beste-broker-belgie' }, { label: 'Meerwaardebelasting' }]} />

        <header className="mb-8">
          <h1 className="font-display text-3xl md:text-4xl font-bold text-primary mb-3">
            Meerwaardebelasting in België — alles wat beleggers moeten weten
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl mb-4">
            Sinds 1 januari 2026 betalen Belgische beleggers 10% belasting op gerealiseerde vermogenswinsten boven
            €10.000 per jaar. Wij leggen uit hoe het werkt, wat je zelf moet doen en welke broker dit automatisch regelt.
          </p>
          <LastUpdated date={MWB_NAGEKEKEN} />
        </header>

        {/* Key facts */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
          {[
            { label: 'Tarief', value: '10%', sub: 'op netto vermogenswinst' },
            { label: 'Vrijstelling', value: '€10.000', sub: 'per persoon per jaar' },
            { label: 'Geldt sinds', value: '1/1/2026', sub: 'wet van 6 april 2026, met terugwerkende kracht' },
          ].map(({ label, value, sub }) => (
            <div key={label} className="card text-center">
              <p className="text-3xl font-bold text-accent font-display">{value}</p>
              <p className="font-semibold text-primary mt-1">{label}</p>
              <p className="text-sm text-gray-500 mt-0.5">{sub}</p>
            </div>
          ))}
        </div>

        <div className="prose-custom max-w-3xl mb-10">
          <h2>Wat is de meerwaardebelasting?</h2>
          <p>
            De meerwaardebelasting is een belasting van <strong>10%</strong> op de netto
            <em> gerealiseerde</em> vermogenswinst die je maakt bij de verkoop van financiële activa:
            aandelen, ETFs, obligaties en andere effecten.
          </p>
          <p>
            <strong>Gerealiseerd</strong> betekent: enkel als je verkoopt. Zolang je je ETF aanhoudt,
            betaal je geen meerwaardebelasting — ook al is de waarde gestegen.
          </p>

          <h2>De vrijstelling van €10.000</h2>
          <p>
            De eerste €10.000 aan netto vermogenswinst per jaar per persoon is vrijgesteld.
            Gehuwden hebben elk een eigen vrijstelling; volgens Argenta geldt dat bij een gemeenschapsstelsel ook als de
            rekening op naam van één partner staat.
          </p>

          <h3>Rekenvoorbeeld</h3>
          <div className="not-prose bg-gray-50 rounded-xl p-4 my-4 text-sm">
            <p className="font-semibold text-primary mb-2">Situatie: je verkoopt ETFs met €25.000 winst in 2026</p>
            <div className="space-y-1 text-gray-700">
              <div className="flex justify-between"><span>Gerealiseerde winst:</span><span className="font-medium">€25.000</span></div>
              <div className="flex justify-between"><span>Vrijstelling:</span><span className="font-medium text-success">- €10.000</span></div>
              <div className="flex justify-between border-t border-gray-200 pt-1 mt-1"><span>Belastbare winst:</span><span className="font-medium">€15.000</span></div>
              <div className="flex justify-between font-bold"><span>Te betalen (10%):</span><span className="text-danger">€1.500</span></div>
            </div>
          </div>

          <h3>Carry-forward: ongebruikte vrijstelling doorschuiven</h3>
          <p>
            Enkel de <strong>eerste schijf van €1.000</strong> van je vrijstelling is overdraagbaar: wat je daarvan in
            een jaar niet gebruikt, schuift door naar volgende jaren (€200 meerwaarde → €800 door; €1.000 of meer → niets),
            met een cumulatief maximum van <strong>€5.000</strong>. Na 5 jaar kan jouw totale jaarlijkse vrijstelling dus oplopen
            tot <strong>€15.000</strong>.
          </p>
          <div className="not-prose bg-amber-50 border border-amber-200 rounded-xl p-4 my-4 text-sm">
            <p className="font-semibold text-amber-800 mb-1">⚠ Vrijstelling is niet automatisch — actie vereist</p>
            <p className="text-amber-900 leading-relaxed">
              De €10.000 vrijstelling (en eventuele carry-forward) wordt <strong>niet automatisch
              verrekend door de broker</strong>. Ook als jouw broker bronheffing inhoudt (zoals Saxo of Bolero),
              moet je de vrijstelling <strong>zelf claimen via jouw jaarlijkse belastingaangifte</strong>.
              De broker houdt 10% in op het volledige winstbedrag — de vrijstelling wordt achteraf
              teruggestort via de aangifte.
            </p>
          </div>

          <h2>Verliesverrekening</h2>
          <p>
            Gerealiseerde verliezen mag je aftrekken van gerealiseerde winsten <strong>binnen
            hetzelfde inkomstenjaar</strong>. Verliezen overdragen naar een volgend jaar kan niet. Je broker houdt
            bij de inhouding geen rekening met je verliezen: je trekt ze af in je aangifte.
          </p>

          <h2>Welke assets vallen eronder?</h2>
          <ul>
            <li>✅ Aandelen</li>
            <li>✅ Accumulerende ETFs</li>
            <li>✅ Distribuerende ETFs</li>
            <li>✅ Obligaties (de meerwaarde, niet de rente)</li>
            <li>✅ Fondsen</li>
            <li>✅ Crypto-activa</li>
            <li>✅ Goud als belegging</li>
            <li>✅ Bepaalde derivaten</li>
            <li>✅ Levensverzekeringen tak 21, 23 en 44</li>
            <li>❌ Vastgoed — valt onder een ander stelsel</li>
          </ul>

          <h2>Welke broker regelt dit voor mij?</h2>
          <p>
            Belgische brokers zoals <strong>Saxo Bank</strong> en <strong>Bolero</strong> houden sinds 1 juni 2026
            de meerwaardebelasting in bij elke verkoop, net zoals ze de TOB inhouden. Uitzetten (opt-out) kan; dan geef je
            alles zelf aan. Ook met inhouding vraag je je vrijstelling zelf terug via je aangifte.
          </p>
          <p>
            <strong>DEGIRO</strong> doet dit niet: jij bent dan zelf verantwoordelijk voor de berekening en aangifte in de
            personenbelasting. <strong>Trade Republic</strong> houdt de belasting in op een Belgische rekening (sinds
            15/09/2026) als je kiest voor opt-in; op een oude Duitse rekening geef je ze zelf aan.
          </p>
          <p>
            <Link href="/broker-meerwaardebelasting-2026" className="text-accent hover:underline">
              → Bekijk het overzicht van welke broker wat regelt
            </Link>
          </p>

          <h2>Overgangsperiode: 1 januari – 31 mei 2026</h2>
          <div className="not-prose bg-orange-50 border border-orange-200 rounded-xl p-4 my-4 text-sm">
            <p className="font-semibold text-orange-800 mb-1">📅 Geen automatische inhouding vóór 1 juni 2026</p>
            <p className="text-orange-900 leading-relaxed">
              Belgische banken en brokers houden de taks pas automatisch in vanaf <strong>1 juni 2026</strong>. Voor
              verkopen tussen 1 januari en 31 mei 2026 verschilt het per bank: Saxo zou die later alsnog inhouden
              (eind van de zomer, volgens de Saxo-FAQ van 31/03/2026), Belfius stuurde zijn klanten midden 2026 een brief
              om de taks voor die periode te betalen (Belfius, 15/06/2026), en Argenta houdt niets in voor die periode
              (Argenta, 23/04/2026). Kijk in je jaaroverzicht na wat er voor jou werd ingehouden; wat niet werd
              ingehouden, geef je zelf aan.
            </p>
          </div>

          <p>
            Hoeveel kan je dit jaar nog binnen je vrijstelling verkopen, en wat gaat er op 31 december verloren? Lees{' '}
            <Link href="/belgie/belastingvrij-verkopen-voor-31-december" className="text-accent underline">belastingvrij verkopen vóór 31 december</Link>{' '}
            (met voorbeelden voor alleenstaanden en koppels).
          </p>

          <KrososBlok bron="mwb-broker" />

          <h2>Veelgestelde vragen</h2>

          <h3>Moet ik meerwaardebelasting betalen als ik nooit verkoop?</h3>
          <p>
            Nee. De belasting is enkel verschuldigd op <em>gerealiseerde</em> winsten. Als je buy-and-hold
            belegt en nooit verkoopt, betaal je geen meerwaardebelasting. Bij overlijden gaat de portefeuille
            over via de erfenis — maar dat valt buiten dit artikel.
          </p>

          <h3>Wat als ik minder dan €10.000 winst per jaar maak?</h3>
          <p>
            Dan betaal je geen meerwaardebelasting. De vrijstelling van €10.000 geldt per jaar.
          </p>

          <h3>Is de Reynders-taks hetzelfde als de meerwaardebelasting?</h3>
          <p>
            Nee. De <strong>Reynders-taks</strong> is een bestaande belasting (30%) op de
            rentegerelateerde component bij verkoop van beleggingsfondsen met obligatiedeel.
            De <strong>meerwaardebelasting</strong> is de nieuwe 10%-belasting op alle vermogenswinsten.
            Ze bestaan naast elkaar.
          </p>

          <h2>Geldt de meerwaardebelasting ook voor crypto?</h2>
          <p>
            Ja. Crypto-activa vallen onder de meerwaardebelasting van 10% (Belfius, 15/06/2026). De vrijstelling van
            €10.000 geldt voor al je financiële activa samen, crypto inbegrepen.
          </p>
          <p>
            Praktisch verschil met effecten: op crypto wordt de taks vaak niet ingehouden. Bolero bijvoorbeeld houdt op
            crypto geen meerwaardebelasting in. Kijk bij je cryptoplatform na wat het doet; wat niet is ingehouden, geef je zelf aan.
          </p>
        </div>

        <Bronnen bronnen={mwbBronnen} nagekeken={MWB_NAGEKEKEN} datumPerBron />

        <nav className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            { href: '/broker-meerwaardebelasting-2026', label: 'Welke broker regelt de MWB?', sub: 'Overzicht per broker' },
            { href: '/belgie/tob-uitleg', label: 'TOB uitgelegd', sub: 'De taks op beursverrichtingen' },
            { href: '/beste-broker-belgie', label: 'Beste broker vergelijking', sub: 'Alle brokers naast elkaar' },
            { href: '/tools/brokerkosten-calculator', label: 'Kostencalculator', sub: 'Bereken de impact op jouw portefeuille' },
          ].map(({ href, label, sub }) => (
            <Link key={href} href={href} className="card hover:shadow-md transition-shadow group">
              <p className="font-semibold text-primary group-hover:text-accent transition-colors">{label}</p>
              <p className="text-sm text-gray-500 mt-0.5">{sub}</p>
            </Link>
          ))}
        </nav>
      </div>
    </>
  )
}
