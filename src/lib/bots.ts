/**
 * Herkent bots die zichzelf bekendmaken, zodat /go/ ze niet naar een partner doorstuurt en hun klik niet meetelt.
 * Bewust voorzichtig: bij twijfel is het een bezoeker. Bots die zich als gewone browser voordoen, houdt dit niet tegen.
 */
const BOT =
  /bot\b|bot[\/_-]|crawl|spider|slurp|scrap|headless|phantomjs|puppeteer|playwright|selenium|lighthouse|pagespeed|pingdom|uptime|monitor|facebookexternalhit|meta-external|embedly|preview|archiver|chatgpt-user|perplexity-user|claude-user|python|aiohttp|httpx|curl|wget|go-http-client|java\/|okhttp|axios|node-fetch|undici|libwww|guzzle|scrapy|ahrefs|semrush|dataforseo|bytespider/i

/** Toestellen van het merk Cubot dragen "bot" in hun naam, maar zijn gewone gsm's. */
const GEEN_BOT = /cubot/gi

export function isBot(userAgent: string | null): boolean {
  const ua = (userAgent ?? '').trim()
  if (!ua) return true
  return BOT.test(ua.replace(GEEN_BOT, ''))
}

/** Browsers en extensies laden soms een pagina vooraf zonder dat iemand klikt. */
export function isVoorafLaden(headers: Headers): boolean {
  return /prefetch|prerender|preview/i.test(
    [headers.get('sec-purpose'), headers.get('purpose'), headers.get('x-purpose'), headers.get('x-moz')].join(' '),
  )
}

/**
 * Hoe zeker is het dat iemand echt klikte? Enkel voor de logs, blokkeert niets.
 * gebruiker = de browser meldt een klik; navigatie = gewone paginabrowsing; geen = geen browsersignaal (verdacht of oude browser).
 */
export function klikSignaal(headers: Headers): 'gebruiker' | 'navigatie' | 'geen' {
  if (headers.get('sec-fetch-user') === '?1') return 'gebruiker'
  if (headers.get('sec-fetch-mode') === 'navigate') return 'navigatie'
  return 'geen'
}
