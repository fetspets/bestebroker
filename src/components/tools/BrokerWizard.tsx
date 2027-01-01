'use client'

import { useEffect, useRef, useState } from 'react'
import { brokers, type Broker } from '@/data/brokers'
import { KEER_PER_JAAR, REKENBEDRAG, scoreBrokers, type WizardAnswers, type WizardResultaat } from '@/lib/wizardScoring'
import { BrokerSnelkeuze } from '@/components/broker/BrokerSnelkeuze'

const LEEG: WizardAnswers = { ritme: null, effecten: null, bedrag: null, taksen: null }

const eur = (n: number) =>
  new Intl.NumberFormat('nl-BE', { style: 'currency', currency: 'EUR', minimumFractionDigits: n % 1 === 0 ? 0 : 2, maximumFractionDigits: 2 }).format(n)

interface Vraag {
  sleutel: keyof WizardAnswers
  titel: string
  uitleg: string
  opties: { waarde: string; label: string; kort: string }[]
}

const VRAGEN: Vraag[] = [
  {
    sleutel: 'ritme',
    titel: 'Hoe wil je beleggen?',
    uitleg: 'Niet elke broker kan automatisch elke maand een ETF voor je kopen.',
    opties: [
      { waarde: 'automatisch', label: 'Elke maand, automatisch', kort: 'elke maand automatisch' },
      { waarde: 'maandelijks', label: 'Elke maand, ik plaats de order zelf', kort: 'elke maand zelf' },
      { waarde: 'soms', label: 'Enkele keren per jaar', kort: '4 keer per jaar' },
    ],
  },
  {
    sleutel: 'effecten',
    titel: 'Wat wil je kopen?',
    uitleg: 'Sommige brokers rekenen voor een aandeel meer dan voor een ETF.',
    opties: [
      { waarde: 'etf', label: 'ETF’s (fondsen die een index volgen)', kort: 'ETF’s' },
      { waarde: 'aandelen', label: 'Losse aandelen', kort: 'aandelen' },
      { waarde: 'mix', label: 'Allebei', kort: 'ETF’s en aandelen' },
    ],
  },
  {
    sleutel: 'bedrag',
    titel: 'Hoeveel leg je per keer in?',
    uitleg: 'Een vaste kost van €2 weegt zwaar op €75, maar amper op €1.000.',
    opties: [
      { waarde: 'klein', label: 'Minder dan €100', kort: `${eur(REKENBEDRAG.klein)} per keer` },
      { waarde: 'midden', label: '€100 tot €500', kort: `${eur(REKENBEDRAG.midden)} per keer` },
      { waarde: 'groot', label: 'Meer dan €500', kort: `${eur(REKENBEDRAG.groot)} per keer` },
    ],
  },
  {
    sleutel: 'taksen',
    titel: 'Wil je dat de broker je taksen inhoudt?',
    uitleg:
      'Alle zes houden de beurstaks in. DEGIRO houdt de meerwaardebelasting niet in, Trade Republic enkel als je dat kiest.',
    opties: [
      { waarde: 'automatisch', label: 'Ja, zo veel mogelijk', kort: 'taksen laten inhouden' },
      { waarde: 'zelf', label: 'Nee, ik geef ze zelf aan', kort: 'taksen zelf aangeven' },
      { waarde: 'gelijk', label: 'Maakt me niet uit', kort: 'taksen: geen voorkeur' },
    ],
  },
]

function taksZin(b: Broker): string {
  if (b.id === 'trade-republic') return 'taksen ingehouden, meerwaardebelasting als je dat kiest'
  return b.taxes.capitalGainsTax ? 'taksen ingehouden' : 'meerwaardebelasting zelf aangeven'
}

function planZin(b: Broker): string {
  if (b.features.autoInvest) return 'automatisch ETF-plan'
  return b.features.savingsPlan ? 'herhaalt je order, geld stort je zelf' : 'geen automatisch ETF-plan'
}

