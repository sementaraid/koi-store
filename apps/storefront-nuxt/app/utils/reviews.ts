import type { WonLotRow } from './account'

export type ReviewTab = 'pending' | 'done'

const RATEABLE_STATUSES = ['shipped', 'delivered', 'claimed']

// US-057: rateable lots include `shipped`, so only a delivered lot says
// "Diterima"; everything else is still on its way ("Dikirim").
export const reviewDeliveryLabel = (lot: Pick<WonLotRow, 'delivered_at' | 'shipped_at'>) => {
  if (lot.delivered_at) return `Diterima ${formatDate(lot.delivered_at)}`
  if (lot.shipped_at) return `Dikirim ${formatDate(lot.shipped_at)}`
  return null
}

export const rateableLots = (lots: WonLotRow[]) =>
  lots.filter((lot) => !lot.rating && RATEABLE_STATUSES.includes(lot.status))

export const reviewedLots = (lots: WonLotRow[]) =>
  lots
    .filter((lot) => Boolean(lot.rating))
    .sort((a, b) => Date.parse(b.rating?.created_at ?? '') - Date.parse(a.rating?.created_at ?? ''))

export const ratingError = (stars: number) => (stars >= 1 && stars <= 5 ? null : 'Pilih jumlah bintang dulu.')

export const ratingErrorMessage = (error: unknown, fallback: string) => {
  const data = (error as { data?: { message?: string } }).data
  return data?.message || fallback
}
