import type { Metadata } from 'next'
import Link from 'next/link'
import { brokers } from '@/data/brokers'
import { LastUpdated } from '@/components/ui/LastUpdated'
import { BreadcrumbNav } from '@/components/layout/BreadcrumbNav'
import { KrososBlok } from '@/components/partners/KrososBlok'
import { Bronnen, articleJsonLd } from '@/components/ui/Bronnen'
import { mwbBronnen, MWB_NAGEKEKEN } from '@/data/mwbBronnen'

export const metadata: Metadata = {
  title: 'Meerwaardebelasting en Brokers 2026 — Wie regelt het automatisch?',
  description:
    'Overzicht van welke Belgische broker de meerwaardebelasting (10%) automatisch inhoudt in 2026 en wat dit betekent voor jouw beleggingsstrategie.',
  openGraph: {
    title: 'Meerwaardebelasting 2026 — Welke broker regelt het?',
    url: 'https://www.bestebroker.be/broker-meerwaardebelasting-2026',
    locale: 'nl_BE',
    type: 'article',
  },
  alternates: { canonical: 'https://www.bestebroker.be/broker-meerwaardebelasting-2026' },
}

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Wanneer gaat de meerwaardebelasting in voege in België?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'De meerwaardebelasting van 10% geldt voor meerwaarden vanaf 1 januari 2026. De wet dateert van 6 april 2026 en verscheen op 21 april 2026 in het Belgisch Staatsblad. Meerwaarden tot en met 31 december 2025 zijn niet belast.',
      },
    },
    {
      '@type': 'Question',
      name: 'Hoeveel bedraagt de vrijstelling voor de meerwaardebelasting?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'De jaarlijkse vrijstelling bedraagt €10.000 per persoon. Op de winst boven dit bedrag betaal je 10% belasting. Verliezen mag je aftrekken van meerwaarden uit hetzelfde jaar; overdragen naar een volgend jaar kan niet. Een Belgische bank houdt bij verkoop 10% in zonder rekening te houden met je vrijstelling: die vraag je terug via je aangifte.',
      },
    },
    {
      '@type': 'Question',
      name: 'Regelt mijn broker de meerwaardebelasting voor mij?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Saxo, Bolero, MeDirect en Keytrade houden de belasting in bij verkoop; uitzetten en zelf aangeven kan. Trade Republic doet dit op een Belgische rekening (sinds 15/09/2026) als je kiest voor opt-in. DEGIRO doet dit niet — jij moet dan zelf aangifte doen.',
      },
    },
  ],
}

