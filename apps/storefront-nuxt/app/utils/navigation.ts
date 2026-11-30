import { LIVE_LOT_COUNT } from './home-data'
import { ROUTES, auctionsTabHref } from './routes'

export type TabIcon = 'home' | 'gavel' | 'star' | 'chat' | 'user'

export const MAIN_NAV = [
  { label: 'Lelang', to: ROUTES.auctions },
  { label: 'Breeder', to: ROUTES.partners },
  { label: 'Komunitas', to: ROUTES.community },
  { label: 'Panduan', to: ROUTES.guide },
]

export const TAB_NAV: { label: string; to: string; icon: TabIcon; badge?: number }[] = [
  { label: 'Beranda', to: ROUTES.home, icon: 'home' },
  { label: 'Lelang', to: ROUTES.auctions, icon: 'gavel', badge: LIVE_LOT_COUNT },
  { label: 'Pantauan', to: ROUTES.watchlist, icon: 'star' },
  { label: 'Komunitas', to: ROUTES.community, icon: 'chat' },
  { label: 'Akun', to: ROUTES.account, icon: 'user' },
]

export const FOOTER_NAV = [
  { label: 'Cara ikut lelang', to: ROUTES.guide },
  { label: 'Jadi breeder', to: ROUTES.becomeBreeder },
  { label: 'Bantuan', to: ROUTES.help },
  { label: 'Privasi', to: ROUTES.privacy },
  { label: 'Syarat', to: ROUTES.terms },
]

export const UPCOMING_HREF = auctionsTabHref('upcoming')
