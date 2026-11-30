import type { MyBidRow, WonLotRow } from './account'
import type { InferClient } from '@mercurjs/client'
import type { Routes } from '@acme/api/_generated'

type Store = InferClient<Routes>['store']
export type PlatformBank = Awaited<ReturnType<Store['platformBankAccount']['query']>>

export type BidTab = 'aktif' | 'menang' | 'kalah'

export const BID_TABS: { id: BidTab; label: string }[] = [
  { id: 'aktif', label: 'Aktif' },
  { id: 'menang', label: 'Menang' },
  { id: 'kalah', label: 'Kalah' },
]

export const toBidTab = (value: unknown): BidTab =>
  BID_TABS.some((tab) => tab.id === value) ? (value as BidTab) : 'aktif'

export const bidTabHref = (tab: BidTab) =>
  tab === 'aktif' ? ROUTES.myBids : `${ROUTES.myBids}?tab=${tab}`

export const lostBids = (rows: MyBidRow[]) =>
  rows
    .filter((row) => row.position === 'lost')
    .sort((a, b) => Date.parse(b.lot.end_time) - Date.parse(a.lot.end_time))

export const bidCounts = (active: MyBidRow[], won: WonLotRow[], lost: MyBidRow[]) => ({
  aktif: active.length,
  menang: won.length,
  kalah: lost.length,
})

export type WonStepState = 'done' | 'current' | 'pending'
export type WonStep = { label: string; date: string | null; state: WonStepState }

const WON_STEPS = ['Menang', 'Dibayar', 'Dikirim', 'Diterima'] as const

const currentStep = (status: string) => {
  if (status === 'won') return 1
  if (status === 'paid') return 2
  if (status === 'shipped') return 3
  return -1
}

export const wonSteps = (
  lot: Pick<WonLotRow, 'status' | 'closed_at' | 'paid_at' | 'shipped_at' | 'delivered_at'>,
): WonStep[] => {
  const index = currentStep(lot.status)
  const dates = [lot.closed_at, lot.paid_at, lot.shipped_at, lot.delivered_at]
  return WON_STEPS.map((label, position) => ({
    label,
    date: dates[position],
    state: index === -1 || position < index ? 'done' : position === index ? 'current' : 'pending',
  }))
}

export const wonStatusLabel = (lot: WonLotRow) => {
  if (lot.proof.status === 'pending') return 'Bukti dicek admin'
  if (lot.proof.status === 'rejected') return 'Bukti ditolak, unggah ulang'
  if (lot.status === 'won') return 'Menunggu pembayaran'
  if (lot.status === 'paid') return 'Sudah dibayar'
  if (lot.status === 'shipped') return 'Dikirim'
  if (lot.status === 'delivered') return 'Tiba, menunggu konfirmasi'
  if (lot.status === 'claimed') return 'Diterima'
  return lot.status
}

export const wonNeedsPayment = (lot: WonLotRow) =>
  lot.status === 'won' && (lot.proof.status === 'none' || lot.proof.status === 'rejected')

export const wonGroupLabel = (lot: WonLotRow) => {
  if (lot.status === 'won') return 'Perlu dibayar'
  if (lot.status === 'paid' || lot.status === 'shipped') return 'Diproses'
  return 'Selesai'
}

export const bankAccountLines = (bank: PlatformBank) => [
  { label: 'Bank', value: bank.bank_name },
  { label: 'Nomor rekening', value: bank.bank_account_number },
  { label: 'Atas nama', value: bank.bank_account_holder },
]

export const PROOF_MAX_BYTES = 5 * 1024 * 1024

export const proofFileError = (file: File) =>
  !['image/jpeg', 'image/png', 'image/webp'].includes(file.type)
    ? 'Bukti harus berupa gambar JPG, PNG, atau WEBP.'
    : file.size > PROOF_MAX_BYTES
      ? 'Ukuran gambar maksimal 5 MB.'
      : null
