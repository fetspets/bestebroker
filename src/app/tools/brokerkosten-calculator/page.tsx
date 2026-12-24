import type { Metadata } from 'next'
import { brokers } from '@/data/brokers'
import { BrokerCostCalculator } from '@/components/tools/BrokerCostCalculator'
import { BreadcrumbNav } from '@/components/layout/BreadcrumbNav'
import { LastUpdated } from '@/components/ui/LastUpdated'
import { Bronnen, type Bron } from '@/components/ui/Bronnen'
import Link from 'next/link'

const NAGEKEKEN = '2026-12-24'

export const metadata: Metadata = {
  title: 'Brokerkosten Calculator 2026 — Bereken het Verschil over 20 Jaar',
  description:
    'Bereken welke Belgische broker jou het meeste kost over 10, 20 of 30 jaar. Inclusief transactiekosten, beurstaks en meerwaardebelasting (10%, vrijstelling €10.000).',
  openGraph: {
    title: 'Brokerkosten Calculator 2026',
    url: 'https://www.bestebroker.be/tools/brokerkosten-calculator',
    locale: 'nl_BE',
    type: 'website',
  },
  alternates: { canonical: 'https://www.bestebroker.be/tools/brokerkosten-calculator' },
}

const opScore = [...brokers].sort((a, b) => b.rating - a.rating)

const bronnen: Bron[] = [
  { staaft: 'Saxo AutoInvest: €2 per maand voor de aankopen; verkopen minstens €2 per ETF', label: 'Saxo België, AutoInvest (gelezen 24/12/2026)', href: 'https://www.home.saxo/nl-be/products/autoinvest' },
  { staaft: 'Saxo: 0,08% met minimum €2 (Bronze), geen bewaarloon', label: 'Saxo België, rekeningniveaus (gelezen 24/12/2026)', href: 'https://www.home.saxo/nl-be/accounts/account-levels' },
  { staaft: 'ETF-order van €300: Saxo €2, Bolero €5, Keytrade €5,95, Trade Republic €1 (spaarplan €0), DEGIRO €1, MeDirect €0', label: 'Curvo, goedkoopste broker voor ETF’s (15/12/2026)', href: 'https://curvo.eu/nl/goedkoopste-broker-etf-belgie' },
  { staaft: 'DEGIRO: €1 enkel voor de kernselectie op de juiste beurs, anders €3; aansluitingskosten €2,50 per beurs per jaar', label: 'Curvo, beste broker voor ETF’s (15/12/2026)', href: 'https://curvo.eu/nl/artikel/beste-broker-belgie-etf' },
  { staaft: 'Bolero: staffel €2,50 tot €250, €5 tot €1.000, €7,50 tot €2.500, €15 tot €10.000', label: 'Bolero, tarieflijst S101 (gelezen 8/12/2026)', href: 'https://www.bolero.be/uploads/media/667ecf0aabd9a/101-tarieven-nl.pdf' },
  { staaft: 'Keytrade: staffel €2,45 tot €250, €5,95 tot €2.500, €14,95 tot €10.000', label: 'Keytrade Bank, tarieven FEN/05-2026 (gelezen 21/12/2026)', href: 'https://assets.ctfassets.net/pniyec9izm4q/5VbvGvZ0r8C2Pk8wKneOak/01f28d383295f7a2dc45e6dca9e9275c/Tariffs-2026-NL.pdf' },
  { staaft: 'MeDirect: ETF’s €0', label: 'MeDirect, Tariffs & charges (geldig vanaf 1/07/2026, gelezen 7/12/2026)', href: 'https://www.medirect.be/wp-content/uploads/Tariffs-charges-EN.pdf' },
  { staaft: 'Beurstaks op ETF’s: 0,12%, 0,35% of 1,32%', label: 'Curvo, beurstaks van een ETF berekenen', href: 'https://curvo.eu/nl/artikel/hoe-je-de-beurstaks-van-een-etf-berekent' },
  { staaft: 'Meerwaardebelasting 10%, wet van 6 april 2026, vrijstelling €10.000 per persoon', label: 'Curvo, meerwaardebelasting België (15/09/2026)', href: 'https://curvo.eu/nl/artikel/meerwaardebelasting-belgie' },
]

export default function BrokerkostenCalculatorPage() {
  return (
    <div className="section-container py-10">
      <BreadcrumbNav items={[{ label: 'Tools' }, { label: 'Brokerkosten calculator' }]} />

      <header className="mb-6">
        <h1 className="font-display text-3xl md:text-4xl font-bold text-primary mb-3">
          Brokerkosten calculator 2026
        </h1>
        <p className="text-lg text-gray-600 max-w-3xl mb-3">
          Vul je eigen bedragen in en zie wat elke broker je aan orderkosten rekent.
        </p>
        <LastUpdated date={NAGEKEKEN} label="Laatst nagekeken" />
      </header>

      <BrokerCostCalculator brokers={opScore} />

      <div className="mt-10 prose-custom max-w-3xl">
        <h2>Hoe rekenen we?</h2>
        <ul>
          <li><strong>Startbedrag:</strong> één gewone ETF-order op dag één.</li>
          <li>
            <strong>Per maand:</strong> één ETF-aankoop, op de goedkoopste manier bij die broker: een losse order, het gratis
            spaarplan van Trade Republic of AutoInvest van Saxo (€2 per maand).
          </li>
          <li><strong>Bewaarloon:</strong> geen van deze zes brokers rekent dat aan particulieren.</li>
          <li>
            <strong>Niet meegeteld:</strong> verkoopkosten, wisselkosten, de kost van de ETF zelf en de €2,50 per beurs per jaar die
            DEGIRO buiten je thuisbeurs rekent.
          </li>
        </ul>
        <p>
          Kost is maar één punt. Hoe we ook taksen, veiligheid en gebruiksgemak meewegen, lees je in onze{' '}
          <Link href="/methodologie">methodologie</Link>. Rendement uit het verleden is geen garantie. Dit is algemene
          informatie, geen beleggingsadvies: zie de <Link href="/disclaimer">disclaimer</Link>.
        </p>
      </div>

      <div className="my-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
        {[
          { href: '/beste-broker-belgie', label: 'Brokers vergelijken', sub: 'Volledige vergelijkingstabel' },
          { href: '/tools/welke-broker-past-bij-mij', label: 'Welke broker past bij mij?', sub: 'Vier vragen over hoe je belegt' },
        ].map(({ href, label, sub }) => (
          <Link key={href} href={href} className="card hover:shadow-md transition-shadow group">
            <p className="font-semibold text-primary group-hover:text-accent transition-colors">{label}</p>
            <p className="text-sm text-gray-500 mt-0.5">{sub}</p>
          </Link>
        ))}
      </div>

      <Bronnen bronnen={bronnen} nagekeken={NAGEKEKEN} datumPerBron />
    </div>
  )
}
