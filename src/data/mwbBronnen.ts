import type { Bron } from '@/components/ui/Bronnen'

/** Gedeelde bronnen voor de pagina's over de meerwaardebelasting (nagekeken 3/12/2026). */
export const MWB_NAGEKEKEN = '2026-12-03'

export const MWB_BRON = {
  belfius: 'https://www.belfius.be/retail/nl/producten/sparen-beleggen/info-publicaties/meerwaardebelasting/index.aspx',
  argenta: 'https://www.argenta.be/nl/beleggen/nieuws-over-beleggen/2026/meerwaardebelasting.html',
  bolero: 'https://www.bolero.be/nl/lp/meerwaardebelasting/vrijstelling-en-minderwaarde',
  boleroCrypto: 'https://www.bolero.be/nl/lp/crypto/crypto-veelgestelde-vragen',
  saxo: 'https://www.home.saxo/nl-be/campaigns/meerwaardebelasting-arizona-regering',
  curvo: 'https://curvo.eu/nl/artikel/meerwaardebelasting-belgie',
}

export const mwbBronnen: Bron[] = [
  {
    staaft:
      'Wet retroactief van toepassing vanaf 1/1/2026; inhouding door Belfius Bank vanaf 1/6/2026, voor 1/1–31/5/2026 een brief met uitnodiging om te betalen; de bank houdt in zonder rekening te houden met vrijstelling, minderwaarden of hogere historische waarde; minderwaarden aftrekbaar binnen hetzelfde inkomstenjaar; ook crypto-activa, goud als belegging, bepaalde derivaten en levensverzekeringen tak 21, 23 en 44',
    label: 'Belfius, meerwaardebelasting (laatste update 15/06/2026)',
    href: MWB_BRON.belfius,
  },
  {
    staaft:
      'Gehuwd onder een gemeenschapsstelsel: elk een eigen vrijstelling, ook als de rekening op één naam staat; Argenta houdt niets in voor 1/1–31/5/2026',
    label: 'Argenta, meerwaardebelasting (laatste update 23/04/2026)',
    href: MWB_BRON.argenta,
  },
  {
    staaft: 'Vrijstelling €10.000 per persoon; enkel het ongebruikte deel van de eerste €1.000 schuift door, tot €15.000 na vijf jaar',
    label: 'Bolero, vrijstelling en minderwaarde (gelezen 24/11/2026)',
    href: MWB_BRON.bolero,
  },
  {
    staaft: 'Saxo houdt de taks op verkopen van 1/1–31/5/2026 later alsnog in',
    label: 'Saxo, FAQ meerwaardebelasting (31/03/2026)',
    href: MWB_BRON.saxo,
  },
  {
    staaft: 'Bolero houdt op crypto geen meerwaardebelasting in',
    label: 'Bolero, veelgestelde vragen crypto (gelezen 19/11/2026)',
    href: MWB_BRON.boleroCrypto,
  },
  {
    staaft: 'Wet van 6 april 2026, Belgisch Staatsblad 21 april 2026; meerwaarden tot 31/12/2025 niet belast',
    label: 'Curvo, meerwaardebelasting België (15/09/2026)',
    href: MWB_BRON.curvo,
  },
]
