import type { InferClient } from '@mercurjs/client'
import type { Routes } from '@acme/api/_generated'
import { formatPrice } from './format'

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

export type WalletHistoryRow = {
  id: string
  created_at: string
  keterangan: string
  amount: number
  label: string
  tone: string
  reason: string | null
}

const BADGE_NEUTRAL = 'bg-surface-soft text-subtle-foreground'
const BADGE_SUCCESS = 'bg-success-soft text-success'
const BADGE_REJECTED = 'bg-live-soft text-live'

const walletKeterangan = (transaction: WalletTransaction, bankName: string | null) => {
  if (transaction.type === 'manual_topup') {
    const bank = bankName ?? transaction.description
    return bank ? `Top-up via ${bank}` : 'Top-up saldo'
  }
  return transaction.description
    ? `${transactionLabel(transaction.type)} · ${transaction.description}`
    : transactionLabel(transaction.type)
}

// An approved request already has its ledger credit, so only pending and
// rejected requests join the ledger rows. Otherwise one top-up lists twice.
export const mergeWalletHistory = (
  transactions: WalletTransaction[],
  requests: TopupRequest[],
  bankName: string | null,
): WalletHistoryRow[] => {
  const ledger = transactions.map((transaction) => ({
    id: `wallet-${transaction.id}`,
    created_at: transaction.created_at,
    keterangan: walletKeterangan(transaction, bankName),
    amount: transaction.amount,
    label: transaction.amount < 0 ? 'Selesai' : 'Masuk ke saldo',
    tone: transaction.amount < 0 ? BADGE_NEUTRAL : BADGE_SUCCESS,
    reason: null,
  }))
  const pending = requests
    .filter((request) => request.status !== 'approved')
    .map((request) => ({
      id: `topup-${request.id}`,
      created_at: request.created_at,
      keterangan: bankName ? `Top-up via ${bankName}` : 'Top-up saldo',
      amount: request.amount,
      label: request.status === 'rejected' ? 'Ditolak' : 'Menunggu pemeriksaan',
      tone: request.status === 'rejected' ? BADGE_REJECTED : BADGE_NEUTRAL,
      reason: request.reason ?? null,
    }))
  return [...ledger, ...pending].sort(
    (a, b) => Date.parse(b.created_at) - Date.parse(a.created_at) || (a.id < b.id ? 1 : -1),
  )
}

// Sum over the loaded page of requests (limit 20), not a server total.
export const pendingTopupTotal = (requests: TopupRequest[]) =>
  requests.reduce((sum, request) => (request.status === 'pending' ? sum + request.amount : sum), 0)

export const formatSignedAmount = (amount: number) =>
  `${amount < 0 ? '−' : '+'} ${formatPrice(Math.abs(amount))}`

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
