import type { InferClient } from '@mercurjs/client'
import type { Routes } from '@acme/api/_generated'

type Store = InferClient<Routes>['store']

export type StoreLotDetail = Awaited<ReturnType<Store['lots']['$id']['query']>>['lot']

export type MyBidRow = Awaited<ReturnType<Store['myBids']['query']>>['lots'][number]

export type BidStanding = 'highest' | 'outbid' | 'none'

export type BidFailure = { message: string; refresh: boolean }

export type JoinFailure = BidFailure & { topUp: boolean }

export type AcceptedBid = { amount: number; currentPrice: number | null; endTime: string | null }

export type LotNotice = { title: string; text: string }

export const LOT_POLL_MS = 2000

const MAX_POLL_MS = 30_000

export const pollDelayMs = (failures: number) =>
  failures <= 0 ? LOT_POLL_MS : Math.min(LOT_POLL_MS * 2 ** (failures - 1), MAX_POLL_MS)

export const minimumNextBid = (lot: StoreLotDetail) =>
  lot.bid_count > 0 ? (lot.current_price ?? lot.ob) + lot.kb : lot.ob

export const bidAmountOptions = (minimum: number, step: number) =>
  step > 0 ? [minimum, minimum + step, minimum + step * 2] : [minimum]

export const formatBidInput = (raw: string) => {
  const digits = raw.replace(/\D/g, '').replace(/^0+/, '')
  const amount = Number(digits)
  return digits && Number.isSafeInteger(amount) ? formatCount(amount) : ''
}

export const parseBidInput = (raw: string) => {
  const amount = Number(raw.replace(/\D/g, ''))
  return Number.isSafeInteger(amount) && amount >= 1 ? amount : null
}

export const standingForLot = (row: MyBidRow | null | undefined): BidStanding =>
  row?.position === 'highest' || row?.position === 'outbid' ? row.position : 'none'

export const bidStanding = (
  position: BidStanding,
  accepted: AcceptedBid | null,
  currentPrice: number | null,
): BidStanding => {
  if (!accepted) return position
  return currentPrice != null && currentPrice > accepted.amount ? 'outbid' : 'highest'
}

export const isOwnBid = (bid: { amount: number; created_at: string }, row: MyBidRow | null | undefined) =>
  Boolean(
    row?.my_bids.some(
      (mine) => mine.amount === bid.amount && Date.parse(mine.created_at) === Date.parse(bid.created_at),
    ),
  )

export const joinAvailable = (lot: StoreLotDetail) =>
  !lot.cancelled &&
  lot.sold === null &&
  (lot.auction.status === 'scheduled' || lot.auction.status === 'live')

export const JOIN_FEE_NOTE = 'Dipotong dari saldo untuk lot ini. Tidak dikembalikan jika kalah.'

export const joinGuestCopy = (fee: number) =>
  fee > 0
    ? `Untuk bid, Anda perlu akun dan saldo. Biaya ikut ${formatPrice(fee)} per lot, tidak dikembalikan.`
    : 'Untuk bid, Anda perlu akun dan saldo.'

export const joinConfirmLabel = (fee: number) =>
  fee > 0 ? `Bayar ${formatPrice(fee)} & ikut` : 'Ikut lot ini'

export const BID_NETWORK_FAILURE: BidFailure = {
  message: 'Bid belum terkirim. Periksa koneksi lalu coba lagi.',
  refresh: false,
}

export const bidFailureInfo = (code: string | undefined, status: number | undefined, message: string): BidFailure => {
  if (code === 'bid_too_low') return { message, refresh: true }
  if (code === 'own_auction') {
    return { message: 'Anda tidak bisa bid di lelang milik farm Anda.', refresh: false }
  }
  if (code === 'not_participant') return { message: 'Anda belum ikut lot ini.', refresh: true }
  if (status === 409) {
    return {
      message: 'Lot ini sedang tidak menerima bid. Halaman diperbarui, periksa lagi.',
      refresh: true,
    }
  }
  if (status === 404) return { message: 'Lot ini tidak ditemukan.', refresh: false }
  return { message: message || 'Gagal memasang bid. Coba lagi.', refresh: false }
}