export default function MeerwaardebelastingPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            articleJsonLd({
              headline: 'Meerwaardebelasting 2026 en brokers — wie regelt het voor jou?',
              description: 'Welke Belgische broker de meerwaardebelasting van 10% inhoudt, wat je zelf nog moet doen en wat er gebeurt met verkopen van januari tot mei 2026.',
              url: 'https://www.bestebroker.be/broker-meerwaardebelasting-2026',
              dateModified: MWB_NAGEKEKEN,
            }),
          ),
        }}
      />

      <div className="section-container py-10">
        <BreadcrumbNav items={[{ label: 'Beste broker België', href: '/beste-broker-belgie' }, { label: 'Meerwaardebelasting 2026' }]} />

        <header className="mb-8">
          <h1 className="font-display text-3xl md:text-4xl font-bold text-primary mb-3">
            Meerwaardebelasting 2026 en brokers — wie regelt het voor jou?
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl mb-4">
            Sinds 1 januari 2026 betaal je in België 10% op financiële meerwaarden boven €10.000 per jaar.
            Of je broker die taks inhoudt of jij ze zelf aangeeft, is nu een echt verschil tussen Belgische en buitenlandse brokers.
          </p>
          <LastUpdated date={MWB_NAGEKEKEN} />
        </header>

        {/* Broker table */}
        <section className="mb-10 card">
          <h2 className="font-display text-xl font-bold text-primary mb-4">Welke broker regelt de meerwaardebelasting?</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm table-fixed break-words hyphens-auto" lang="nl-BE">
              <thead className="text-left border-b border-gray-100">
                <tr>
                  <th className="pb-3 font-semibold w-[28%]">Broker</th>
                  <th className="pb-3 font-semibold w-[22%]">Type</th>
                  <th className="pb-3 font-semibold text-center w-[18%]">Inhouding</th>
                  <th className="pb-3 font-semibold">Opmerking</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {brokers.map(broker => (
                  <tr key={broker.id}>
                    <td className="py-3">
                      <Link href={`/reviews/${broker.slug}`} className="font-semibold text-primary hover:text-accent">
                        {broker.name}
                      </Link>
                    </td>
                    <td className="py-3">
                      <span className={`text-xs px-2 py-0.5 rounded font-medium ${broker.type !== 'buitenlands' ? 'bg-green-100 text-success' : 'bg-orange-100 text-orange-700'}`}>
                        {broker.type}
                      </span>
                    </td>
                    <td className="py-3 text-center text-xl">
                      {broker.taxes.capitalGainsTax ? '✅' : '❌'}
                    </td>
                    <td className="py-3 text-sm text-gray-600">
                      {broker.id === 'bolero' && 'Ingehouden bij verkoop, uitzetten kan'}
                      {broker.id === 'saxo' && 'Ingehouden bij verkoop, uitzetten kan'}
                      {broker.id === 'medirect' && 'Ingehouden bij verkoop, uitzetten kan'}
                      {broker.id === 'degiro' && 'Zelf aangifte doen vereist'}
                      {broker.id === 'trade-republic' && 'Belgische rekening: bij opt-in (sinds 15/09/2026)'}
                      {broker.id === 'keytrade' && 'Ingehouden bij verkoop, uitzetten kan'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          <p className="text-xs text-amber-700 mt-4 flex items-start gap-1.5 border-t border-gray-100 pt-3">
            <span className="flex-shrink-0">⚠</span>
            <span>
              <strong>Let op:</strong> de €10.000 vrijstelling wordt <em>niet automatisch</em> verrekend
              bij de inhouding. Je vraagt ze zelf terug via je belastingaangifte. Voor verkopen van
              1 januari t.e.m. 31 mei 2026 verschilt het per bank: Belfius stuurde een brief om te betalen,
              Saxo houdt later alsnog in, Argenta hield niets in. Wat niet is ingehouden, geef je zelf aan.
            </span>
          </p>
          <p className="text-sm text-gray-600 mt-3">
            Inhouden of zelf aangeven, per paar uitgewerkt:{' '}
            <Link href="/vergelijking/bolero-vs-saxo#meerwaardebelasting" className="text-accent hover:underline">Bolero vs Saxo</Link> en{' '}
            <Link href="/vergelijking/saxo-vs-degiro#meerwaardebelasting" className="text-accent hover:underline">Saxo vs DEGIRO</Link>.
          </p>
          </div>
        </section>

        {/* Explanation */}
        <div className="prose-custom max-w-3xl mb-10">
          <h2>Wat is de meerwaardebelasting?</h2>
          <p>
            De meerwaardebelasting is een belasting van <strong>10%</strong> op de netto vermogenswinst die je realiseert
            bij de verkoop van financiële activa (aandelen, ETFs, obligaties).
            De eerste <strong>€10.000 aan jaarlijkse winst</strong> is vrijgesteld.
          </p>

          <h3>Voorbeeld</h3>
          <p>
            Stel: je verkoopt je ETF-positie met een gerealiseerde winst van €35.000 in 2026.
          </p>
          <ul>
            <li>Vrijstelling: €10.000</li>
            <li>Belastbaar: €35.000 − €10.000 = €25.000</li>
            <li>Te betalen: 10% × €25.000 = <strong>€2.500</strong></li>
          </ul>

          <h3>Wat als je broker niets inhoudt?</h3>
          <p>
            Als je belegt via een broker die de belasting niet inhoudt (bv. DEGIRO, of een oude Duitse rekening bij Trade Republic), ben jij verantwoordelijk voor:
          </p>
          <ul>
            <li>Bijhouden van alle aan- en verkooptransacties</li>
            <li>Berekenen van de netto vermogenswinst</li>
            <li>Aangifte doen in de personenbelasting</li>
            <li>Betaling van de belasting</li>
          </ul>
          <p>
            Belgische brokers houden de taks bij verkoop voor je in, tenzij je kiest voor opt-out. Ze houden 10% in op de volledige
            meerwaarde, zonder je vrijstelling of verliezen mee te tellen. De vrijstelling van €10.000 vraag je dus altijd zelf aan
            in je aangifte; wat te veel is ingehouden, krijg je zo terug.
          </p>

          <p>
            Hoeveel kan je dit jaar nog binnen je vrijstelling verkopen, en wat gaat er op 31 december verloren? Lees{' '}
            <Link href="/belgie/belastingvrij-verkopen-voor-31-december" className="text-accent underline">belastingvrij verkopen vóór 31 december</Link>{' '}
            (met voorbeelden voor alleenstaanden en koppels).
          </p>

          <KrososBlok bron="broker-mwb-2026" />

          <h2>Veelgestelde vragen</h2>

          <h3>Wanneer gaat de meerwaardebelasting in voege?</h3>
          <p>
            De belasting geldt voor meerwaarden vanaf <strong>1 januari 2026</strong>. De wet dateert van 6 april 2026
            en verscheen op 21 april 2026 in het Belgisch Staatsblad. Meerwaarden tot en met 31 december 2025 zijn niet belast
            (<a href="https://curvo.eu/nl/artikel/meerwaardebelasting-belgie" target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">Curvo, 15/09/2026</a>).
            {' '}<LastUpdated date="2026-10-23" label="Laatste controle" />
          </p>

          <h3>Geldt de vrijstelling per persoon of per huishouden?</h3>
          <p>
            Per persoon. Gehuwden hebben elk een eigen vrijstelling van €10.000. Volgens Argenta geldt dat bij een
            gemeenschapsstelsel ook als de rekening op naam van één partner staat. Voorbeelden voor koppels staan in{' '}
            <Link href="/belgie/belastingvrij-verkopen-voor-31-december" className="text-accent hover:underline">belastingvrij verkopen vóór 31 december</Link>.
          </p>

          <h3>Telt een niet-gerealiseerde meerwaarde mee?</h3>
          <p>
            Nee. Enkel <em>gerealiseerde</em> meerwaarden (bij verkoop) zijn belastbaar. Zolang je je ETFs niet verkoopt,
            betaal je geen meerwaardebelasting.
          </p>

          <h3>Kan ik de vrijstelling doorschuiven als ik die niet volledig gebruik?</h3>
          <p>
            Gedeeltelijk. Enkel wat je van de eerste schijf van €1.000 niet gebruikt, schuift door: realiseer je €200
            meerwaarde, dan gaat €800 mee; realiseer je €1.000 of meer, dan schuift er niets door. Het cumulatieve maximum
            is €5.000 extra: wie vijf jaar niets realiseert, komt op een vrijstelling van €15.000.
          </p>
        </div>

        <Bronnen bronnen={mwbBronnen} nagekeken={MWB_NAGEKEKEN} datumPerBron />

        {/* Related links */}
        <nav className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            { href: '/beste-broker-belgie', label: 'Beste broker vergelijking', sub: 'Alle brokers vergeleken' },
            { href: '/belgie/meerwaardebelasting-broker', label: 'Meerwaardebelasting uitgelegd', sub: 'Uitgebreide fiscale uitleg' },
            { href: '/belgie/tob-uitleg', label: 'TOB uitgelegd', sub: 'Taks op beursverrichtingen' },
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
