import type { AuctionLot } from './auction'
import { formatShortPrice, jakartaDay } from './format'
import { matchesQuery } from './lot-search'

export type PriceRange = [number, number]

export type LotFilterState = {
  query: string
  varieties: string[]
  breeders: string[]
  sizes: string[]
  ages: string[]
  price: PriceRange | null
  endsToday: boolean
  noBids: boolean
  hasVideo: boolean
}

export type FacetOption = {
  value: string
  label: string
  count: number
  swatch?: string
}

export type LotFacets = {
  varieties: FacetOption[]
  breeders: FacetOption[]
  priceCeiling: number
}

export type FilterChip = {
  id: string
  label: string
}

type Band = {
  id: string
  label: string
  match: (lot: AuctionLot) => boolean
}

type Toggle = {
  key: 'endsToday' | 'noBids' | 'hasVideo'
  label: string
}

export type LotSortId = 'ending' | 'price-asc' | 'price-desc' | 'bids'

const PRICE_STEP = 1_000_000

const sizeIn = (lot: AuctionLot, test: (size: number) => boolean) =>
  lot.sizeCm !== null && test(lot.sizeCm)

const ageStarts = (lot: AuctionLot, ...prefixes: string[]) =>
  prefixes.some((prefix) => lot.age?.startsWith(prefix))

export const SIZE_BANDS: Band[] = [
  { id: 'lt30', label: '< 30 cm', match: (lot) => sizeIn(lot, (s) => s < 30) },
  { id: '30-50', label: '30–50 cm', match: (lot) => sizeIn(lot, (s) => s >= 30 && s < 50) },
  { id: '50-65', label: '50–65 cm', match: (lot) => sizeIn(lot, (s) => s >= 50 && s <= 65) },
  { id: 'gt65', label: '> 65 cm', match: (lot) => sizeIn(lot, (s) => s > 65) },
]

export const AGE_BANDS: Band[] = [
  { id: 'tosai', label: 'Tosai', match: (lot) => ageStarts(lot, 'Tosai') },
  { id: 'nisai', label: 'Nisai', match: (lot) => ageStarts(lot, 'Nisai') },
  { id: 'sansai', label: 'Sansai', match: (lot) => ageStarts(lot, 'Sansai') },
  { id: 'yonsai', label: 'Yonsai+', match: (lot) => ageStarts(lot, 'Yonsai', 'Gosai') },
]

export const FILTER_TOGGLES: Toggle[] = [
  { key: 'endsToday', label: 'Berakhir hari ini' },
  { key: 'noBids', label: 'Belum ada bid' },
  { key: 'hasVideo', label: 'Ada video' },
]

export const LOT_SORT_OPTIONS: { id: LotSortId; label: string }[] = [
  { id: 'ending', label: 'Berakhir terdekat' },
  { id: 'price-asc', label: 'Harga terendah' },
  { id: 'price-desc', label: 'Harga tertinggi' },
  { id: 'bids', label: 'Bid terbanyak' },
]

const VARIETY_SWATCHES: Record<string, string> = {
  Kohaku: 'linear-gradient(135deg, #fff 50%, #e0352b 50%)',
  Sanke: 'conic-gradient(#fff 0 40%, #e0352b 0 75%, #111 0)',
  Showa: 'conic-gradient(#111 0 45%, #e0352b 0 80%, #fff 0)',
  'Shiro Utsuri': 'linear-gradient(135deg, #111 50%, #fff 50%)',
  'Hi Utsuri': 'linear-gradient(135deg, #111 50%, #e4572e 50%)',
  Asagi: 'linear-gradient(135deg, #7e98a8 50%, #e4572e 50%)',
  Shusui: 'linear-gradient(135deg, #7e98a8 50%, #e0352b 50%)',
  Tancho: 'radial-gradient(circle, #e0352b 35%, #fff 36%)',
  Ogon: '#d4a017',
  Kujaku: 'linear-gradient(135deg, #c9a227 50%, #e4572e 50%)',
  Chagoi: '#8a6a44',
  Goshiki: 'conic-gradient(#3b4a5a 0 50%, #e0352b 0)',
  Bekko: 'linear-gradient(135deg, #fff 50%, #111 50%)',
}

export const emptyFilters = (query = ''): LotFilterState => ({
  query,
  varieties: [],
  breeders: [],
  sizes: [],
  ages: [],
  price: null,
  endsToday: false,
  noBids: false,
  hasVideo: false,
})