export const joinFailureInfo = (
  code: string | undefined,
  status: number | undefined,
  message: string,
  fee: number,
): JoinFailure => {
  if (code === 'insufficient_balance') {
    return {
      message:
        fee > 0
          ? `Biaya ikut lot ini ${formatPrice(fee)}. Saldo Anda belum cukup.`
          : 'Saldo Anda belum cukup untuk ikut lot ini.',
      topUp: true,
      refresh: false,
    }
  }
  if (code === 'own_auction') {
    return {
      message: 'Anda tidak bisa ikut lelang ini karena lelang ini milik farm Anda.',
      topUp: false,
      refresh: false,
    }
  }
  if (code === 'lot_not_joinable') {
    return { message: 'Lot ini sudah ditutup untuk peserta baru.', topUp: false, refresh: true }
  }
  if (code === 'auction_not_joinable') {
    return { message: 'Lelang ini sudah ditutup untuk peserta baru.', topUp: false, refresh: true }
  }
  if (code === 'already_joined') return { message: 'Anda sudah ikut lot ini.', topUp: false, refresh: true }
  if (status === 409) {
    return {
      message: 'Status lelang ini sudah berubah. Halaman diperbarui, periksa lagi.',
      topUp: false,
      refresh: true,
    }
  }
  return { message: message || 'Gagal ikut lot ini. Coba lagi.', topUp: false, refresh: false }
}

export const acceptedNotice = (amount: number): LotNotice => ({
  title: 'Anda tertinggi.',
  text: `Bid ${formatPrice(amount)} diterima.`,
})

export const outbidNotice = (minimum: number): LotNotice => ({
  title: 'Bid Anda tersalip.',
  text: `Bid lagi minimal ${formatPrice(minimum)}.`,
})

export const extensionNotice = (previousEnd: string, currentEnd: string, minutes: number): LotNotice | null => {
  if (Date.parse(currentEnd) <= Date.parse(previousEnd) || minutes <= 0) return null
  return {
    title: `Waktu ditambah ${minutes} menit.`,
    text: `Ada bid baru di ${minutes} menit terakhir. Lelang sekarang berakhir ${formatTime(currentEnd)}.`,
  }
}

export const lotRules = (lot: StoreLotDetail) => {
  const fee = lot.auction.join_fee
  const window = lot.auction.extend_window_minutes
  return [
    fee > 0
      ? {
          title: `Biaya ikut ${formatPrice(fee)}, dipotong dari saldo.`,
          detail:
            'Berlaku untuk lot ini saja. Tidak dikembalikan jika Anda kalah atau keluar. Hanya dikembalikan jika farm atau admin membatalkan lelang atau lot ini.',
        }
      : { title: 'Ikut lot ini tanpa biaya.', detail: 'Berlaku untuk lot ini saja.' },
    {
      title: `Bid berikutnya minimal ${formatPrice(minimumNextBid(lot))}.`,
      detail: `Kelipatan bid (KB) ${formatPrice(lot.kb)}.`,
    },
    {
      title: `Bid di ${window} menit terakhir memperpanjang lot ini ${window} menit.`,
      detail: 'Lot lain di lelang ini tidak ikut diperpanjang.',
    },
    {
      title: 'Bid tidak bisa ditarik kembali.',
      detail: 'Setelah terkirim, bid tetap berlaku sampai lot ditutup.',
    },
    {
      title: `Jika menang, Anda transfer harga menang ke rekening ${SITE_NAME} dalam 1×24 jam.`,
      detail: 'Admin memverifikasi transfer, lalu lot ditandai lunas dan farm mengirim koi.',
    },
  ]
}

export type SpecRow = { label: string; value: string | null }

const DELIVERY_LABELS: Record<string, string> = {
  courier: 'Kurir',
  self_delivery: 'Diantar farm',
}

const certificateLabel = (lot: StoreLotDetail) => {
  if (lot.has_certificate) return lot.certificate_issuer ?? 'Ada'
  return lot.has_certificate === false ? 'Tidak ada (koi lokal)' : null
}

export const koiSpecRows = (lot: StoreLotDetail): SpecRow[] => [
  { label: 'Varietas', value: lot.variety },
  { label: 'Ukuran', value: lot.size_cm ? `${lot.size_cm} cm` : null },
  { label: 'Umur', value: lot.age },
  { label: 'Jenis kelamin', value: lot.sex },
  { label: 'Sertifikat', value: certificateLabel(lot) },
  { label: 'Asal kolam', value: lot.pond_origin },
]

export const auctionSpecRows = (lot: StoreLotDetail): SpecRow[] => [
  { label: 'Harga awal (OB)', value: formatPrice(lot.ob) },
  { label: 'Kelipatan (KB)', value: formatPrice(lot.kb) },
  { label: 'Biaya ikut', value: lot.auction.join_fee > 0 ? formatPrice(lot.auction.join_fee) : 'Gratis' },
  { label: 'Jumlah bid', value: `${lot.bid_count} bid` },
  { label: 'Kategori', value: lot.auction.category?.name ?? null },
  { label: 'Pengiriman', value: DELIVERY_LABELS[lot.auction.delivery_method] ?? null },
  { label: 'Periode lelang', value: formatDateRange(lot.auction.start_at, lot.auction.end_at) },
  { label: 'Tutup lot', value: `${formatDateTime(lot.end_time)} WIB` },
  { label: 'Perpanjangan', value: `${lot.auction.extend_window_minutes} menit` },
]
