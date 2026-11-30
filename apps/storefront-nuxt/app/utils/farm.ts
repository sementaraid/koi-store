import type { InferClient } from '@mercurjs/client'
import type { Routes } from '@acme/api/_generated'

type Vendor = InferClient<Routes>['vendor']

export type FarmSeller = {
  id: string
  name: string
  status: string
  status_reason?: string | null
  approved_at?: string | null
}

export type FarmAuction = Awaited<ReturnType<Vendor['auctions']['query']>>['auctions'][number]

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

export const AUCTION_STATUS_TONES: Record<string, string> = {
  draft: 'bg-surface-soft text-subtle-foreground',
  pending_approval: 'bg-brand-soft text-primary',
  scheduled: 'bg-surface-soft text-subtle-foreground',
  live: 'bg-live-soft text-live',
  closed: 'bg-success-soft text-success',
  cancelled: 'bg-surface-soft text-muted-foreground',
}

export const FARM_FILTERS = [
  { id: '', label: 'Semua' },
  { id: 'draft', label: 'Draf' },
  { id: 'pending_approval', label: 'Menunggu persetujuan' },
  { id: 'scheduled', label: 'Terjadwal' },
  { id: 'live', label: 'Live' },
  { id: 'closed', label: 'Selesai' },
  { id: 'cancelled', label: 'Dibatalkan' },
] as const

export const farmStats = (auctions: FarmAuction[]) => ({
  live: auctions.filter((auction) => auction.status === 'live').length,
  pending: auctions.filter((auction) => auction.status === 'pending_approval').length,
  scheduled: auctions.filter((auction) => auction.status === 'scheduled').length,
  total: auctions.length,
})

export const auctionPeriod = (auction: FarmAuction) =>
  `${formatDateRange(auction.start_at, auction.end_at)} · ${auction.lot_count} lot`
