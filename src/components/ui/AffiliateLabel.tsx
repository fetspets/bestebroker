import Link from 'next/link'
import type { Broker } from '@/data/brokers'

/**
 * Zichtbare vermelding naast een knop met een actieve affiliate-link (FSMA: betaalde samenwerking altijd zichtbaar).
 * Met een korte risicowaarschuwing vlak bij de knop, niet enkel in de voet: een promotie voor een beleggingsdienst
 * moet de risico's duidelijk en goed zichtbaar vermelden (art. 44, lid 2, b–c Gedelegeerde Verordening (EU) 2017/565;
 * AFM-boete LYNX 17/04/2025: waarschuwing pas na lang scrollen = niet goed zichtbaar).
 */
export function AffiliateLabel({ broker }: { broker: Pick<Broker, 'affiliateActive'> }) {
  if (!broker.affiliateActive) return null
  return (
    <p className="text-xs leading-snug text-gray-500 mt-1">
      <span className="font-medium text-gray-700">
        Beleggen houdt risico&#39;s in: je kan (een deel van) je inleg verliezen.
      </span>{' '}
      Affiliate-link · betaalde samenwerking.{' '}
      <Link href="/disclaimer#affiliate" className="underline hover:text-accent">
        Wat betekent dit?
      </Link>
    </p>
  )
}

/** Zelfde vermelding naast een boekenlink: elke knop naar bol.com is een partnerlink. */
export function BolAffiliateLabel() {
  return (
    <p className="text-[11px] leading-tight text-gray-500 mt-1">
      Affiliate-link · betaalde samenwerking.{' '}
      <Link href="/disclaimer#affiliate" className="underline hover:text-accent">
        Wat betekent dit?
      </Link>
    </p>
  )
}
