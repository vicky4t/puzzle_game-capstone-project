export const WORD_LIST = [
  "STOCK", "BONDS", "SHARE", "TRADE", "FUNDS",
  "PRICE", "VALUE", "ASSET", "DEBIT", "FOREX",
  "YIELD", "INDEX", "CHART", "AUDIT", "BEARS",
  "BULLS", "CALLS", "RISKS", "LOANS", "RATES",
  "TAXES", "COSTS", "GAINS", "DELTA", "ALPHA",
  "HEDGE", "LIMIT", "ORDER", "FLOAT", "GROSS",
  "MONEY", "NOTES", "OFFER", "QUOTE", "RATIO",
  "SALES", "UNITS", "PIVOT", "NIFTY", "BANKS",
  "BILLS", "BUYER", "RALLY", "CRASH", "CAPEX",
  "OPEX",  "LEASE", "GRANT", "REPAY", "LENDS",
  "SAVES", "BROKE", "CLAIM", "DRAFT", "MERGE",
  "PENNY", "RISKY", "TOKEN", "VAULT", "WORTH",
  "ANGEL", "CHEAP", "COINS", "DONOR", "EARLY"
];

// Single source of truth — YYYY-MM-DD format everywhere
export function getTodayString() {
  const d = new Date()
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

export function getDailyWord() {
  const start = new Date(2024, 0, 1)
  const today = new Date()
  const diff  = Math.floor((today - start) / (1000 * 60 * 60 * 24))
  return WORD_LIST[diff % WORD_LIST.length]
}

export function isValidWord(word) {
  return WORD_LIST.includes(word.toUpperCase())
}