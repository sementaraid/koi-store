import type { WonLotRow } from './account'

const RATEABLE_STATUSES = ['shipped', 'delivered', 'claimed']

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
