import type { InferClient } from '@mercurjs/client'
import type { Routes } from '@acme/api/_generated'

type Client = InferClient<Routes>
type Vendor = Client['vendor']

export type FarmSellerAddress = {
  city?: string | null
  province?: string | null
}

export type FarmPaymentDetails = {
  bank_name?: string | null
  account_number?: string | null
  holder_name?: string | null
}

export type FarmSeller = {
  id: string
  name: string
  status: string
  status_reason?: string | null
  approved_at?: string | null
  handle?: string | null
  phone?: string | null
  description?: string | null
  logo?: string | null
  banner?: string | null
  address?: FarmSellerAddress | null
  payment_details?: FarmPaymentDetails | null
  metadata?: Record<string, unknown> | null
  custom_fields?: { farm_photo_urls?: string[] | null } | null
}

export type FarmAuction = Awaited<ReturnType<Vendor['auctions']['query']>>['auctions'][number]
export type FarmSoldLots = Awaited<ReturnType<Vendor['soldLots']['query']>>
export type FarmRatings = Awaited<ReturnType<Client['store']['ratings']['query']>>

export const FARM_STATUS: Record<string, { label: string; tone: string; approved: boolean }> = {
  open: { label: 'Disetujui', tone: 'bg-success-soft text-success', approved: true },
  pending_approval: { label: 'Menunggu persetujuan', tone: 'bg-surface-soft text-subtle-foreground', approved: false },
  suspended: { label: 'Ditangguhkan', tone: 'bg-live-soft text-live', approved: false },
}

export const farmStatus = (seller: FarmSeller) =>
  FARM_STATUS[seller.status] ?? { label: seller.status, tone: 'bg-surface-soft text-subtle-foreground', approved: false }

export const AUCTION_STATUS_LABELS: Record<string, string> = {
  draft: 'Draf',
  pending_approval: 'Menunggu persetujuan',
  scheduled: 'Terjadwal',
  live: 'Live',
  closed: 'Selesai',
  cancelled: 'Dibatalkan',
}

// Mobile labels for the status pill and the filter tabs.
export const AUCTION_STATUS_SHORT: Record<string, string> = {
  pending_approval: 'Menunggu',
}

export const AUCTION_STATUS_TONES: Record<string, string> = {
  draft: 'bg-surface-soft text-subtle-foreground',
  pending_approval: 'bg-brand-soft text-primary',
  scheduled: 'bg-surface-soft text-subtle-foreground',
  live: 'bg-live-soft text-live',
  closed: 'bg-success-soft text-success',
  cancelled: 'bg-surface-soft text-muted-foreground',
}

// Order from the v5 mobile mockup (20). Dibatalkan stays reachable, as on desktop.
export const FARM_FILTERS = [
  { id: '', label: 'Semua', short: 'Semua' },
  { id: 'draft', label: 'Draf', short: 'Draf' },
  { id: 'pending_approval', label: 'Menunggu persetujuan', short: 'Menunggu' },
  { id: 'live', label: 'Live', short: 'Live' },
  { id: 'scheduled', label: 'Terjadwal', short: 'Terjadwal' },
  { id: 'closed', label: 'Selesai', short: 'Selesai' },
  { id: 'cancelled', label: 'Dibatalkan', short: 'Dibatalkan' },
] as const

export const farmStats = (auctions: FarmAuction[]) => {
  const live = auctions.filter((auction) => auction.status === 'live')
  return {
    live: live.length,
    liveLots: live.reduce((total, auction) => total + auction.lot_count, 0),
    pending: auctions.filter((auction) => auction.status === 'pending_approval').length,
    scheduled: auctions.filter((auction) => auction.status === 'scheduled').length,
    total: auctions.length,
  }
}

export const farmFilterCounts = (auctions: FarmAuction[]) => {
  const counts: Record<string, number> = { '': auctions.length }
  for (const filter of FARM_FILTERS) {
    if (filter.id) counts[filter.id] = 0
  }
  for (const auction of auctions) {
    if (auction.status in counts) counts[auction.status] += 1
  }
  return counts
}

const FARM_EMPTY: Record<string, { title: string; body: string }> = {
  '': {
    title: 'Belum ada lelang',
    body: 'Buat lelang pertama Anda untuk mulai menjual koi. Setiap lelang berisi minimal satu lot.',
  },
  draft: {
    title: 'Belum ada draf',
    body: 'Lelang yang Anda simpan sebagai draf tampil di sini. Lanjutkan kapan saja sebelum diajukan ke admin.',
  },
  pending_approval: {
    title: 'Belum ada lelang menunggu persetujuan',
    body: 'Lelang yang Anda ajukan tampil di sini sampai admin meninjaunya.',
  },
  live: {
    title: 'Belum ada lelang live',
    body: 'Lelang yang sedang berjalan tampil di sini.',
  },
  scheduled: {
    title: 'Belum ada lelang terjadwal',
    body: 'Lelang yang disetujui admin dan menunggu jadwal tayang tampil di sini.',
  },
  closed: {
    title: 'Belum ada lelang selesai',
    body: 'Lelang yang sudah berakhir tampil di sini, lengkap dengan hasil lot.',
  },
  cancelled: {
    title: 'Belum ada lelang dibatalkan',
    body: 'Lelang yang dibatalkan tampil di sini.',
  },
}

export const farmEmptyState = (id: string) => FARM_EMPTY[id] ?? FARM_EMPTY['']

// Distinct varieties for the row subtitle, in lot order, capped at `limit`.
export const farmAuctionVarieties = (auction: FarmAuction, limit = 3) => {
  const varieties: string[] = []
  for (const lot of auction.lot_previews) {
    const variety = lot.variety?.trim()
    if (variety && !varieties.includes(variety)) varieties.push(variety)
    if (varieties.length >= limit) break
  }
  return varieties
}

const MONTH_KEY = new Intl.DateTimeFormat('en-CA', {
  year: 'numeric',
  month: '2-digit',
  timeZone: 'Asia/Jakarta',
})

export const sameJakartaMonth = (iso: string, now: number) => {
  const time = Date.parse(iso)
  return Number.isFinite(time) && MONTH_KEY.format(time) === MONTH_KEY.format(now)
}

export type FarmSummary = {
  rating: number | null
  ratingCount: number
  soldCount: number
  paidThisMonth: number
  paidLotsThisMonth: number
  asOf: number
  // True when either source could not be loaded. The page shows "—" instead of a number.
  error: boolean
}

export const farmSummary = (
  ratings: FarmRatings | null,
  sold: FarmSoldLots | null,
  now: number,
): FarmSummary => {
  const paid = (sold?.lots ?? []).filter(
    (lot) => lot.payout?.status === 'paid' && lot.payout.paid_at && sameJakartaMonth(lot.payout.paid_at, now),
  )
  return {
    rating: ratings?.average ?? null,
    ratingCount: ratings?.count ?? 0,
    soldCount: sold?.count ?? 0,
    paidThisMonth: paid.reduce(
      (total, lot) => total + (lot.payout?.net_amount ?? lot.payout?.gross_amount ?? 0),
      0,
    ),
    paidLotsThisMonth: paid.length,
    asOf: now,
    error: !ratings || !sold,
  }
}

export const auctionPeriod = (auction: FarmAuction) =>
  `${formatDateRange(auction.start_at, auction.end_at)} · ${auction.lot_count} lot`
