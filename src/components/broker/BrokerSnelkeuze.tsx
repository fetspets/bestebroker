import type { ReactNode } from 'react'
import Link from 'next/link'
import { transactiekost, type Broker } from '@/data/brokers'
import { goLink, knopNaam } from '@/lib/affiliateLinks'
import { AffiliateLabel } from '@/components/ui/AffiliateLabel'

const eur = (n: number) =>
  new Intl.NumberFormat('nl-BE', { style: 'currency', currency: 'EUR', minimumFractionDigits: n % 1 === 0 ? 0 : 2, maximumFractionDigits: 2 }).format(n)

function taksen(b: Broker): string {
  const alles = b.taxes.tob && b.taxes.dividendTax && b.taxes.reynders && b.taxes.capitalGainsTax
  if (!alles) return 'taksen deels zelf aangeven'
  return b.id === 'trade-republic' ? 'taksen ingehouden, meerwaardebelasting als je dat kiest' : 'taksen ingehouden'
}

/**
 * Compact overzicht met een knop per broker, bedoeld voor de eerste schermen van een lange pagina.
 * Op 22/12/2026 stond de eerste knop op gsm (390 px) pas op 4.230 px (home), 5.858 px (beste broker) en 7.929 px (beste ETF-broker).
 * - Volgorde = zoals doorgegeven; geef altijd de scorevolgorde door, nooit een volgorde op commissie.
 * - Elke broker krijgt dezelfde knop, partner of niet; enkel partners krijgen het label "betaalde samenwerking".
 */
export function BrokerSnelkeuze({
  brokers,
  bron,
  feiten = true,
  feit,
  reviewLink = false,
  className = '',
}: {
  brokers: Broker[]
  bron: string
  /** false = zonder kost en taksen, voor plaatsen waar die al vlak erboven staan */
  feiten?: boolean
  /** eigen feitenregel per broker (uit brokers.ts), in plaats van orderkost en taksen */
  feit?: (b: Broker) => ReactNode
  /** true = de brokernaam linkt naar onze review */
  reviewLink?: boolean
  className?: string
}) {
  return (
    <ul className={`not-prose divide-y divide-gray-100 border-y border-gray-100 ${className}`}>
      {brokers.filter(b => b.affiliateUrl).map(b => (
        <li key={b.id} className="py-3">
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="font-semibold text-primary">
                {reviewLink ? (
                  <Link href={`/reviews/${b.slug}`} className="hover:text-accent hover:underline">{b.name}</Link>
                ) : (
                  b.name
                )}{' '}
                <span className="text-xs font-normal text-gray-500">{b.rating.toFixed(1).replace('.', ',')}/5</span>
              </p>
            </div>
            <a
              href={goLink(b.id, bron)}
              target="_blank"
              rel="sponsored nofollow noopener"
              aria-label={`Rekening openen bij ${knopNaam(b)}`}
              className="flex-shrink-0 inline-flex items-center min-h-[44px] bg-accent text-white text-sm font-semibold px-4 rounded-lg hover:bg-opacity-90 whitespace-nowrap"
            >
              Naar {knopNaam(b)} →
            </a>
          </div>
          {feiten && (
            <p className="mt-1.5 text-xs text-gray-600">
              {feit ? feit(b) : (
                <>
                  ETF-order van €1.000: {eur(transactiekost(b.fees, 1000))}
                  {b.id === 'degiro' ? ' (kernselectie)' : ''} · {taksen(b)}
                </>
              )}
            </p>
          )}
          <AffiliateLabel broker={b} />
        </li>
      ))}
    </ul>
  )
}
