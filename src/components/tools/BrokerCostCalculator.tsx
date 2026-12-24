'use client'

import { useMemo, useState } from 'react'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
} from 'chart.js'
import { Line } from 'react-chartjs-2'
import { transactiekost, type Broker } from '@/data/brokers'
import { maandelijkseEtfKost } from '@/components/broker/EtfKostenTabel'
import { BrokerSnelkeuze } from '@/components/broker/BrokerSnelkeuze'
import { TOB_ETF, tobPerAankoop } from '@/components/tools/EtfJaarkostRekenhulp'

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend)

const eur = (n: number) =>
  new Intl.NumberFormat('nl-BE', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(n)
const eurCent = (n: number) =>
  new Intl.NumberFormat('nl-BE', { style: 'currency', currency: 'EUR', minimumFractionDigits: 2 }).format(n)

/** Leeg of ongeldig veld telt als 0; altijd binnen min en max. */
const getal = (s: string, min: number, max: number) => {
  const n = Number(s.replace(',', '.'))
  return Number.isFinite(n) ? Math.min(max, Math.max(min, n)) : min
}

interface Invoer {
  start: number
  maand: number
  jaren: number
  rendement: number
}

/** Waarde per jaar: startorder in maand 0, daarna één aankoop aan het begin van elke maand. */
function waardePerJaar(i: Invoer, kostStart: number, kostMaand: number): number[] {
  const r = Math.pow(1 + i.rendement / 100, 1 / 12) - 1
  let waarde = Math.max(0, i.start - kostStart)
  const punten = [waarde]
  for (let m = 1; m <= i.jaren * 12; m++) {
    waarde = (waarde + Math.max(0, i.maand - kostMaand)) * (1 + r)
    if (m % 12 === 0) punten.push(waarde)
  }
  return punten
}

const KLEUREN: Record<string, string> = {
  saxo: '#003057',
  bolero: '#e30613',
  medirect: '#00a651',
  degiro: '#ff6600',
  'trade-republic': '#7c3aed',
  keytrade: '#0ea5e9',
}

const VELDEN = [
  { key: 'start', label: 'Startbedrag (€)', min: 0, max: 1000000, standaard: '5000' },
  { key: 'maand', label: 'Per maand (€)', min: 0, max: 50000, standaard: '300' },
  { key: 'jaren', label: 'Aantal jaar', min: 1, max: 40, standaard: '20' },
  { key: 'rendement', label: 'Rendement per jaar (%)', min: 0, max: 12, standaard: '7' },
] as const

type Sleutel = (typeof VELDEN)[number]['key']

/**
 * Wat kosten de orders bij elke broker over de hele looptijd, en hoeveel lager is je eindbedrag daardoor?
 * Tarieven uit src/data/brokers.ts, goedkoopste manier per maand (losse order, spaarplan of AutoInvest).
 * `brokers` = in scorevolgorde doorgeven; de volgorde verandert nooit door de uitkomst of door een commissie.
 */
export function BrokerCostCalculator({ brokers }: { brokers: Broker[] }) {
  const [tekst, setTekst] = useState<Record<Sleutel, string>>({
    start: VELDEN[0].standaard,
    maand: VELDEN[1].standaard,
    jaren: VELDEN[2].standaard,
    rendement: VELDEN[3].standaard,
  })

  const { invoer, zonderKosten, uitkomst } = useMemo(() => {
    const w = Object.fromEntries(VELDEN.map(v => [v.key, getal(tekst[v.key], v.min, v.max)])) as Record<Sleutel, number>
    const invoer: Invoer = { ...w, jaren: Math.round(w.jaren) }
    const zonderKosten = waardePerJaar(invoer, 0, 0)
    const uitkomst = new Map(
      brokers.map(b => {
        const kostStart = invoer.start > 0 ? transactiekost(b.fees, invoer.start) : 0
        const m = invoer.maand > 0 ? maandelijkseEtfKost(b, invoer.maand) : { perMaand: 0, hoe: 'geen maandelijkse aankoop' }
        const punten = waardePerJaar(invoer, kostStart, m.perMaand)
        return [
          b.id,
          {
            betaald: kostStart + m.perMaand * 12 * invoer.jaren,
            perMaand: m.perMaand,
            hoe: m.hoe,
            verschil: punten.map((p, i) => Math.max(0, zonderKosten[i] - p)),
          },
        ] as const
      })
    )
    return { invoer, zonderKosten, uitkomst }
  }, [tekst, brokers])

  const eind = zonderKosten[zonderKosten.length - 1]
  const ingelegd = invoer.start + invoer.maand * 12 * invoer.jaren
  const winst = Math.max(0, eind - ingelegd)
  const mwb = Math.max(0, winst - 10000) * 0.1
  const tob = (soort: keyof typeof TOB_ETF) =>
    tobPerAankoop(invoer.start, soort) + tobPerAankoop(invoer.maand, soort) * 12 * invoer.jaren

  const veld =
    'mt-1 w-full rounded-lg border border-gray-300 px-3 py-2.5 text-base text-gray-800 focus:border-accent focus:outline-none bg-white'

  return (
    <div className="space-y-6">
      <section className="card" aria-labelledby="uitkomst">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-3 mb-5">
          {VELDEN.map(v => (
            <label key={v.key} className="flex flex-col justify-end text-sm font-medium text-gray-700">
              {v.label}
              <input
                className={veld}
                type="number"
                inputMode="decimal"
                min={v.min}
                max={v.max}
                value={tekst[v.key]}
                onChange={e => setTekst(t => ({ ...t, [v.key]: e.target.value }))}
              />
            </label>
          ))}
        </div>

        <h2 id="uitkomst" className="font-display text-xl font-bold text-primary mb-1">
          Orderkosten over {invoer.jaren} jaar
        </h2>
        <p className="text-sm text-gray-600 mb-3">
          Eén ETF, één aankoop per maand. Volgorde volgens onze score, niet volgens kost of commissie.
        </p>
        <div aria-live="polite">
          <BrokerSnelkeuze
            brokers={brokers}
            bron="kostencalculator"
            reviewLink
            feit={b => {
              const u = uitkomst.get(b.id)!
              return (
                <>
                  <strong className="text-sm text-primary">{eur(u.betaald)} orderkosten</strong> · eindbedrag{' '}
                  {eur(u.verschil[u.verschil.length - 1])} lager
                  <span className="block">
                    {u.hoe}
                    {invoer.maand > 0 && `: ${eurCent(u.perMaand)} per maand`}
                    {b.id === 'degiro' && ' (kernselectie, anders €3)'}
                    {!b.taxes.capitalGainsTax && ' · meerwaardebelasting zelf aangeven'}
                  </span>
                </>
              )
            }}
          />
        </div>
      </section>

      <section className="card" aria-labelledby="taksen">
        <h2 id="taksen" className="font-display text-xl font-bold text-primary mb-2">Taksen: bij elke broker even hoog</h2>
        <ul className="text-sm text-gray-700 space-y-2 list-disc pl-5">
          <li>
            <strong>Beurstaks op je aankopen:</strong> {eur(tob('eer'))} (ETF aan 0,12%) tot {eur(tob('beKap'))} (ETF aan 1,32%)
            over {invoer.jaren} jaar. Bij verkoop betaal je hem opnieuw.
          </li>
          <li>
            <strong>Meerwaardebelasting:</strong> verkoop je na {invoer.jaren} jaar alles in één keer, dan is dat ongeveer{' '}
            {eur(mwb)}: 10% op de winst van {eur(winst)}, na de vrijstelling van €10.000. Vereenvoudigd: zonder overgedragen
            vrijstelling en zonder verkoop gespreid over meerdere jaren.
          </li>
          <li>
            <strong>Eindbedrag zonder kosten en taksen:</strong> {eur(eind)} bij {invoer.rendement.toLocaleString('nl-BE')}% per
            jaar, waarvan {eur(ingelegd)} eigen inleg. Dat rendement is een aanname, geen verwachting.
          </li>
        </ul>
      </section>

      <section className="card" aria-labelledby="grafiek">
        <h2 id="grafiek" className="font-display text-xl font-bold text-primary mb-1">Hoeveel lager wordt je eindbedrag?</h2>
        <p className="text-sm text-gray-600 mb-4">Orderkosten plus het rendement dat je erop misloopt. Lijnen kunnen samenvallen.</p>
        <div style={{ height: 320 }}>
          <Line
            role="img"
            aria-label="Verschil in eindbedrag door orderkosten, per broker en per jaar; de eindcijfers staan in de lijst hierboven"
            data={{
              labels: zonderKosten.map((_, i) => `${i}`),
              datasets: brokers.map(b => ({
                label: b.name,
                data: uitkomst.get(b.id)!.verschil,
                borderColor: KLEUREN[b.id] ?? b.color,
                backgroundColor: KLEUREN[b.id] ?? b.color,
                borderWidth: 2.5,
                pointRadius: 0,
                pointHoverRadius: 5,
              })),
            }}
            options={{
              responsive: true,
              maintainAspectRatio: false,
              interaction: { mode: 'index', intersect: false },
              plugins: {
                legend: { position: 'top', labels: { usePointStyle: true, font: { size: 12 } } },
                tooltip: {
                  callbacks: {
                    title: items => `Na ${items[0]?.label} jaar`,
                    label: ctx => ` ${ctx.dataset.label}: ${eur(ctx.raw as number)}`,
                  },
                },
              },
              scales: {
                x: { grid: { display: false }, title: { display: true, text: 'Jaar' } },
                y: { beginAtZero: true, ticks: { callback: v => eur(Number(v)) }, grid: { color: '#f3f4f6' } },
              },
            }}
          />
        </div>
      </section>
    </div>
  )
}