const countBy = (lots: AuctionLot[], keyOf: (lot: AuctionLot) => [string, string] | null) => {
  const counts = new Map<string, FacetOption>()
  for (const lot of lots) {
    const key = keyOf(lot)
    if (!key) continue
    const [value, label] = key
    const option = counts.get(value) ?? { value, label, count: 0 }
    option.count += 1
    counts.set(value, option)
  }
  return [...counts.values()].sort((a, b) => b.count - a.count || a.label.localeCompare(b.label))
}

export const lotFacets = (lots: AuctionLot[]): LotFacets => ({
  varieties: countBy(lots, (lot) => (lot.variety ? [lot.variety, lot.variety] : null)).map(
    (option) => ({ ...option, swatch: VARIETY_SWATCHES[option.value] }),
  ),
  breeders: countBy(lots, (lot) => (lot.sellerId ? [lot.sellerId, lot.farm] : null)),
  priceCeiling: Math.max(
    PRICE_STEP,
    Math.ceil(Math.max(0, ...lots.map((lot) => lot.price)) / PRICE_STEP) * PRICE_STEP,
  ),
})

const matchesAny = (lot: AuctionLot, bands: Band[], ids: string[]) =>
  !ids.length || bands.some((band) => ids.includes(band.id) && band.match(lot))

export const filterLots = (lots: AuctionLot[], state: LotFilterState, now: number) => {
  const today = jakartaDay(now)
  return lots.filter(
    (lot) =>
      matchesQuery(lot, state.query) &&
      (!state.varieties.length || (lot.variety !== null && state.varieties.includes(lot.variety))) &&
      (!state.breeders.length || (lot.sellerId !== null && state.breeders.includes(lot.sellerId))) &&
      matchesAny(lot, SIZE_BANDS, state.sizes) &&
      matchesAny(lot, AGE_BANDS, state.ages) &&
      (!state.price || (lot.price >= state.price[0] && lot.price <= state.price[1])) &&
      (!state.endsToday || jakartaDay(Date.parse(lot.endTime)) === today) &&
      (!state.noBids || lot.bidCount === 0) &&
      (!state.hasVideo || lot.hasVideo),
  )
}

export const sortLots = (lots: AuctionLot[], sort: LotSortId) => {
  if (sort === 'price-asc') return [...lots].sort((a, b) => a.price - b.price)
  if (sort === 'price-desc') return [...lots].sort((a, b) => b.price - a.price)
  if (sort === 'bids') return [...lots].sort((a, b) => b.bidCount - a.bidCount)
  return [...lots].sort((a, b) => Date.parse(a.endTime) - Date.parse(b.endTime))
}

const bandLabel = (bands: Band[], id: string) => bands.find((band) => band.id === id)?.label ?? id

export const filterChips = (state: LotFilterState, facets: LotFacets): FilterChip[] => [
  ...(state.query.trim() ? [{ id: 'query', label: `“${state.query.trim()}”` }] : []),
  ...state.varieties.map((value) => ({ id: `varieties:${value}`, label: value })),
  ...state.breeders.map((value) => ({
    id: `breeders:${value}`,
    label: facets.breeders.find((option) => option.value === value)?.label ?? 'Breeder',
  })),
  ...state.sizes.map((value) => ({ id: `sizes:${value}`, label: bandLabel(SIZE_BANDS, value) })),
  ...state.ages.map((value) => ({ id: `ages:${value}`, label: bandLabel(AGE_BANDS, value) })),
  ...(state.price
    ? [{ id: 'price', label: `${formatShortPrice(state.price[0])} – ${formatShortPrice(state.price[1])}` }]
    : []),
  ...FILTER_TOGGLES.filter((toggle) => state[toggle.key]).map((toggle) => ({
    id: toggle.key,
    label: toggle.label,
  })),
]

export const removeChip = (state: LotFilterState, id: string): LotFilterState => {
  const [key, value] = id.split(':') as [keyof LotFilterState, string | undefined]
  if (key === 'query') return { ...state, query: '' }
  if (key === 'price') return { ...state, price: null }
  if (key === 'endsToday' || key === 'noBids' || key === 'hasVideo') return { ...state, [key]: false }
  if (key === 'varieties' || key === 'breeders' || key === 'sizes' || key === 'ages') {
    return { ...state, [key]: state[key].filter((item) => item !== value) }
  }
  return state
}

export const toggleValue = (values: string[], value: string) =>
  values.includes(value) ? values.filter((item) => item !== value) : [...values, value]
