import type { InferClient } from '@mercurjs/client'
import type { Routes } from '@acme/api/_generated'
import type { HomeLot, UpcomingAuction } from './home-data'

type LotsQuery = InferClient<Routes>['store']['lots']['query']

export type StoreLotsPage = Awaited<ReturnType<LotsQuery>>

export type StoreLot = StoreLotsPage['lots'][number]

const MINUTE = 60_000

export const isOpenLot = (lot: StoreLot, now: number) =>
  lot.auction.status === 'live' &&
  !lot.cancelled &&
  lot.sold === null &&
  Date.parse(lot.end_time) > now

export const lotLabel = (lot: StoreLot) =>
  lot.title ?? lot.variety ?? `Lot #${String(lot.lot_number).padStart(2, '0')}`

// Seeded product titles already end with "· 48 cm", so appending the size
// blindly prints it twice. Keep the label as-is when it already carries it.
export const withSize = (label: string, sizeCm: number | null | undefined) => {
  if (!sizeCm) return label
  const hasSize = new RegExp(`(^|\\D)${sizeCm}\\s*cm\\b`).test(label)
  return hasSize ? label : `${label} · ${sizeCm} cm`
}

export const toHomeLot = (lot: StoreLot, now: number): HomeLot => ({
  id: lot.id,
  title: lotLabel(lot),
  sizeCm: lot.size_cm ?? 0,
  farm: lot.auction.seller?.name ?? '',
  sellerId: lot.auction.seller?.id ?? null,
  price: lot.current_price ?? lot.ob,
  endsInMinutes: Math.max(1, Math.floor((Date.parse(lot.end_time) - now) / MINUTE)),
  image: lot.photos.at(0),
})

export const toUpcomingAuctions = (lots: StoreLot[], now: number): UpcomingAuction[] => {
  const byAuction = new Map<string, UpcomingAuction>()

  for (const lot of lots) {
    const { auction } = lot
    if (auction.status !== 'scheduled' || lot.cancelled || Date.parse(auction.start_at) <= now) {
      continue
    }

    const existing = byAuction.get(auction.id)
    if (existing) {
      existing.lots += 1
      continue
    }

    const farm = auction.seller?.name ?? 'Breeder'
    byAuction.set(auction.id, {
      id: auction.id,
      title: auction.category ? `Lelang ${auction.category.name}` : `Lelang ${farm}`,
      startsAt: auction.start_at,
      lots: 1,
      farm: auction.category ? farm : undefined,
    })
  }

  return [...byAuction.values()].sort((a, b) => Date.parse(a.startsAt) - Date.parse(b.startsAt))
}
