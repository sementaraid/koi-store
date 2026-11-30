export const ROUTES = {
  home: '/',
  auctions: '/lelang',
  catalogs: '/katalog',
  guide: '/panduan',
  partners: '/mitra',
  community: '/komunitas',
  watchlist: '/pantauan',
  account: '/akun',
  becomeBreeder: '/jadi-breeder',
  help: '/bantuan',
  privacy: '/privasi',
  terms: '/syarat',
  login: '/masuk',
  signup: '/daftar',
} as const

export const auctionsTabHref = (tab: string) =>
  tab === 'live' ? ROUTES.auctions : `${ROUTES.auctions}?status=${tab}`

export const lotHref = (id: string) => `${ROUTES.auctions}/${id}`

export const partnerHref = (handle: string) => `${ROUTES.partners}/${handle}`

export const catalogHref = (query: Record<string, string> = {}) => ({
  path: ROUTES.catalogs,
  query,
})
