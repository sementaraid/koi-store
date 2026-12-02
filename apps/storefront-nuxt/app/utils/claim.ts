// US-054, US-056, US-110 (D-027, D-038, D-074, D-075): the buyer's claim and
// arrival-proof rules, ported from apps/storefront-koi/src/lib/helpers/claim.ts
// and lib/helpers/won-lot.ts. No file key or URL ever leaves the server (D-018).

export const CLAIM_VIDEO_MAX_BYTES = 100 * 1024 * 1024
export const ARRIVAL_PROOF_IMAGE_MAX_BYTES = 5 * 1024 * 1024
export const ARRIVAL_PROOF_VIDEO_MAX_BYTES = 100 * 1024 * 1024

const CLAIM_VIDEO_TYPES = ['video/mp4', 'video/webm', 'video/quicktime']
const IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp']

export type ClaimWindowInfo = {
  open: boolean
  label: string
}

export const claimWindowInfo = (endsAt: string | null, now: number): ClaimWindowInfo => {
  if (!endsAt) return { open: false, label: '' }

  const remaining = Date.parse(endsAt) - now
  if (!Number.isFinite(remaining) || remaining <= 0) {
    return { open: false, label: 'Batas waktu klaim sudah lewat' }
  }

  const hours = Math.floor(remaining / 3_600_000)
  const minutes = Math.floor((remaining % 3_600_000) / 60_000)

  return {
    open: true,
    label: `Sisa waktu klaim: ${hours ? `${hours} jam ${minutes} menit` : `${minutes} menit`}`,
  }
}

export type ActionFailure = {
  message: string
  refresh: boolean
}

const actionError = (error: unknown) => {
  const data = (error as { data?: { message?: string; status?: number }; status?: number } | null) ?? null
  return {
    message: data?.data?.message || '',
    status: data?.data?.status ?? data?.status,
  }
}

export const claimFailureInfo = (error: unknown): ActionFailure => {
  const { message, status } = actionError(error)
  if (status === 409) return { message: 'Status lot atau klaim sudah berubah. Halaman diperbarui.', refresh: true }
  if (status === 404) return { message: 'Lot ini bukan lot yang Anda menangkan.', refresh: true }
  return { message: message || 'Gagal mengajukan klaim. Coba lagi.', refresh: false }
}

export const claimConfirmFailure = (error: unknown): ActionFailure => {
  const { message, status } = actionError(error)
  if (status === 409) return { message: 'Klaim sudah dikonfirmasi. Halaman diperbarui.', refresh: true }
  if (status === 404) return { message: 'Klaim tidak ditemukan.', refresh: true }
  return { message: message || 'Gagal mengonfirmasi klaim. Coba lagi.', refresh: false }
}

export const deliverFailureInfo = (error: unknown): ActionFailure => {
  const { message, status } = actionError(error)
  if (status === 409) return { message: 'Status lot sudah berubah. Halaman diperbarui, periksa lagi.', refresh: true }
  if (status === 404) return { message: 'Lot ini bukan lot yang Anda menangkan.', refresh: true }
  return { message: message || 'Gagal menandai lot diterima. Coba lagi.', refresh: false }
}

export const arrivalProofFailure = (error: unknown): ActionFailure => {
  const { message, status } = actionError(error)
  if (status === 409) return { message: 'Status lot sudah berubah. Halaman diperbarui.', refresh: true }
  if (status === 404) return { message: 'Lot ini bukan lot yang Anda menangkan.', refresh: true }
  return { message: message || 'Gagal mengunggah bukti kondisi koi. Coba lagi.', refresh: false }
}

export const claimVideoError = (file: Pick<File, 'type' | 'size'>) =>
  !CLAIM_VIDEO_TYPES.includes(file.type)
    ? 'Video harus berformat MP4, WebM, atau QuickTime.'
    : file.size > CLAIM_VIDEO_MAX_BYTES
      ? 'Ukuran video maksimal 100 MB.'
      : null

export const arrivalProofError = (file: Pick<File, 'type' | 'size'>) => {
  if (IMAGE_TYPES.includes(file.type)) {
    return file.size > ARRIVAL_PROOF_IMAGE_MAX_BYTES ? 'Ukuran foto maksimal 5 MB.' : null
  }
  if (CLAIM_VIDEO_TYPES.includes(file.type)) {
    return file.size > ARRIVAL_PROOF_VIDEO_MAX_BYTES ? 'Ukuran video maksimal 100 MB.' : null
  }
  return 'Bukti harus berupa foto JPG, PNG, WEBP atau video MP4, WebM, QuickTime.'
}
