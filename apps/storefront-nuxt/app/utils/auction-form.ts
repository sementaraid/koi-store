import type { InferClient } from '@mercurjs/client'
import type { Routes } from '@acme/api/_generated'
import { formatDate } from './format'

type Vendor = InferClient<Routes>['vendor']

export type FeeCategory = Awaited<ReturnType<Vendor['feeCategories']['query']>>['fee_categories'][number]
export type AuctionDetail = Awaited<ReturnType<Vendor['auctions']['$id']['query']>>['auction']
export type AuctionDetailLot = AuctionDetail['lots'][number]

export const MAX_LOTS_PER_AUCTION = 20
export const AUCTION_MIN_DAYS = 1
export const AUCTION_MAX_DAYS = 7

const DAY_MS = 24 * 60 * 60 * 1000
const MAX_RUPIAH = 2_147_483_647
const WIB_OFFSET_MS = 7 * 60 * 60 * 1000

// D-081. Keep in step with packages/api/src/utils/koi-lot-fields.ts.
export const LOT_VARIETIES = [
  'Kohaku',
  'Sanke',
  'Showa',
  'Shiro Utsuri',
  'Hi Utsuri',
  'Asagi',
  'Shusui',
  'Tancho',
  'Ogon',
  'Kujaku',
  'Chagoi',
  'Goshiki',
  'Bekko',
  'Lainnya',
] as const

export const LOT_AGES = [
  'Tosai (1 tahun)',
  'Nisai (2 tahun)',
  'Sansai (3 tahun)',
  'Yonsai (4 tahun)',
  'Gosai+ (5 tahun atau lebih)',
] as const

// D-081: three options.
export const LOT_SEXES = ['Jantan', 'Betina', 'Belum diketahui'] as const

export type LotVariety = (typeof LOT_VARIETIES)[number]
export type LotAge = (typeof LOT_AGES)[number]
export type LotSex = (typeof LOT_SEXES)[number]
export type DeliveryMethod = 'courier' | 'self_delivery'

export const DELIVERY_OPTIONS: { value: DeliveryMethod; label: string }[] = [
  { value: 'courier', label: 'Kurir' },
  { value: 'self_delivery', label: 'Antar sendiri' },
]

export const PHOTO_TYPES = ['image/jpeg', 'image/png', 'image/webp']

export const photoFileError = (file: File) =>
  PHOTO_TYPES.includes(file.type) ? null : 'Foto harus berupa gambar JPG, PNG, atau WEBP.'

// Fee categories are stored with English names (seed-fee-categories.ts). Only the label is translated.
const FEE_CATEGORY_LABELS: Record<string, string> = {
  'Lokal, no certificate': 'Lokal, tanpa sertifikat',
  'Lokal, certificate': 'Lokal, bersertifikat',
  'Import, certificate': 'Impor, bersertifikat',
}

export const feeCategoryLabel = (name: string) => FEE_CATEGORY_LABELS[name] ?? name

// ---- YouTube rule (D-071), same as the backend --------------------------------

export const YOUTUBE_VIDEO_ERROR = 'Tautan video harus dari YouTube (tautan tonton, youtu.be, atau Shorts).'

export const isYouTubeVideoUrl = (value: string) => {
  let url: URL
  try {
    url = new URL(value)
  } catch {
    return false
  }
  if (url.protocol !== 'https:') return false
  const host = url.hostname.toLowerCase().replace(/^(www\.|m\.)/, '')
  if (host === 'youtu.be') return url.pathname.slice(1).length > 0
  if (host !== 'youtube.com') return false
  if (url.pathname === '/watch') return (url.searchParams.get('v') ?? '').trim().length > 0
  if (url.pathname.startsWith('/shorts/')) return url.pathname.slice('/shorts/'.length).replace(/\/+$/, '').length > 0
  return false
}

// ---- Lot form state -----------------------------------------------------------

// Everything is a string so an input can start empty. `photos` holds uploaded URLs.
export type LotDraft = {
  key: string
  title: string
  description: string
  photos: string[]
  ob: string
  kb: string
  variety: string
  size_cm: string
  age: string
  sex: string
  has_certificate: 'yes' | 'no'
  certificate_issuer: string
  pond_origin: string
  breeder_notes: string
  video_url: string
}

export type LotField =
  | 'title'
  | 'description'
  | 'photos'
  | 'ob'
  | 'kb'
  | 'variety'
  | 'size_cm'
  | 'certificate_issuer'
  | 'pond_origin'
  | 'breeder_notes'
  | 'video_url'

