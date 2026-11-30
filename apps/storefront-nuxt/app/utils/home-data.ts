export type HomeLot = {
  id: string
  title: string
  sizeCm: number
  farm: string
  sellerId: string | null
  price: number
  endsInMinutes: number
  image?: string
}

export type LotFilter = {
  id: string
  label: string
  short?: string
  match: (lot: HomeLot) => boolean
}

export type LotSort = {
  id: string
  label: string
  compare: (a: HomeLot, b: HomeLot) => number
}

export type KoiVariety = {
  name: string
  swatch: string
}

export type TrustMark = {
  label: string
  short?: string
}

export type UpcomingAuction = {
  id: string
  title: string
  startsAt: string
  lots: number
  farm?: string
}

export type HowToStep = {
  title: string
  body: string
}

export type HomePartner = {
  id: string
  handle: string
  name: string
  logo?: string
  location?: string
  speciality?: string
  rating: number | null
  ratingCount: number
}

export const LIVE_LOT_COUNT = 12

export const LOT_FILTERS: LotFilter[] = [
  { id: 'all', label: 'Semua', match: () => true },
  { id: 'under-2m', label: 'Di bawah Rp 2 jt', short: '< Rp 2 jt', match: (lot) => lot.price < 2_000_000 },
  { id: '2m-5m', label: 'Rp 2–5 jt', match: (lot) => lot.price >= 2_000_000 && lot.price <= 5_000_000 },
  { id: 'over-5m', label: 'Di atas Rp 5 jt', short: '> Rp 5 jt', match: (lot) => lot.price > 5_000_000 },
  { id: 'tosai', label: 'Tosai (<30 cm)', short: 'Tosai', match: (lot) => lot.sizeCm > 0 && lot.sizeCm < 30 },
  { id: 'jumbo', label: 'Jumbo (>60 cm)', short: 'Jumbo', match: (lot) => lot.sizeCm > 60 },
]

export const LOT_SORTS: LotSort[] = [
  { id: 'ending', label: 'Berakhir terdekat', compare: (a, b) => a.endsInMinutes - b.endsInMinutes },
  { id: 'price-asc', label: 'Harga terendah', compare: (a, b) => a.price - b.price },
  { id: 'price-desc', label: 'Harga tertinggi', compare: (a, b) => b.price - a.price },
]

export const viewLots = (lots: HomeLot[], filterId: string, sortId: string) => {
  const match = LOT_FILTERS.find((filter) => filter.id === filterId)?.match ?? (() => true)
  const compare = LOT_SORTS.find((sort) => sort.id === sortId)?.compare
  const filtered = lots.filter(match)
  return compare ? [...filtered].sort(compare) : filtered
}

export const KOI_VARIETIES: KoiVariety[] = [
  { name: 'Kohaku', swatch: 'linear-gradient(135deg, #fff 50%, #e0352b 50%)' },
  { name: 'Sanke', swatch: 'conic-gradient(#fff 0 40%, #e0352b 0 75%, #111 0)' },
  { name: 'Showa', swatch: 'conic-gradient(#111 0 45%, #e0352b 0 80%, #fff 0)' },
  { name: 'Utsuri', swatch: 'linear-gradient(135deg, #111 50%, #e4572e 50%)' },
  { name: 'Chagoi', swatch: '#8a6a44' },
  { name: 'Shusui', swatch: 'linear-gradient(135deg, #7e98a8 50%, #e0352b 50%)' },
]

export const TRUST_MARKS: TrustMark[] = [
  { label: 'Karantina BBKP' },
  { label: 'Breeder terverifikasi' },
  { label: 'Dana aman sampai koi tiba', short: 'Dana aman' },
  { label: 'Garansi tiba hidup' },
]

export const HOW_TO_STEPS: HowToStep[] = [
  { title: 'Daftar gratis', body: 'Verifikasi KTP sekali saja' },
  { title: 'Pilih koi', body: 'Cek foto, video, dan sertifikat' },
  { title: 'Pasang bid', body: 'Bayar hanya jika menang' },
  { title: 'Terima di kolam', body: 'Garansi tiba hidup 4 jam' },
]
