import type { InferClient } from '@mercurjs/client'
import type { Routes } from '@acme/api/_generated'

type Vendor = InferClient<Routes>['vendor']

export type SoldLotsPage = Awaited<ReturnType<Vendor['soldLots']['query']>>
export type SoldLot = SoldLotsPage['lots'][number]
export type SoldLotPayout = NonNullable<SoldLot['payout']>
export type SoldLotAddress = NonNullable<SoldLot['winner']['address']>
export type FullAddress = Awaited<ReturnType<Vendor['soldLots']['$id']['reveal']['mutate']>>['value']

export type VendorClaim = {
  id: string
  lot_id: string
  status: string
  remedy: string
  opened_at: string
  has_video: boolean
  winner: { name: string }
}

export const SOLD_PER_PAGE = 20

export const SOLD_TABS = [
  { id: 'action', label: 'Perlu tindakan' },
  { id: 'unpaid', label: 'Belum dibayar' },
  { id: 'done', label: 'Selesai' },
] as const

export type SoldLotTab = (typeof SOLD_TABS)[number]['id']

export const soldLotTab = (value: unknown): SoldLotTab =>
  typeof value === 'string' && SOLD_TABS.some((tab) => tab.id === value) ? (value as SoldLotTab) : 'action'

// One filtered request per tab (BE-2) so the tab counts are exact. The `done`
// list covers shipped and delivered lots, including the ones not paid out yet.
export const SOLD_GROUP_STATUSES = {
  toShip: ['paid'],
  unpaid: ['won'],
  done: ['shipped', 'delivered', 'claimed'],
} as const

const SOLD_STATUS: Record<string, { label: string; tone: string }> = {
  won: { label: 'Menunggu pembayaran pemenang', tone: 'bg-surface-soft text-subtle-foreground' },
  paid: { label: 'Perlu dikirim', tone: 'bg-live-soft text-live' },
  shipped: { label: 'Dikirim', tone: 'bg-brand-soft text-primary' },
  delivered: { label: 'Diterima', tone: 'bg-success-soft text-success' },
  claimed: { label: 'Klaim', tone: 'bg-live-soft text-live' },
}

export const soldLotStatus = (status: string) =>
  SOLD_STATUS[status] ?? { label: status, tone: 'bg-surface-soft text-subtle-foreground' }

export const soldLotsOpen = (seller: { status: string; approved_at?: string | null }) =>
  seller.status === 'open' || (seller.status === 'suspended' && Boolean(seller.approved_at))

// A claim the farmer has to act on: accept or dispute an `open` one, or mark
// an `approved` one done. Disputed claims wait for the admin; resolved claims
// wait for the winner, so those stay in the finished groups.
const CLAIM_ACTION_STATUSES = ['open', 'approved']

export const soldLotClaimActionable = (claim: { status: string }) =>
  CLAIM_ACTION_STATUSES.includes(claim.status)

// D-072: the date of the step the lot is on, shown on the compact row.
export const soldLotDateLabel = (lot: SoldLot) => {
  if (lot.status === 'paid' && lot.paid_at) return `Dibayar ${formatDate(lot.paid_at)}`
  if (lot.status === 'shipped' && lot.shipped_at) return `Dikirim ${formatDate(lot.shipped_at)}`
  if ((lot.status === 'delivered' || lot.status === 'claimed') && lot.delivered_at) {
    return `Diterima ${formatDate(lot.delivered_at)}`
  }
  return lot.closed_at ? `Terjual ${formatDate(lot.closed_at)}` : null
}

// The payout has been settled (transferred, or cancelled with the winner
// refunded by the admin, D-075). Everything else is still waiting for money.
export const soldLotPayoutSettled = (lot: SoldLot) =>
  lot.payout?.status === 'paid' || lot.payout?.status === 'cancelled'