export type LotErrors = Partial<Record<LotField, string>>

let lotSeq = 0

export const emptyLot = (): LotDraft => ({
  key: `lot-${++lotSeq}`,
  title: '',
  description: '',
  photos: [],
  ob: '',
  kb: '',
  variety: '',
  size_cm: '',
  age: '',
  sex: '',
  has_certificate: 'no',
  certificate_issuer: '',
  pond_origin: '',
  breeder_notes: '',
  video_url: '',
})

const rupiahError = (value: string) => {
  const text = value.trim()
  if (!text) return 'Masukkan angka'
  if (!/^\d+$/.test(text)) return 'Harus bilangan bulat'
  const amount = Number(text)
  if (amount < 1) return 'Harus lebih dari 0'
  if (amount > MAX_RUPIAH) return 'Nilai terlalu besar'
  return undefined
}

const sizeError = (value: string) => {
  const text = value.trim()
  if (!text) return 'Masukkan ukuran (cm)'
  if (!/^\d+$/.test(text)) return 'Ukuran harus bilangan bulat (cm)'
  const size = Number(text)
  return size < 1 || size > 150 ? 'Ukuran 1-150 cm' : undefined
}

export const lotPhotosError = (count: number) => (count < 1 ? 'Unggah minimal satu foto untuk lot ini.' : undefined)

export const validateLot = (lot: LotDraft): LotErrors => {
  const errors: LotErrors = {
    title: !lot.title.trim() ? 'Masukkan judul lot' : lot.title.trim().length > 200 ? 'Judul maksimal 200 karakter' : undefined,
    description: lot.description.trim().length > 2000 ? 'Deskripsi maksimal 2000 karakter' : undefined,
    photos: lotPhotosError(lot.photos.length),
    ob: rupiahError(lot.ob),
    kb: rupiahError(lot.kb),
    variety: (LOT_VARIETIES as readonly string[]).includes(lot.variety) ? undefined : 'Pilih varietas koi',
    size_cm: sizeError(lot.size_cm),
    certificate_issuer: lot.certificate_issuer.trim().length > 200 ? 'Penerbit sertifikat maksimal 200 karakter' : undefined,
    pond_origin: lot.pond_origin.trim().length > 200 ? 'Asal kolam maksimal 200 karakter' : undefined,
    breeder_notes: lot.breeder_notes.trim().length > 1000 ? 'Catatan breeder maksimal 1000 karakter' : undefined,
    video_url:
      lot.video_url.trim().length > 2048
        ? 'Tautan video terlalu panjang'
        : lot.video_url.trim() && !isYouTubeVideoUrl(lot.video_url.trim())
          ? YOUTUBE_VIDEO_ERROR
          : undefined,
  }
  for (const field of Object.keys(errors) as LotField[]) if (!errors[field]) delete errors[field]
  return errors
}

export const lotIsComplete = (lot: LotDraft) => Object.keys(validateLot(lot)).length === 0

// The first error message of the first lot that has one, e.g. "Lot 2: Pilih varietas koi".
export const firstLotsError = (lots: LotDraft[]) => {
  for (const [index, lot] of lots.entries()) {
    const [message] = Object.values(validateLot(lot))
    if (message) return `Lot ${index + 1}: ${message}`
  }
  return null
}

// ---- Request payloads ---------------------------------------------------------

export type LotPayload = {
  title: string
  description?: string
  photos: string[]
  ob: number
  kb: number
  variety: LotVariety
  size_cm: number
  age?: LotAge
  sex?: LotSex
  has_certificate: boolean
  // The backend's optional-text fields are transformed, so the generated request type carries the key.
  certificate_issuer: string | undefined
  pond_origin: string | undefined
  breeder_notes: string | undefined
  video_url: string | undefined
}

// Call only on a lot that passed `validateLot`.
export const toLotPayload = (lot: LotDraft): LotPayload => {
  const text = (value: string) => value.trim() || undefined
  return {
    title: lot.title.trim(),
    description: text(lot.description),
    photos: lot.photos,
    ob: Number(lot.ob),
    kb: Number(lot.kb),
    variety: lot.variety as LotVariety,
    size_cm: Number(lot.size_cm),
    age: (text(lot.age) as LotAge | undefined),
    sex: (text(lot.sex) as LotSex | undefined),
    has_certificate: lot.has_certificate === 'yes',
    certificate_issuer: lot.has_certificate === 'yes' ? text(lot.certificate_issuer) : undefined,
    pond_origin: text(lot.pond_origin),
    breeder_notes: text(lot.breeder_notes),
    video_url: text(lot.video_url),
  }
}

