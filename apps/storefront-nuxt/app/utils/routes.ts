export const ROUTES = {
  home: '/',
  auctions: '/lelang',
  catalogs: '/katalog',
  guide: '/panduan',
  partners: '/mitra',
  community: '/komunitas',
  watchlist: '/pantauan',
  account: '/akun',
  myBids: '/akun/bid',
  orders: '/akun/pesanan',
  addresses: '/akun/alamat',
  reviews: '/akun/ulasan',
  settings: '/akun/pengaturan',
  farm: '/akun/kebun',
  farmHome: '/akun/kebun/beranda',
  farmSold: '/akun/kebun/terjual',
  farmAuctionNew: '/akun/kebun/lelang/baru',
  topup: '/akun/saldo-topup',
  becomeBreeder: '/jadi-breeder',
  help: '/bantuan',
  privacy: '/privasi',
  terms: '/syarat',
  login: '/masuk',
  signup: '/daftar',
  forgotPassword: '/lupa-sandi',
  resetPassword: '/atur-sandi',
} as const

export const farmAuctionHref = (id: string) => `${ROUTES.farm}/lelang/${id}`

export const auctionsTabHref = (tab: string) =>
  tab === 'live' ? ROUTES.auctions : `${ROUTES.auctions}?status=${tab}`

export const lotHref = (id: string) => `${ROUTES.auctions}/${id}`

export const partnerHref = (handle: string) => `${ROUTES.partners}/${handle}`

export const backFallback = (path: string) => {
  if (path.startsWith(ROUTES.farmSold)) return ROUTES.farmHome
  if (path.startsWith(`${ROUTES.account}/`)) return ROUTES.account
  if (path.startsWith(`${ROUTES.auctions}/`)) return ROUTES.auctions
  return ROUTES.home
}