export const soldLotPayoutLabel = (payout: SoldLotPayout | null) => {
  if (!payout) return null
  if (payout.status === 'pending') return 'Dana menunggu koi diterima'
  if (payout.status === 'due') return 'Dana siap ditransfer admin'
  if (payout.status === 'cancelled') return 'Dana dikembalikan ke pemenang; lot ini tidak dibayar'
  if (payout.status !== 'paid') return null
  const when = payout.paid_at ? ` ${formatDateTimeShort(payout.paid_at)}` : ''
  const gross = formatPrice(payout.gross_amount)
  if (payout.bank_fee === null || payout.net_amount === null) return `Dana ditransfer${when}: ${gross}`
  return `Dana ditransfer${when}: ${gross} − biaya transfer ${formatPrice(payout.bank_fee)} = ${formatPrice(payout.net_amount)}`
}

export const maskedAddressLabel = (address: SoldLotAddress | null) => {
  const parts = [address?.city, address?.province].filter(Boolean)
  return parts.length ? parts.join(', ') : 'Alamat belum diisi'
}

export const fullAddressLines = (address: FullAddress) => {
  const name = [address.first_name, address.last_name].filter(Boolean).join(' ')
  const region = [address.city, address.province, address.postal_code].filter(Boolean).join(', ')
  const country = address.country_code === 'id' ? 'Indonesia' : address.country_code
  return [name, address.address_1, address.address_2, region, country].filter(
    (line): line is string => Boolean(line && line.trim()),
  )
}

export const trackingRequired = (deliveryMethod: string) => deliveryMethod === 'courier'

export const parseTrackingNumber = (raw: string, deliveryMethod: string) => {
  const value = raw.trim()
  if (!value) {
    return trackingRequired(deliveryMethod)
      ? { error: 'Nomor resi wajib diisi untuk pengiriman kurir.' }
      : { value: undefined }
  }
  if (value.length > 100) return { error: 'Nomor resi maksimal 100 karakter.' }
  return { value }
}

export const shippedTrackingLabel = (lot: SoldLot) => {
  if (!['shipped', 'delivered', 'claimed'].includes(lot.status)) return null
  return lot.tracking_number ? `Resi ${lot.tracking_number}` : 'Dikirim tanpa resi'
}

export const soldLotUnpaidNotice = (lot: SoldLot, now: number) => {
  if (lot.status !== 'won' || !lot.pay_by) return null
  const deadline = Date.parse(lot.pay_by)
  if (!Number.isFinite(deadline) || now < deadline) return null
  return `Pemenang belum membayar sampai batas ${formatDateTimeShort(lot.pay_by)}.`
}

const CLAIM_STATUS: Record<string, { label: string; tone: string }> = {
  open: { label: 'Klaim masuk', tone: 'bg-live-soft text-live' },
  approved: { label: 'Disetujui', tone: 'bg-brand-soft text-primary' },
  disputed: { label: 'Disengketakan', tone: 'bg-live-soft text-live' },
  rejected: { label: 'Ditolak', tone: 'bg-surface-soft text-muted-foreground' },
  resolved: { label: 'Menunggu konfirmasi', tone: 'bg-surface-soft text-subtle-foreground' },
  confirmed: { label: 'Selesai', tone: 'bg-success-soft text-success' },
}

export const claimStatus = (status: string) =>
  CLAIM_STATUS[status] ?? { label: status, tone: 'bg-surface-soft text-subtle-foreground' }

export const remedyLabel = (remedy: string) =>
  remedy === 'refund' ? 'Pengembalian dana' : remedy === 'replacement' ? 'Ikan pengganti' : remedy

export const soldActionError = (error: unknown, fallback: string) => {
  const status = (error as { status?: number } | null)?.status
  if (status === 409) return { message: 'Status sudah berubah. Daftar diperbarui, periksa lagi.', refresh: true }
  if (status === 404) return { message: 'Data tidak ditemukan. Daftar diperbarui.', refresh: true }
  if (error instanceof TypeError) {
    return { message: 'Tidak bisa terhubung ke server. Periksa koneksi Anda lalu coba lagi.', refresh: false }
  }
  return { message: (error instanceof Error && error.message) || fallback, refresh: false }
}
