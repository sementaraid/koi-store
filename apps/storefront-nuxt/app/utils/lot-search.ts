import type { AuctionLot } from './auction'

const normalize = (value: string) =>
  value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/(\d+)\s*cm\b/g, '$1')

const searchText = (lot: AuctionLot) =>
  normalize(
    [
      lot.title,
      lot.variety,
      lot.farm,
      lot.age,
      lot.sex,
      lot.sizeCm ? `${lot.sizeCm}` : null,
      `lot ${lot.number}`,
      `lot ${String(lot.number).padStart(2, '0')}`,
    ]
      .filter(Boolean)
      .join(' '),
  )

export const searchTerms = (query: string) => normalize(query).split(/\s+/).filter(Boolean)

export const matchesQuery = (lot: AuctionLot, query: string) => {
  const terms = searchTerms(query)
  if (!terms.length) return true
  const text = searchText(lot)
  return terms.every((term) => text.includes(term))
}

export const searchLots = (lots: AuctionLot[], query: string) =>
  lots.filter((lot) => matchesQuery(lot, query))

export const lotSearchHref = (query: string) => {
  const q = query.trim()
  return { path: ROUTES.auctions, query: q ? { q } : {} }
}
