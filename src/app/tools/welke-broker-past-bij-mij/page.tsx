import type { Metadata } from 'next'
import Link from 'next/link'
import { BrokerWizard } from '@/components/tools/BrokerWizard'
import { BreadcrumbNav } from '@/components/layout/BreadcrumbNav'
import { LastUpdated } from '@/components/ui/LastUpdated'
import { brokers } from '@/data/brokers'

const NAGEKEKEN = '2027-01-01'

const datum = (d: string) =>
  new Intl.DateTimeFormat('nl-BE', { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(d))

// Zelfde titel als voordien; enkel de beschrijving beloofde een 'beste broker voor jouw situatie' (klinkt als persoonlijk advies).
const beschrijving =
  'Vier vragen over hoe je belegt. Je ziet per broker wat je orders per jaar kosten en welke taksen hij inhoudt. Zonder account of e-mailadres.'

export const metadata: Metadata = {
  title: 'Welke Broker Past bij Mij? — Gratis Broker-Quiz voor Belgen',
  description: beschrijving,
  openGraph: {
    title: 'Welke broker past bij mij?',
    description: beschrijving,
    url: 'https://www.bestebroker.be/tools/welke-broker-past-bij-mij',
    locale: 'nl_BE',
    type: 'website',
  },
  alternates: { canonical: 'https://www.bestebroker.be/tools/welke-broker-past-bij-mij' },
}

export default function WelkeBrokerPage() {
  const opDatum = [...brokers].sort((a, b) => a.lastVerified.localeCompare(b.lastVerified))
  return (
    <div className="section-container py-10">
      <BreadcrumbNav items={[{ label: 'Tools' }, { label: 'Welke broker past bij mij?' }]} />

      <header className="mb-6">
        <h1 className="font-display text-3xl md:text-4xl font-bold text-primary mb-3">
          Welke broker past bij jou?
        </h1>
        <p className="text-lg text-gray-600 max-w-xl mb-3">
          Beantwoord 4 vragen en zie wat zes brokers je per jaar kosten. Zonder account of e-mailadres.
        </p>
        <LastUpdated date={NAGEKEKEN} label="Berekening nagekeken" />
      </header>

      <BrokerWizard />

      <div className="mt-10 prose-custom max-w-3xl">
        <h2>Hoe komt de volgorde tot stand?</h2>
        <p>
          We vertrekken van onze gewone score, uitgelegd in de <Link href="/methodologie">methodologie</Link>. Je antwoorden passen
          die aan:
        </p>
        <ul>
          <li>
            <strong>Kosten:</strong> we rekenen met een order van €75, €300 of €1.000 op Euronext. Hoe groter de kost tegenover je
            inleg, hoe lager de score.
          </li>
          <li>
            <strong>Allebei:</strong> dan gaat de helft van je inleg naar een ETF en de helft naar een aandeel, in twee orders.
          </li>
          <li>
            <strong>Taksen:</strong> wil je ze laten inhouden, dan telt dat punt dubbel. Geef je ze zelf aan, dan telt het niet mee.
          </li>
          <li>
            <strong>Automatisch beleggen:</strong> telt enkel mee als je dat kiest, en enkel voor ETF’s.
          </li>
          <li>
            <strong>Commissie:</strong> telt nooit mee. Bij een gelijke score staat de broker met de laagste kost eerst.
          </li>
        </ul>
        <p>
          <strong>Niet meegeteld:</strong> beurstaks, wisselkosten (bijvoorbeeld voor Amerikaanse aandelen) en de kost van de ETF zelf.
        </p>
        <p>
          De tarieven komen uit onze reviews, waar je per broker de bron vindt. Laatst nagekeken:{' '}
          {opDatum.map((b, i) => (
            <span key={b.id}>
              {i > 0 && ', '}
              <Link href={`/reviews/${b.slug}`}>{b.name}</Link> op {datum(b.lastVerified)}
            </span>
          ))}
          . Kijk de tarievenlijst van de broker na voor je een rekening opent.
        </p>
        <p>
          Wil je met je eigen bedragen rekenen? Gebruik de <Link href="/tools/brokerkosten-calculator">kostencalculator</Link>, of
          bekijk <Link href="/beste-broker-belgie">de volledige vergelijking van brokers</Link>. Dit is algemene informatie, geen
          persoonlijk advies.
        </p>
      </div>
    </div>
  )
}