export function BrokerWizard() {
  const [stap, setStap] = useState(0)
  const [antwoorden, setAntwoorden] = useState<WizardAnswers>(LEEG)
  const kop = useRef<HTMLHeadingElement>(null)
  const gestart = useRef(false)

  // Na elke stap: kop in beeld en in focus (toetsenbord, schermlezer, gsm), niet bij het laden van de pagina.
  useEffect(() => {
    if (!gestart.current) return
    kop.current?.focus({ preventScroll: true })
    kop.current?.scrollIntoView({ block: 'start' })
  }, [stap])

  function kies(sleutel: keyof WizardAnswers, waarde: string) {
    gestart.current = true
    setAntwoorden(a => ({ ...a, [sleutel]: waarde }) as WizardAnswers)
    setStap(s => s + 1)
  }

  const kopKlasse = 'font-display font-bold text-xl text-primary mb-1 scroll-mt-24 focus:outline-none'
  const terug = (
    <button type="button" onClick={() => setStap(s => s - 1)} className="min-h-[44px] text-sm text-accent hover:underline">
      ← Vorige vraag
    </button>
  )

  if (stap < VRAGEN.length) {
    const v = VRAGEN[stap]
    return (
      <div className="max-w-lg">
        <p className="text-sm text-gray-500 mb-2">Vraag {stap + 1} van {VRAGEN.length}</p>
        <h2 ref={kop} tabIndex={-1} className={kopKlasse}>{v.titel}</h2>
        <p className="text-gray-600 text-sm mb-4">{v.uitleg}</p>
        <div className="space-y-2">
          {v.opties.map(o => (
            <button
              key={o.waarde}
              type="button"
              aria-pressed={antwoorden[v.sleutel] === o.waarde}
              onClick={() => kies(v.sleutel, o.waarde)}
              className={`w-full text-left px-4 py-3.5 rounded-xl border-2 font-medium text-sm transition-colors ${
                antwoorden[v.sleutel] === o.waarde
                  ? 'border-accent bg-teal-50 text-primary'
                  : 'border-gray-200 bg-white text-gray-700 hover:border-accent'
              }`}
            >
              {o.label}
            </button>
          ))}
        </div>
        {stap > 0 && <div className="mt-2">{terug}</div>}
      </div>
    )
  }

  const { gerangschikt, zonderTarief } = scoreBrokers(antwoorden, brokers)
  const perId = new Map(gerangschikt.map(r => [r.broker.id, r]))
  const keer = KEER_PER_JAAR[antwoorden.ritme ?? 'maandelijks']
  const metPlan = antwoorden.ritme === 'automatisch' && antwoorden.effecten !== 'aandelen'
  const samenvatting = VRAGEN.map(v => v.opties.find(o => o.waarde === antwoorden[v.sleutel])?.kort).join(' · ')

  const feit = (b: Broker) => {
    const r = perId.get(b.id) as WizardResultaat
    return (
      <>
        <strong className="font-semibold text-primary">{eur(r.kostPerJaar)} orderkosten per jaar</strong> ({keer} × {eur(r.kostPerKeer)}
        {b.id === 'degiro' ? ', ETF uit de kernselectie' : ''}) · {taksZin(b)}
        {metPlan ? ` · ${planZin(b)}` : ''}
      </>
    )
  }

  return (
    <div className="max-w-lg">
      <h2 ref={kop} tabIndex={-1} className={kopKlasse}>Deze drie sluiten het best aan bij je antwoorden</h2>
      <p className="text-sm text-gray-600 mb-3">Gerekend met: {samenvatting}.</p>
      <BrokerSnelkeuze brokers={gerangschikt.slice(0, 3).map(r => r.broker)} bron="wizard" feit={feit} reviewLink />
      <p className="text-xs text-gray-500 mt-3">
        Van hoog naar laag volgens je antwoorden; een commissie telt niet mee. Het cijfer naast de naam is onze gewone score.
        Algemene informatie, geen persoonlijk advies.
      </p>

      <h3 className="font-display font-semibold text-primary mt-6 mb-2">De andere brokers</h3>
      <BrokerSnelkeuze brokers={gerangschikt.slice(3).map(r => r.broker)} bron="wizard-rest" feit={feit} reviewLink />
      {zonderTarief.length > 0 && (
        <p className="text-sm text-gray-600 mt-3">
          Niet gerangschikt: {zonderTarief.map(b => b.name).join(', ')}. De bronnen spreken elkaar tegen over het aandelentarief voor
          Belgen, dus kunnen we de kost niet eerlijk berekenen.
        </p>
      )}

      <div className="mt-4 flex flex-wrap items-center gap-x-6">
        {terug}
        <button
          type="button"
          onClick={() => {
            setAntwoorden(LEEG)
            setStap(0)
          }}
          className="min-h-[44px] text-sm text-accent hover:underline"
        >
          Opnieuw beginnen
        </button>
      </div>
    </div>
  )
}
