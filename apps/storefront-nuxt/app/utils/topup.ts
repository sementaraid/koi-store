import type { InferClient } from '@mercurjs/client'
import type { Routes } from '@acme/api/_generated'

type Store = InferClient<Routes>['store']
export type WalletTransaction = Awaited<ReturnType<Store['wallet']['query']>>['transactions'][number]
export type TopupRequest = Awaited<ReturnType<Store['topupRequests']['query']>>['requests'][number]

export const TOPUP_PRESETS = [1_000_000, 5_000_000, 10_000_000]

export const formatTopupInput = (raw: string) => {
  const digits = raw.replace(/\D/g, '').replace(/^0+/, '')
  return digits ? Number(digits).toLocaleString('id-ID') : ''
}

export const parseTopupInput = (raw: string) => {
  const digits = raw.replace(/\D/g, '')
  if (!digits) return null
  const amount = Number(digits)
  return Number.isSafeInteger(amount) && amount >= 1 ? amount : null
}

export const topupAmountError = (amount: number | null) =>
  amount && amount >= 1 ? null : 'Isi nominal top-up dulu.'

const TYPE_LABELS: Record<string, string> = {
  manual_topup: 'Top-up saldo',
  join_fee: 'Biaya ikut lelang',
  listing_fee: 'Biaya lelang',
  adjustment: 'Penyesuaian saldo',
  refund: 'Pengembalian dana',
}

export const transactionLabel = (type: string) => TYPE_LABELS[type] ?? type

export const TOPUP_STATUS_LABELS: Record<TopupRequest['status'], string> = {
  pending: 'Menunggu pemeriksaan',
  approved: 'Disetujui',
  rejected: 'Ditolak',
}

export const TOPUP_STATUS_TONES: Record<TopupRequest['status'], string> = {
  pending: 'bg-surface-soft text-subtle-foreground',
  approved: 'bg-success-soft text-success',
  rejected: 'bg-live-soft text-live',
}
