import { WEGING, aandelenKost, transactiekost, type Broker } from '@/data/brokers'
import { maandelijkseEtfKost } from '@/components/broker/EtfKostenTabel'

/**
 * Volgorde in /tools/welke-broker-past-bij-mij: onze gewone score (/methodologie), met drie aanpassingen.
 * 1. Orderkost: niet de vaste score, maar de echte kost van jouw order als percentage van je inleg (0% = 5, 2% of meer = 1).
 * 2. Taksen: telt dubbel bij 'automatisch', niet bij 'zelf', gewoon bij 'maakt niet uit'.
 * 3. Automatisch maandelijks beleggen in ETF's: extra criterium, enkel als de bezoeker dat kiest.
 * Gelijke uitkomst: eerst de laagste kost, dan de hoogste gewone score, dan alfabetisch. Nooit de volgorde van brokers.ts
 * en nooit een commissie: tot 1/1/2027 stond Saxo bij een gelijke score vooraan, enkel omdat het eerst in brokers.ts staat.
 */
export interface WizardAnswers {
  ritme: 'automatisch' | 'maandelijks' | 'soms' | null
  effecten: 'etf' | 'aandelen' | 'mix' | null
  bedrag: 'klein' | 'midden' | 'groot' | null
  taksen: 'automatisch' | 'zelf' | 'gelijk' | null
}

/** Rekenbedrag per keer, in euro. */
export const REKENBEDRAG = { klein: 75, midden: 300, groot: 1000 } as const
/** Aantal keer per jaar dat je belegt. */
export const KEER_PER_JAAR = { automatisch: 12, maandelijks: 12, soms: 4 } as const

const GEWICHT_AUTOMATISCH = 0.15

export interface WizardResultaat {
  broker: Broker
  score: number
  /** Orderkost per keer, zonder beurstaks en wisselkost */
  kostPerKeer: number
  kostPerJaar: number
}

/** Eén aandelenorder op Euronext; null = het tarief voor België is niet eenduidig bekend (DEGIRO). */
function aandeelKost(b: Broker, bedrag: number): number | null {
  if (b.fees.aandelenTarief || b.fees.feeTiers?.length) return aandelenKost(b.fees, bedrag)
  if (b.id === 'trade-republic') return transactiekost(b.fees, bedrag)
  return null
}

function etfKost(b: Broker, bedrag: number, automatisch: boolean): number {
  return automatisch ? maandelijkseEtfKost(b, bedrag).perMaand : transactiekost(b.fees, bedrag)
}

function kostPerKeer(b: Broker, a: WizardAnswers, bedrag: number): number | null {
  const auto = a.ritme === 'automatisch'
  if (a.effecten === 'etf') return etfKost(b, bedrag, auto)
  if (a.effecten === 'aandelen') return aandeelKost(b, bedrag)
  const aandeel = aandeelKost(b, bedrag / 2)
  return aandeel === null ? null : etfKost(b, bedrag / 2, auto) + aandeel
}

/** Automatisch ETF-plan = 5; herhaalde orders die je zelf van geld voorziet (Bolero) = 2,5; niets = 0. */
function automatischScore(b: Broker): number {
  if (b.features.autoInvest) return 5
  return b.features.savingsPlan ? 2.5 : 0
}

export function scoreBrokers(a: WizardAnswers, brokers: Broker[]): { gerangschikt: WizardResultaat[]; zonderTarief: Broker[] } {
  const bedrag = REKENBEDRAG[a.bedrag ?? 'midden']
  const keer = KEER_PER_JAAR[a.ritme ?? 'maandelijks']
  const zonderTarief: Broker[] = []
  const gerangschikt: WizardResultaat[] = []

  for (const broker of brokers) {
    const kost = kostPerKeer(broker, a, bedrag)
    if (kost === null) {
      zonderTarief.push(broker)
      continue
    }
    const gewicht: Record<keyof typeof WEGING, number> = { ...WEGING }
    if (a.taksen === 'automatisch') gewicht.fiscaleAfhandeling *= 2
    if (a.taksen === 'zelf') gewicht.fiscaleAfhandeling = 0
    const punten = {
      ...broker.methodologyScores,
      transactiekosten: Math.max(1, 5 - 2 * ((kost / bedrag) * 100)),
    }
    let som = 0
    let totaal = 0
    for (const k of Object.keys(gewicht) as (keyof typeof WEGING)[]) {
      som += punten[k] * gewicht[k]
      totaal += gewicht[k]
    }
    if (a.ritme === 'automatisch' && a.effecten !== 'aandelen') {
      som += automatischScore(broker) * GEWICHT_AUTOMATISCH
      totaal += GEWICHT_AUTOMATISCH
    }
    gerangschikt.push({
      broker,
      score: Math.round((som / totaal) * 100) / 100,
      kostPerKeer: kost,
      kostPerJaar: kost * keer,
    })
  }

  gerangschikt.sort(
    (x, y) =>
      y.score - x.score ||
      x.kostPerKeer - y.kostPerKeer ||
      y.broker.rating - x.broker.rating ||
      x.broker.name.localeCompare(y.broker.name),
  )
  return { gerangschikt, zonderTarief }
}