export type AuctionFields = {
  fee_category_id: string
  // Wall-clock Jakarta time as a datetime-local value, "2026-12-12T10:00".
  start_at: string
  end_at: string
  delivery_method: DeliveryMethod | ''
}

export type AuctionFieldErrors = Partial<Record<keyof AuctionFields, string>>

// ---- Time (Jakarta) -----------------------------------------------------------

const wibMs = (local: string) => Date.parse(`${local}:00+07:00`)

// "2026-12-12T10:00" (WIB) -> UTC ISO string.
export const jakartaIso = (local: string) => new Date(wibMs(local)).toISOString()

// UTC ISO string -> "2026-12-12T10:00" in WIB, the value of a datetime-local input.
export const jakartaInputValue = (iso: string) => new Date(Date.parse(iso) + WIB_OFFSET_MS).toISOString().slice(0, 16)

export const auctionLengthError = (startLocal: string, endLocal: string) => {
  const start = wibMs(startLocal)
  const end = wibMs(endLocal)
  if (!Number.isFinite(start) || !Number.isFinite(end)) return 'Pilih waktu mulai dan selesai.'
  if (end <= start) return 'Waktu selesai harus setelah waktu mulai.'
  const days = (end - start) / DAY_MS
  if (days < AUCTION_MIN_DAYS || days > AUCTION_MAX_DAYS) {
    return `Lelang harus berlangsung ${AUCTION_MIN_DAYS}-${AUCTION_MAX_DAYS} hari.`
  }
  return null
}

// "3 hari 2 jam", for the length hint under the schedule.
export const auctionDuration = (startLocal: string, endLocal: string) => {
  const minutes = Math.round((wibMs(endLocal) - wibMs(startLocal)) / 60_000)
  if (!Number.isFinite(minutes) || minutes <= 0) return null
  const days = Math.floor(minutes / 1440)
  const hours = Math.floor((minutes % 1440) / 60)
  const rest = minutes % 60
  return [days && `${days} hari`, hours && `${hours} jam`, !days && rest && `${rest} menit`].filter(Boolean).join(' ') || null
}

export const validateAuctionFields = (fields: AuctionFields): AuctionFieldErrors => {
  const errors: AuctionFieldErrors = {
    fee_category_id: fields.fee_category_id ? undefined : 'Pilih kategori biaya',
    start_at: fields.start_at ? undefined : 'Pilih waktu mulai',
    end_at: fields.end_at ? undefined : 'Pilih waktu selesai',
    delivery_method: fields.delivery_method ? undefined : 'Pilih metode pengiriman',
  }
  if (!errors.start_at && !errors.end_at) errors.end_at = auctionLengthError(fields.start_at, fields.end_at) ?? undefined
  for (const field of Object.keys(errors) as (keyof AuctionFields)[]) if (!errors[field]) delete errors[field]
  return errors
}

export const lotCountError = (count: number) =>
  count < 1 ? 'Tambahkan minimal satu lot' : count > MAX_LOTS_PER_AUCTION ? `Maksimal ${MAX_LOTS_PER_AUCTION} lot` : null

export const canRemoveLot = (lotCount: number) => lotCount > 1

// ---- Fees and label -----------------------------------------------------------

export const totalListingFee = (listingFeePerLot: number, lotCount: number) => listingFeePerLot * lotCount

// Generated name, the backend has no auction title: "Lelang 4 lot · 12 Des 2026".
export const auctionLabel = (lotCount: number, startIso: string) => `Lelang ${lotCount} lot · ${formatDate(startIso)}`

// ---- Errors -------------------------------------------------------------------

export type AuctionActionError = { message: string; code?: string; status?: number; topUp: boolean }

// Maps a thrown SDK error to copy. `topUp` is true when submit failed on a short saldo (D-020).
export const auctionActionError = (cause: unknown, fallback: string): AuctionActionError => {
  if (cause instanceof TypeError) {
    return { message: 'Tidak bisa terhubung ke server. Periksa koneksi Anda lalu coba lagi.', topUp: false }
  }
  const { message, code, status } = (cause ?? {}) as { message?: string; code?: string; status?: number }
  return { message: (cause instanceof Error && message) || fallback, code, status, topUp: code === 'insufficient_balance' }
}
