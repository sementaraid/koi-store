import { lotLabel, type StoreLot } from './lots'

export type AuctionTab = 'live' | 'upcoming' | 'results'

export type LotResult = 'open' | 'sold' | 'unsold' | 'cancelled'

export type AuctionLot = {
  id: string
  number: number
  title: string
  sizeCm: number | null
  variety: string | null
  age: string | null
  sex: string | null
  farm: string
  sellerId: string | null
  price: number
  bidCount: number
  endTime: string
  extendMinutes: number
  image?: string
  hasVideo: boolean
  result: LotResult
}

export type LotsPage = {
  lots: AuctionLot[]
  count: number
}

export type LiveSummary = {
  lots: number
  breeders: number
  firstEnd: string
  lastEnd: string
}

const UNKNOWN_SEX = 'Belum diketahui'

export const lotResult = (lot: Pick<StoreLot, 'cancelled' | 'sold'>): LotResult => {
  if (lot.cancelled) return 'cancelled'
  if (lot.sold === true) return 'sold'
  if (lot.sold === false) return 'unsold'
  return 'open'
}

export const toAuctionLot = (lot: StoreLot): AuctionLot => ({
  id: lot.id,
  number: lot.lot_number,
  title: lotLabel(lot),
  sizeCm: lot.size_cm,
  variety: lot.variety,
  age: lot.age,
  sex: lot.sex,
  farm: lot.auction.seller?.name ?? 'Breeder',
  sellerId: lot.auction.seller?.id ?? null,
  price: lot.final_price ?? lot.current_price ?? lot.ob,
  bidCount: lot.bid_count,
  endTime: lot.end_time,
  extendMinutes: lot.auction.extend_window_minutes,
  image: lot.photos.at(0),
  hasVideo: Boolean(lot.video_url),
  result: lotResult(lot),
})

export const AUCTION_TABS: { id: AuctionTab; label: string; short: string }[] = [
  { id: 'live', label: 'Sedang berlangsung', short: 'Berlangsung' },
  { id: 'upcoming', label: 'Mendatang', short: 'Mendatang' },
  { id: 'results', label: 'Hasil lelang', short: 'Hasil lelang' },
]

export const toAuctionTab = (value: unknown): AuctionTab =>
  AUCTION_TABS.some((tab) => tab.id === value) ? (value as AuctionTab) : 'live'

export const lotName = (lot: AuctionLot) =>
  lot.sizeCm ? `${lot.title} · ${lot.sizeCm} cm` : lot.title

export const lotNumberLabel = (lot: AuctionLot) => `Lot ${String(lot.number).padStart(2, '0')}`

export const lotSex = (lot: AuctionLot) =>
  lot.sex && lot.sex !== UNKNOWN_SEX ? lot.sex : undefined

export const lotPriceLabel = (lot: AuctionLot) => {
  if (lot.result === 'cancelled') return 'Lot dibatalkan'
  if (lot.result === 'unsold') return 'Harga buka · tidak terjual'
  if (lot.result === 'sold') return `Harga akhir · ${lot.bidCount} bid`
  return lot.bidCount ? `Bid tertinggi · ${lot.bidCount} bid` : 'Harga buka · belum ada bid'
}

export const LOT_RESULT_LABELS: Record<Exclude<LotResult, 'open'>, string> = {
  sold: 'Terjual',
  unsold: 'Tidak terjual',
  cancelled: 'Dibatalkan',
}

export const summarizeLive = (lots: AuctionLot[]): LiveSummary | null => {
  if (!lots.length) return null
  const ends = lots.map((lot) => lot.endTime).sort()
  return {
    lots: lots.length,
    breeders: new Set(lots.map((lot) => lot.sellerId ?? lot.farm)).size,
    firstEnd: ends[0],
    lastEnd: ends[ends.length - 1],
  }
}
